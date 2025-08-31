"use client"

import { useState } from 'react';
import { TokenPanel } from './token-panel';
import { CanvasPanel } from './canvas-panel';
import { PropertiesPanel } from './properties-panel';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function MainLayout() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [elementStyles, setElementStyles] = useState<Record<string, React.CSSProperties>>({
    'el-1': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingMd)', color: 'var(--token-colorText)' },
    'el-2': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingMd)', color: 'var(--token-colorText)' },
    'el-3': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingLg)', color: 'var(--token-colorText)' },
  });

  return (
    <div className="h-screen w-screen bg-zinc-900 text-foreground">
        <ResizablePanelGroup direction="horizontal" className="h-full w-full">
            <ResizablePanel defaultSize={25} minSize={20} className="bg-card">
                <TokenPanel setElementStyles={setElementStyles} selectedElement={selectedElement} />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={75} minSize={30}>
                <div className="h-full w-full flex items-center justify-center p-8">
                  <p className="text-center text-muted-foreground text-sm">This is a mock canvas. In a real app, your components would be rendered here.</p>
                </div>
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>
  );
}
