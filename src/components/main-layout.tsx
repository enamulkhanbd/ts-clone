"use client"

import { useState, useMemo } from 'react';
import { TokenPanel } from './token-panel';
import { SettingsDialog } from './settings-dialog';
import { NewTokenDialog } from './new-token-dialog';
import { JsonViewer } from './json-viewer';
import { TokenFlowLogo } from './tokenflow-logo';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MoreHorizontal, X, Search, ListTree, Copy, GitBranch, ArrowDownToLine, ArrowUpFromLine, Save } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { ScrollArea } from './ui/scroll-area';
import { useTokens } from '@/contexts/token-provider';
import { useToast } from '@/hooks/use-toast';

export function MainLayout() {
  const [isNewTokenDialogOpen, setNewTokenDialogOpen] = useState(false);
  const [isSettingsDialogOpen, setSettingsDialogOpen] = useState(false);
  
  const { tokenSets, setTokenSetsFromString } = useTokens();
  const { toast } = useToast();

  const originalJson = useMemo(() => JSON.stringify(tokenSets, null, 2), [tokenSets]);
  const [editedJson, setEditedJson] = useState(originalJson);
  const [jsonError, setJsonError] = useState(false);
  
  const hasChanges = editedJson !== originalJson;

  const handleJsonChange = (newJson: string) => {
    setEditedJson(newJson);
    try {
      JSON.parse(newJson);
      setJsonError(false);
    } catch (e) {
      setJsonError(true);
    }
  };

  const handleApplyJson = () => {
    if (jsonError) {
       toast({
        variant: "destructive",
        title: "Invalid JSON",
        description: "Please fix the errors in the JSON before applying.",
      });
      return;
    }
    setTokenSetsFromString(editedJson);
  };
  
  const handleCopy = () => {
    navigator.clipboard.writeText(editedJson);
    toast({
        title: "Copied to Clipboard",
        description: "The JSON tokens have been copied.",
    });
  }

  const handleTabChange = (value: string) => {
    if (value === 'json') {
      setEditedJson(JSON.stringify(tokenSets, null, 2));
      setJsonError(false);
    }
  }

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
      
      <Tabs defaultValue="tokens" className="flex flex-col flex-grow" onValueChange={handleTabChange}>
        <TabsList className="m-2 bg-transparent justify-start border-b border-border rounded-none p-0 h-auto">
          <TabsTrigger value="tokens" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Tokens</TabsTrigger>
          <TabsTrigger value="inspect" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">Inspect</TabsTrigger>
          <TabsTrigger value="json" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent">JSON</TabsTrigger>
          <TabsTrigger value="settings" className="py-2 text-xs rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:shadow-none data-[state=active]:bg-transparent" onClick={() => setSettingsDialogOpen(true)}>Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="tokens" className="flex-grow overflow-hidden mt-0">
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
          </div>

          <Separator className="my-2" />
          <TokenPanel onNewToken={() => setNewTokenDialogOpen(true)} />
        </TabsContent>
        <TabsContent value="inspect" className="p-4 text-sm text-muted-foreground mt-0">
          Inspect your tokens here.
        </TabsContent>
        <TabsContent value="json" className="flex-grow overflow-hidden mt-0 flex flex-col">
            <div className="p-2 border-b border-border flex justify-between items-center min-h-[50px]">
                <div className="flex gap-2">
                    <Button onClick={handleCopy} size="sm" variant="outline">
                        <Copy className="mr-2 h-4 w-4" />
                        Copy JSON
                    </Button>
                    {hasChanges && (
                        <Button onClick={handleApplyJson} size="sm" disabled={jsonError}>
                            <Save className="mr-2 h-4 w-4" />
                            Apply & Save Changes
                        </Button>
                    )}
                </div>
                 {jsonError && <p className="text-xs text-destructive">Invalid JSON format</p>}
            </div>
            <div className="flex-grow rounded-md bg-[#1e1e1e] overflow-hidden">
                <JsonViewer 
                    jsonString={editedJson} 
                    onJsonChange={handleJsonChange}
                    hasError={jsonError} 
                />
            </div>
        </TabsContent>
      </Tabs>

      <footer className="flex items-center justify-between px-3 py-1.5 border-t border-border text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5" />
            <span>main</span>
          </div>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-1.5 hover:text-foreground">
              <ArrowDownToLine className="h-3.5 w-3.5" />
              <span>Pull</span>
            </button>
             <button className="flex items-center gap-1.5 hover:text-foreground">
              <ArrowUpFromLine className="h-3.5 w-3.5" />
              <span>Push</span>
            </button>
          </div>
        </div>
        <div>
          <span>V 1.0.0</span>
        </div>
      </footer>
      
      <NewTokenDialog open={isNewTokenDialogOpen} onOpenChange={setNewTokenDialogOpen} />
      <SettingsDialog open={isSettingsDialogOpen} onOpenChange={setSettingsDialogOpen} />
    </div>
  );
}
