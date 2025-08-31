"use client"

import { useState } from 'react';
import { TokenPanel } from './token-panel';
import { SettingsDialog } from './settings-dialog';
import { NewTokenDialog } from './new-token-dialog';
import { JsonExportDialog } from './json-export-dialog';
import { TokenFlowLogo } from './tokenflow-logo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MoreHorizontal, X, Search, ListTree, Braces } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';

export function MainLayout() {
  const [isNewTokenDialogOpen, setNewTokenDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setSettingsDialogOpen] = useState(false);
  const [isJsonDialogOpen, setJsonDialogOpen] = useState(false);
  
  return (
    <div className="h-full w-full bg-card text-foreground flex flex-col">
      <header className="flex items-center justify-between p-2 pl-3 border-b border-border">
          <div className="flex items-center gap-2">
            <TokenFlowLogo className="w-5 h-5" />
            <h1 className="text-sm font-semibold">Tokens Studio for Studio</h1>
          </div>
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <MoreHorizontal className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7">
                <X className="h-4 w-4" />
            </Button>
          </div>
      </header>
      
      <Tabs defaultValue="tokens" className="flex flex-col flex-grow">
        <TabsList className="m-2 bg-transparent justify-start border-b border-border rounded-none p-0 h-auto">
          <TabsTrigger value="tokens" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Tokens</TabsTrigger>
          <TabsTrigger value="inspect" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Inspect</TabsTrigger>
          <TabsTrigger value="settings" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent" onClick={() => setSettingsDialogOpen(true)}>Settings</TabsTrigger>
        </TabsList>

        <div className="flex items-center justify-between gap-2 px-3 py-1">
          <div className="relative w-full">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search" className="h-8 pl-7 text-xs" />
          </div>
          <Select defaultValue="none">
            <SelectTrigger className="text-xs h-8 w-[150px] flex-shrink-0">
              <span className="text-muted-foreground mr-1">Theme:</span>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="none">None</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon" className="h-8 w-8 flex-shrink-0">
            <ListTree className="h-4 w-4"/>
          </Button>
           <Button variant="outline" size="icon" className="h-8 w-8 flex-shrink-0" onClick={() => setJsonDialogOpen(true)}>
            <Braces className="h-4 w-4"/>
          </Button>
        </div>

        <Separator className="my-2" />

        <TabsContent value="tokens" className="flex-grow overflow-hidden mt-0">
          <TokenPanel onNewToken={() => setNewTokenDialogOpen(true)} />
        </TabsContent>
        <TabsContent value="inspect" className="p-4 text-sm text-muted-foreground">
          Inspect your tokens here.
        </TabsContent>
      </Tabs>
      
      <NewTokenDialog open={isNewTokenDialogOpen} onOpenChange={setNewTokenDialogOpen} />
      <SettingsDialog open={isSettingsDialogOpen} onOpenChange={setSettingsDialogOpen} />
      <JsonExportDialog open={isJsonDialogOpen} onOpenChange={setJsonDialogOpen} />
    </div>
  );
}
