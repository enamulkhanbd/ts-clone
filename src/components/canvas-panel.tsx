"use client"

import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';

interface CanvasPanelProps {
  selectedElement: string | null;
  setSelectedElement: (id: string | null) => void;
  elementStyles: Record<string, React.CSSProperties>;
}

export function CanvasPanel({ selectedElement, setSelectedElement, elementStyles }: CanvasPanelProps) {
  const elements = [
    { id: 'el-1', text: 'Header Element' },
    { id: 'el-2', text: 'Body Content' },
    { id: 'el-3', text: 'Footer Section' },
  ];

  return (
    <div className="h-full w-full flex items-center justify-center bg-zinc-900 p-8">
      <Card className="w-full h-full max-w-2xl max-h-[800px] bg-background shadow-2xl">
        <CardContent className="p-8 h-full flex flex-col gap-6 justify-center items-stretch">
          <p className="text-center text-muted-foreground text-sm">Mock Figma Canvas - Click an element to select</p>
          {elements.map(el => (
            <div
              key={el.id}
              onClick={() => setSelectedElement(el.id)}
              style={elementStyles[el.id]}
              className={cn(
                'rounded-lg flex items-center justify-center text-center transition-all duration-300 ease-in-out cursor-pointer h-24',
                'border-2 border-transparent',
                selectedElement === el.id ? 'border-primary shadow-lg scale-105' : 'hover:border-dashed hover:border-muted-foreground'
              )}
            >
              <span className="font-medium text-sm" style={{font: elementStyles[el.id]?.font}}>{el.text}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
