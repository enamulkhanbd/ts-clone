"use client";

import type { ReactNode } from 'react';
import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { Token, TokenType } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

interface TokenContextType {
  tokenSets: Record<string, Token[]>;
  activeTokenSet: string;
  tokens: Token[];
  addToken: (token: Omit<Token, 'id'>) => void;
  updateToken: (token: Token) => void;
  deleteToken: (tokenId: string) => void;
  getTokensByType: (type: TokenType) => Token[];
  setActiveTokenSet: (setName: string) => void;
  addTokenSet: (setName: string) => void;
  setTokenSetsFromString: (jsonString: string) => void;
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
  const [tokenSets, setTokenSets] = useState<Record<string, Token[]>>({ global: initialTokens });
  const [activeTokenSet, setActiveTokenSet] = useState('global');
  const { toast } = useToast();

  const allTokens = Object.values(tokenSets).flat();

  useEffect(() => {
    const styleId = 'dynamic-token-styles';
    let styleSheet = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!styleSheet) {
      styleSheet = document.createElement('style');
      styleSheet.id = styleId;
      document.head.appendChild(styleSheet);
    }
    
    const cssVariables = allTokens.map(token => `--token-${token.name}: ${token.value};`).join('\n');
    styleSheet.innerHTML = `:root { ${cssVariables} }`;

  }, [tokenSets]);

  const addToken = useCallback((tokenData: Omit<Token, 'id'>) => {
    if (allTokens.some(t => t.name === tokenData.name)) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'A token with this name already exists.',
      });
      return;
    }
    const newId = Date.now().toString();
    const newToken = { id: newId, ...tokenData };
    
    setTokenSets(prev => {
      const newSets = { ...prev };
      newSets[activeTokenSet] = [newToken, ...newSets[activeTokenSet]];
      return newSets;
    });

    toast({
        title: 'Token Created',
        description: `Token "${newToken.name}" has been successfully created in set "${activeTokenSet}".`,
    })
  }, [allTokens, activeTokenSet, toast]);

  const updateToken = useCallback((updatedToken: Token) => {
     setTokenSets(prev => {
      const newSets = { ...prev };
      for (const setName in newSets) {
        const tokenIndex = newSets[setName].findIndex(t => t.id === updatedToken.id);
        if (tokenIndex > -1) {
          newSets[setName][tokenIndex] = updatedToken;
          break;
        }
      }
      return newSets;
    });
    toast({
        title: 'Token Updated',
        description: `Token "${updatedToken.name}" has been successfully updated.`,
    })
  }, [toast]);

  const deleteToken = useCallback((tokenId: string) => {
    let deletedTokenName = '';
    setTokenSets(prev => {
      const newSets = { ...prev };
       for (const setName in newSets) {
        const tokenIndex = newSets[setName].findIndex(t => t.id === tokenId);
        if (tokenIndex > -1) {
          deletedTokenName = newSets[setName][tokenIndex].name;
          newSets[setName] = newSets[setName].filter(t => t.id !== tokenId);
          break;
        }
      }
      return newSets;
    });
     toast({
        title: 'Token Deleted',
        description: `Token "${deletedTokenName}" has been deleted.`,
    })
  }, [toast]);

  const addTokenSet = useCallback((setName: string) => {
    if (tokenSets[setName]) {
       toast({
        variant: 'destructive',
        title: 'Error',
        description: `A token set named "${setName}" already exists.`,
      });
      return;
    }
    setTokenSets(prev => ({...prev, [setName]: []}));
    setActiveTokenSet(setName);
    toast({
      title: 'Token Set Created',
      description: `New set "${setName}" has been created.`,
    })
  }, [tokenSets, toast]);

  const setTokenSetsFromString = useCallback((jsonString: string) => {
    try {
      const newSets = JSON.parse(jsonString);
      // Basic validation
      if (typeof newSets !== 'object' || newSets === null || Array.isArray(newSets)) {
        throw new Error('JSON must be an object of token sets.');
      }
      // TODO: Add more robust validation for token structure
      setTokenSets(newSets);
      toast({
        title: 'Tokens Updated',
        description: 'Your changes from the JSON editor have been applied.',
      });
    } catch (e) {
      toast({
        variant: 'destructive',
        title: 'Invalid JSON format',
        description: 'The provided JSON could not be parsed. Please check the syntax.',
      });
    }
  }, [toast]);


  const getTokensByType = useCallback((type: TokenType) => {
    return (tokenSets[activeTokenSet] || []).filter(t => t.type === type);
  }, [tokenSets, activeTokenSet]);

  const value = { 
    tokenSets, 
    activeTokenSet,
    tokens: tokenSets[activeTokenSet] || [],
    addToken, 
    updateToken, 
    deleteToken, 
    getTokensByType,
    setActiveTokenSet,
    addTokenSet,
    setTokenSetsFromString
  };

  return <TokenContext.Provider value={value}>{children}</TokenContext.Provider>;
}

export function useTokens() {
  const context = useContext(TokenContext);
  if (context === undefined) {
    throw new Error('useTokens must be used within a TokenProvider');
  }
  return context;
}
