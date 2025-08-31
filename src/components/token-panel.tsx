"use client"

import { useState } from 'react';
import { useTokens } from '@/contexts/token-provider';
import { Button } from '@/components/ui/button';
import { NewTokenDialog } from './new-token-dialog';
import { TokenFlowLogo } from './tokenflow-logo';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Token, TokenType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Paintbrush, Ruler, Type, ToyBrick, PlusCircle, Settings, MoreHorizontal } from 'lucide-react';

interface TokenPanelProps {
  selectedElement: string | null;
  setElementStyles: React.Dispatch<React.SetStateAction<Record<string, React.CSSProperties>>>;
}

const tokenTypeIcons = {
  color: <Paintbrush className="w-3.5 h-3.5" />,
  spacing: <Ruler className="w-3.5 h-3.5" />,
  typography: <Type className="w-3.5 h-3.5" />,
  other: <ToyBrick className="w-3.5 h-3.5" />,
};

export function TokenPanel({ selectedElement, setElementStyles }: TokenPanelProps) {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const { tokens } = useTokens();

  const tokenSets = tokens.reduce((acc, token) => {
    const type = token.type;
    if (!acc[type]) {
      acc[type] = [];
    }
    acc[type].push(token);
    return acc;
  }, {} as Record<TokenType, Token[]>);

  return (
    <div className="h-full flex flex-col bg-card text-sm">
      <header className="flex items-center justify-between p-2 border-b border-border">
          <h1 className="text-sm font-semibold px-2">Tokens Studio</h1>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <Settings className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
      </header>
      
      <div className="flex-grow overflow-y-auto">
        <Accordion type="multiple" defaultValue={Object.keys(tokenSets)} className="w-full">
            {Object.entries(tokenSets).map(([type, tokens]) => (
                <AccordionItem value={type} key={type} className="border-b-0">
                    <AccordionTrigger className="px-3 py-2 text-xs font-semibold uppercase tracking-wider hover:no-underline hover:bg-secondary/50">
                        {type}
                    </AccordionTrigger>
                    <AccordionContent className="pt-0 pb-2">
                      <TokenList tokens={tokens} />
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
      
      <footer className="p-2 border-t border-border">
        <Button size="sm" className="w-full" onClick={() => setDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Token
        </Button>
      </footer>

      <NewTokenDialog open={isDialogOpen} onOpenChange={setDialogOpen} />
    </div>
  );
}

function TokenList({ tokens }: { tokens: Token[] }) {
  if (tokens.length === 0) {
    return <p className="text-muted-foreground text-center text-xs px-3 py-4">No tokens in this set.</p>;
  }

  return (
    <div className="space-y-1 px-2">
      {tokens.map(token => (
        <div key={token.id} className="group rounded-md px-2 py-1.5 hover:bg-secondary transition-colors cursor-pointer flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="text-muted-foreground w-4">
                {token.type === 'color' ? <div className="w-3.5 h-3.5 rounded-sm border" style={{ backgroundColor: token.value }}></div> : tokenTypeIcons[token.type]}
              </div>
              <span className="font-mono text-xs">{token.name}</span>
            </div>
            <span className="text-xs text-muted-foreground font-mono bg-background rounded-sm px-1.5 py-0.5 border border-transparent group-hover:border-border">{token.value}</span>
        </div>
      ))}
    </div>
  );
}
