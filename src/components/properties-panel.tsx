"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface PropertiesPanelProps {
  selectedElement: string | null;
  elementStyle?: React.CSSProperties;
}

export function PropertiesPanel({ selectedElement, elementStyle }: PropertiesPanelProps) {
  return (
    <Card className="border-0">
      <CardHeader>
        <CardTitle>Properties</CardTitle>
        <CardDescription>
          {selectedElement ? `Styles for ${selectedElement}` : 'Select an element to see its properties.'}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {selectedElement && elementStyle ? (
          <div className="space-y-2 text-sm font-mono bg-secondary/50 rounded-md p-4">
            {Object.entries(elementStyle).map(([key, value]) => {
                const camelToKebab = (s: string) => s.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);
                if (typeof value === 'string' || typeof value === 'number') {
                     return (
                        <div key={key}>
                            <span className="text-muted-foreground">{camelToKebab(key)}:</span>
                            <span className="text-primary ml-2">{value.toString()};</span>
                        </div>
                    )
                }
                return null
            })}
          </div>
        ) : (
          <div className="text-center text-muted-foreground text-sm py-8">
            No element selected
          </div>
        )}
      </CardContent>
    </Card>
  );
}
