"use client";

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Token, TokenType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface TokenContextType {
  tokens: Token[];
  addToken: (token: Omit<Token, 'id'>) => void;
  updateToken: (token: Token) => void;
  deleteToken: (tokenId: string) => void;
  getTokensByType: (type: TokenType) => Token[];
}

const TokenContext = createContext<TokenContextType | undefined>(undefined);

const initialTokens: Token[] = [
  { id: '1', name: 'primary', type: 'color', value: '#64B5F6', description: 'Main brand color' },
  { id: '2', name: 'background', type: 'color', value: '#222222', description: 'App background' },
  { id: '3', name: 'text', type: 'color', value: '#F5F5F5', description: 'Primary text color' },
  { id: '4', name: 'md', type: 'spacing', value: '16px', description: 'Medium spacing unit' },
  { id: '5', name: 'lg', type: 'spacing', value: '32px', description: 'Large spacing unit' },
  { id: '6', name: 'heading', type: 'fontFamily', value: 'Inter', description: 'Heading font style' },
  { id: '7', name: 'body', type: 'fontFamily', value: 'Inter', description: 'Body font style' },
  { id: '8', name: 'sm', type: 'borderRadius', value: '4px', description: 'Small border radius' },
  { id: '9', name: 'default', type: 'borderWidth', value: '1px', description: 'Default border width' },
  { id: '10', name: 'h1', type: 'fontSize', value: '3rem', description: 'Level 1 Heading' },
];

export function TokenProvider({ children }: { children: ReactNode }) {
  const [tokens, setTokens] = useState<Token[]>(initialTokens);
  const { toast } = useToast();

  useEffect(() => {
    const styleId = 'dynamic-token-styles';
    let styleSheet = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleSheet) {
      styleSheet = document.createElement('style');
      styleSheet.id = styleId;
      document.head.appendChild(styleSheet);
    }
    
    const cssVariables = tokens.map(token => `--token-${token.name}: ${token.value};`).join('\n');
    styleSheet.innerHTML = `:root { ${cssVariables} }`;

  }, [tokens]);

  const addToken = useCallback((tokenData: Omit<Token, 'id'>) => {
    if (tokens.some(t => t.name === tokenData.name)) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'A token with this name already exists.',
      });
      return;
    }
    const newId = Date.now().toString();
    const newToken = { id: newId, ...tokenData };
    setTokens(prev => [newToken, ...prev]);
    toast({
        title: 'Token Created',
        description: `Token "${newToken.name}" has been successfully created.`,
    })
  }, [tokens, toast]);

  const updateToken = useCallback((updatedToken: Token) => {
    setTokens(prev => prev.map(t => t.id === updatedToken.id ? updatedToken : t));
    toast({
        title: 'Token Updated',
        description: `Token "${updatedToken.name}" has been successfully updated.`,
    })
  }, [toast]);

  const deleteToken = useCallback((tokenId: string) => {
    setTokens(prev => prev.filter(t => t.id !== tokenId));
     toast({
        title: 'Token Deleted',
        description: `Token has been deleted.`,
    })
  }, [toast]);

  const getTokensByType = useCallback((type: TokenType) => {
    return tokens.filter(t => t.type === type);
  }, [tokens]);

  const value = { tokens, addToken, updateToken, deleteToken, getTokensByType };

  return <TokenContext.Provider value={value}>{children}</TokenContext.Provider>;
}

export function useTokens() {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useTokens must be used within a TokenProvider');
  }
  return context;
}
