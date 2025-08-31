export type TokenType = 
  | 'sizing'
  | 'spacing'
  | 'color'
  | 'borderRadius'
  | 'borderWidth'
  | 'border'
  | 'opacity'
  | 'boxShadow'
  | 'typography'
  | 'fontFamily'
  | 'fontWeight'
  | 'lineHeight'
  | 'fontSize'
  | 'letterSpacing'
  | 'paragraphSpacing'
  | 'textCase'
  | 'textDecoration'
  | 'composition'
  | 'assets'
  | 'dimension'
  | 'boolean'
  | 'text'
  | 'number'
  | 'other';

export interface Token {
  id: string;
  name: string;
  type: TokenType;
  value: string;
  description?: string;
}
