"use client"

import { useState } from 'react';
import { TokenPanel } from './token-panel';
import { CanvasPanel } from './canvas-panel';
import { PropertiesPanel } from './properties-panel';
import { SyncPanel } from './sync-panel';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function MainLayout() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [elementStyles, setElementStyles] = useState<Record<string, React.CSSProperties>>({
    'el-1': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingMd)', color: 'var(--token-colorText)' },
    'el-2': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingMd)', color: 'var(--token-colorText)' },
    'el-3': { backgroundColor: 'var(--token-colorBackground)', padding: 'var(--token-spacingLg)', color: 'var(--token-colorText)' },
  });

  return (
    <div className="h-screen w-screen bg-background text-foreground">
        <ResizablePanelGroup direction="horizontal" className="h-full w-full">
            <ResizablePanel defaultSize={25} minSize={20}>
                <div className="h-full p-4">
                    <TokenPanel setElementStyles={setElementStyles} selectedElement={selectedElement} />
                </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={50} minSize={30}>
                <CanvasPanel
                    selectedElement={selectedElement}
                    setSelectedElement={setSelectedElement}
                    elementStyles={elementStyles}
                />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={25} minSize={20}>
                <div className="h-full p-4 flex flex-col gap-4">
                    <PropertiesPanel selectedElement={selectedElement} elementStyle={selectedElement ? elementStyles[selectedElement] : undefined} />
                    <SyncPanel />
                </div>
            </ResizablePanel>
        </ResizablePanelGroup>
    </div>
  );
}
