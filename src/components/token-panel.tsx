"use client"

import { useState } from 'react';
import { useTokens } from '@/contexts/token-provider';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { NewTokenDialog } from './new-token-dialog';
import { TokenFlowLogo } from './tokenflow-logo';
import type { Token, TokenType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Paintbrush, Ruler, Type, ToyBrick, PlusCircle } from 'lucide-react';

interface TokenPanelProps {
  selectedElement: string | null;
  setElementStyles: React.Dispatch<React.SetStateAction<Record<string, React.CSSProperties>>>;
}

const tokenTypeIcons = {
  color: <Paintbrush className="w-4 h-4 mr-2" />,
  spacing: <Ruler className="w-4 h-4 mr-2" />,
  typography: <Type className="w-4 h-4 mr-2" />,
  other: <ToyBrick className="w-4 h-4 mr-2" />,
};

export function TokenPanel({ selectedElement, setElementStyles }: TokenPanelProps) {
  const [isDialogOpen, setDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleApplyToken = (token: Token) => {
    if (!selectedElement) {
      toast({
        variant: 'destructive',
        title: 'No element selected',
        description: 'Please select an element on the canvas to apply the token.',
      });
      return;
    }

    let styleProperty: keyof React.CSSProperties | null = null;
    switch (token.type) {
      case 'color':
        styleProperty = 'backgroundColor';
        break;
      case 'spacing':
        styleProperty = 'padding';
        break;
      case 'typography':
        styleProperty = 'font';
        break;
    }
    
    if (styleProperty) {
      setElementStyles(prev => ({
        ...prev,
        [selectedElement]: {
          ...prev[selectedElement],
          [styleProperty!]: `var(--token-${token.name})`
        }
      }));
       toast({
        title: 'Token Applied',
        description: `Token "${token.name}" applied to ${selectedElement}.`,
      });
    }
  };

  return (
    <Card className="h-full flex flex-col border-0">
      <CardHeader className="flex flex-row items-center justify-between p-4 border-b">
        <div className="flex items-center gap-2">
            <TokenFlowLogo className="h-6 w-6" />
            <h1 className="text-xl font-bold">TokenFlow</h1>
        </div>
        <Button size="sm" onClick={() => setDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          New Token
        </Button>
      </CardHeader>
      <Tabs defaultValue="all" className="flex-grow flex flex-col p-0">
        <div className="p-4">
            <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="color">Colors</TabsTrigger>
                <TabsTrigger value="spacing">Spacing</TabsTrigger>
                <TabsTrigger value="typography">Typography</TabsTrigger>
            </TabsList>
        </div>
        <CardContent className="flex-grow overflow-auto p-4 pt-0">
          <TabsContent value="all" className="mt-0">
            <TokenList onApplyToken={handleApplyToken} />
          </TabsContent>
          <TabsContent value="color" className="mt-0">
            <TokenList type="color" onApplyToken={handleApplyToken} />
          </TabsContent>
          <TabsContent value="spacing" className="mt-0">
            <TokenList type="spacing" onApplyToken={handleApplyToken} />
          </TabsContent>
          <TabsContent value="typography" className="mt-0">
            <TokenList type="typography" onApplyToken={handleApplyToken} />
          </TabsContent>
        </CardContent>
      </Tabs>
      <NewTokenDialog open={isDialogOpen} onOpenChange={setDialogOpen} />
    </Card>
  );
}

function TokenList({ type, onApplyToken }: { type?: TokenType, onApplyToken: (token: Token) => void }) {
  const { tokens } = useTokens();
  const filteredTokens = type ? tokens.filter(t => t.type === type) : tokens;

  if (filteredTokens.length === 0) {
    return <p className="text-muted-foreground text-center text-sm mt-8">No tokens of this type.</p>;
  }

  return (
    <div className="space-y-2">
      {filteredTokens.map(token => (
        <div key={token.id} onClick={() => onApplyToken(token)} className="group rounded-lg p-3 bg-card-darker hover:bg-secondary transition-colors cursor-pointer border">
            <div className="flex items-center justify-between">
                <div className="flex items-center">
                    {token.type === 'color' && <div className="w-4 h-4 rounded-full mr-3 border" style={{ backgroundColor: token.value }}></div>}
                    {token.type !== 'color' && <div className="mr-3 text-muted-foreground">{tokenTypeIcons[token.type]}</div>}
                    <span className="font-medium text-sm">{token.name}</span>
                </div>
                <span className="text-xs text-muted-foreground font-mono">{token.value}</span>
            </div>
        </div>
      ))}
    </div>
  );
}