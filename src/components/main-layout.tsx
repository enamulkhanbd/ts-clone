"use client"

import { TokenPanel } from './token-panel';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/ui/resizable"

export function MainLayout() {
  return (
    <div className="h-screen w-screen bg-zinc-900 text-foreground">
        <ResizablePanelGroup direction="horizontal" className="h-full w-full">
            <ResizablePanel defaultSize={25} minSize={20} className="bg-card">
                <TokenPanel />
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
