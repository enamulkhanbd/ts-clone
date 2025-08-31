export type TokenType = 'color' | 'spacing' | 'typography' | 'other';

export interface Token {
  id: string;
  name: string;
  type: TokenType;
  value: string;
  description?: string;
}
