"use client"

import { useState } from 'react';
import { useTokens } from '@/contexts/token-provider';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Token, TokenType } from '@/lib/types';
import { Check, GripVertical, ListFilter, Plus, PlusCircle, Trash2 } from 'lucide-react';
import { Badge } from './ui/badge';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { ScrollArea } from './ui/scroll-area';
import { Checkbox } from './ui/checkbox';

const tokenCategories = {
  "Sizing": ["sizing", "spacing"],
  "Color": ["color"],
  "Border": ["borderRadius", "borderWidth", "border"],
  "Effect": ["opacity", "boxShadow"],
  "Typography": ["typography", "fontFamily", "fontWeight", "lineHeight", "fontSize", "letterSpacing", "paragraphSpacing", "textCase", "textDecoration"],
  "Other": ["composition", "assets", "dimension", "boolean", "text", "number", "other"]
} as const;

type Category = keyof typeof tokenCategories;


const tokenTypeIcons: Record<string, React.ReactNode> = {
  sizing: <GripVertical className="w-3.5 h-3.5" />,
  spacing: <GripVertical className="w-3.5 h-3.5" />,
  color: <div className="w-3.5 h-3.5 rounded-sm border" />,
};

interface TokenPanelProps {
  onNewToken: () => void;
}

export function TokenPanel({ onNewToken }: TokenPanelProps) {
  const { tokens } = useTokens();
  const [activeTokenSet, setActiveTokenSet] = useState('global');

  const tokenSets = {
    global: tokens
  };

  const currentTokens = tokenSets[activeTokenSet as keyof typeof tokenSets] || [];

  const getTokensForCategory = (category: Category): Record<string, Token[]> => {
    const categoryTypes = tokenCategories[category];
    const relevantTokens = currentTokens.filter(token => (categoryTypes as readonly string[]).includes(token.type));

    const grouped = relevantTokens.reduce((acc, token) => {
        if (!acc[token.type]) {
            acc[token.type] = [];
        }
        acc[token.type].push(token);
        return acc;
    }, {} as Record<string, Token[]>);

    // Ensure all types for the category exist, even if empty
    categoryTypes.forEach(type => {
        if (!grouped[type]) {
            grouped[type] = [];
        }
    })

    return grouped;
  }

  return (
    <div className="h-full flex flex-col bg-card text-sm">
        <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={35} minSize={25} className="flex flex-col">
                <div className="p-2 flex-grow">
                    <ul className="space-y-1">
                       <li 
                          className={`flex items-center justify-between rounded-md px-2 py-1.5 cursor-pointer ${activeTokenSet === 'global' ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                          onClick={() => setActiveTokenSet('global')}
                        >
                            <div className="flex items-center gap-2">
                                <Checkbox checked={activeTokenSet === 'global'} id="set-global" />
                                <label htmlFor="set-global" className="text-sm font-medium">global</label>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="p-2 border-t border-border">
                    <Button variant="secondary" size="sm" className="w-full">
                        <Plus className="mr-2 h-4 w-4" />
                        New Set
                    </Button>
                </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65} className="flex flex-col">
                <ScrollArea className="flex-grow">
                    <Accordion type="multiple" defaultValue={Object.keys(tokenCategories)} className="w-full">
                        {Object.keys(tokenCategories).map((category) => (
                            <CategoryAccordion key={category} category={category as Category} getTokensForCategory={getTokensForCategory} onNewToken={onNewToken} />
                        ))}
                    </Accordion>
                </ScrollArea>
                <div className="p-2 border-t border-border flex flex-col gap-2">
                    <Button variant="ghost" size="sm" className="w-full justify-center text-muted-foreground">
                        Hide empty groups
                    </Button>
                    <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm" className="w-full">
                            <ListFilter className="mr-2 h-4 w-4" />
                            Styles & Variables
                        </Button>
                        <Button size="sm" className="w-full">
                            Apply to selection
                        </Button>
                    </div>
                </div>
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>
  );
}

function CategoryAccordion({ category, getTokensForCategory, onNewToken }: { category: Category, getTokensForCategory: (c: Category) => Record<string, Token[]>, onNewToken: () => void }) {
    const tokensByType = getTokensForCategory(category);
    const isPro = category === 'Composition';
    
    // Don't render Typography parent if no typography tokens exist
    if (category === 'Typography' && Object.values(tokensByType).every(arr => arr.length === 0)) {
        return null;
    }

    const renderTrigger = (name: string, isChild: boolean) => (
        <AccordionTrigger className={`px-3 py-2 text-xs font-semibold uppercase tracking-wider hover:no-underline hover:bg-secondary/50 ${isChild ? 'pl-6' : ''}`}>
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                    {name} 
                    {isPro && <Badge variant="secondary" className="text-purple-400">GET PRO</Badge>}
                </div>
            </div>
        </AccordionTrigger>
    );
    
    return (
        <AccordionItem value={category} className="border-b border-border">
            {renderTrigger(category, false)}
            <AccordionContent className="p-0">
                {category !== 'Typography' ? (
                   <TokenList tokens={Object.values(tokensByType).flat()} onNewToken={onNewToken} />
                ) : (
                    <Accordion type="multiple" className="w-full">
                        {Object.entries(tokensByType).map(([type, tokens]) => {
                           if (tokens.length === 0) return null;
                           return (
                                <AccordionItem key={type} value={type} className="border-0">
                                    {renderTrigger(type, true)}
                                    <AccordionContent className="pl-6 pr-3 pb-2 pt-0">
                                        <TokenList tokens={tokens} onNewToken={onNewToken} />
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                )}
            </AccordionContent>
        </AccordionItem>
    );
}

function TokenList({ tokens, onNewToken }: { tokens: Token[], onNewToken: () => void }) {
  return (
    <div className="space-y-1 px-3 py-2">
      {tokens.map(token => (
        <div key={token.id} className="group rounded-md px-2 py-1.5 hover:bg-secondary transition-colors cursor-pointer flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="text-muted-foreground w-4">
                {token.type === 'color' ? <div className="w-3.5 h-3.5 rounded-sm border" style={{ backgroundColor: token.value }}></div> : tokenTypeIcons[token.type]}
              </div>
              <span className="font-mono">{token.name}</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-muted-foreground font-mono bg-background rounded-sm px-1.5 py-0.5 border border-transparent group-hover:border-border">{token.value}</span>
                 <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100">
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground"/>
                 </Button>
            </div>
        </div>
      ))}
      <button onClick={onNewToken} className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-full text-left rounded-md px-2 py-1.5 mt-2">
          <PlusCircle className="w-3.5 h-3.5" />
          <span>New Token</span>
      </button>
    </div>
  );
}