"use client"

import { useState } from 'react';
import { useTokens } from '@/contexts/token-provider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import type { Token, TokenType } from '@/lib/types';
import { ListFilter, Plus, Trash2, CheckSquare, Square } from 'lucide-react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from './ui/resizable';
import { ScrollArea } from './ui/scroll-area';

const tokenCategories = {
  "Sizing": ["sizing", "spacing"],
  "Color": ["color"],
  "Typography": ["typography", "fontFamily", "fontWeight", "lineHeight", "fontSize", "letterSpacing", "paragraphSpacing", "textCase", "textDecoration"],
  "Border": ["borderRadius", "borderWidth", "border"],
  "Effect": ["opacity", "boxShadow"],
  "Composition": ["composition"],
  "Other": ["assets", "dimension", "boolean", "text", "number", "other"]
} as const;

type Category = keyof typeof tokenCategories;

const tokenTypeIcons: Record<string, React.ReactNode> = {
  sizing: <div className="w-3.5 h-3.5" />,
  spacing: <div className="w-3.5 h-3.5" />,
  color: <div className="w-3.5 h-3.5 rounded-sm border" />,
};

interface TokenPanelProps {
  onNewToken: () => void;
}

export function TokenPanel({ onNewToken }: TokenPanelProps) {
  const { tokenSets, activeTokenSet, setActiveTokenSet, addTokenSet, deleteToken } = useTokens();
  const [newSetName, setNewSetName] = useState('');
  const [showNewSetInput, setShowNewSetInput] = useState(false);

  const currentTokens = tokenSets[activeTokenSet] || [];

  const getTokensForCategory = (category: Category): Token[] => {
    const categoryTypes = tokenCategories[category];
    return currentTokens.filter(token => (categoryTypes as readonly string[]).includes(token.type));
  }

  const handleAddSet = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSetName.trim()) {
      addTokenSet(newSetName.trim());
      setNewSetName('');
      setShowNewSetInput(false);
    }
  }

  return (
    <div className="h-full flex flex-col bg-card text-sm">
        <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={35} minSize={25} className="flex flex-col">
                <div className="p-2 flex-grow">
                    <ScrollArea className="h-full">
                      <ul className="space-y-1">
                        {Object.keys(tokenSets).map(setName => (
                          <li 
                              key={setName}
                              className={`flex items-center justify-between rounded-md px-2 py-1.5 cursor-pointer ${activeTokenSet === setName ? 'bg-secondary' : 'hover:bg-secondary/50'}`}
                              onClick={() => setActiveTokenSet(setName)}
                            >
                                <div className="flex items-center gap-2">
                                    {activeTokenSet === setName ? <CheckSquare className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                                    <span className="text-sm font-medium">{setName}</span>
                                </div>
                            </li>
                        ))}
                      </ul>
                    </ScrollArea>
                </div>
                <div className="p-2 border-t border-border">
                  {showNewSetInput ? (
                    <form onSubmit={handleAddSet} className="flex gap-2">
                      <Input
                        autoFocus
                        type="text"
                        placeholder="e.g., color/foundation"
                        className="h-8 text-xs"
                        value={newSetName}
                        onChange={(e) => setNewSetName(e.target.value)}
                        onBlur={() => { if (!newSetName) setShowNewSetInput(false) }}
                      />
                      <Button type="submit" size="sm" className="h-8">Create</Button>
                    </form>
                  ) : (
                    <Button variant="secondary" size="sm" className="w-full" onClick={() => setShowNewSetInput(true)}>
                        <Plus className="mr-2 h-4 w-4" />
                        New Set
                    </Button>
                  )}
                </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={65} className="flex flex-col">
                <ScrollArea className="flex-grow">
                    <Accordion type="multiple" defaultValue={Object.keys(tokenCategories)} className="w-full">
                        {(Object.keys(tokenCategories) as Category[]).map((category) => (
                          <CategoryAccordion key={category} category={category} getTokensForCategory={getTokensForCategory} onNewToken={onNewToken} />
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

function CategoryAccordion({ category, getTokensForCategory, onNewToken }: { category: Category, getTokensForCategory: (c: Category) => Token[], onNewToken: () => void }) {
    const tokens = getTokensForCategory(category);
    
    return (
        <AccordionItem value={category} className="border-b-0">
           <AccordionTrigger 
             className="px-3 py-1.5 text-xs font-semibold uppercase tracking-wider hover:no-underline hover:bg-secondary/50 rounded-sm"
             onPlusClick={onNewToken}
            >
              <div className="flex items-center justify-between w-full">
                  <div className="flex items-center gap-2">
                      {category}
                  </div>
              </div>
          </AccordionTrigger>
          <AccordionContent className="p-0">
             <TokenList tokens={tokens} />
          </AccordionContent>
        </AccordionItem>
    );
}

function TokenList({ tokens }: { tokens: Token[] }) {
  const { deleteToken } = useTokens();
  
  if (tokens.length === 0) {
    return <p className="px-3 py-2 text-xs text-muted-foreground">No tokens in this category.</p>;
  }

  return (
    <div className="space-y-1 px-3 py-2">
      {tokens.map(token => (
        <div key={token.id} className="group rounded-md px-2 py-1.5 hover:bg-secondary transition-colors cursor-pointer flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="text-muted-foreground w-4 flex items-center justify-center">
                {token.type === 'color' ? <div className="w-3 h-3 rounded-sm border" style={{ backgroundColor: token.value }}></div> : tokenTypeIcons[token.type]}
              </div>
              <span className="font-mono">{token.name}</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="text-muted-foreground font-mono bg-background rounded-sm px-1.5 py-0.5 border border-transparent group-hover:border-border">{token.value}</span>
                 <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100" onClick={() => deleteToken(token.id)}>
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground"/>
                 </Button>
            </div>
        </div>
      ))}
    </div>
  );
}
