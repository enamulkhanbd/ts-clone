"use client"

import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Github, Save, Loader2, CheckCircle, XCircle } from 'lucide-react';

interface SettingsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type SyncProvider = 'github' | 'azure';
type ConnectionStatus = 'idle' | 'connecting' | 'connected' | 'error';

function AzureDevOpsIcon(props: React.ComponentProps<'svg'>) {
    return (
        <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
            <path d="M18.963 2.537L13.11 0v4.832l5.853-2.295zM4 6.81l7.857 5.513L4 17.19V6.81zm9.857 6.702l6.09-4.32-15.947-6.65v18.067l15.947-6.65-6.09-4.32z" fill="currentColor"/>
        </svg>
    )
}

export function SettingsDialog({ open, onOpenChange }: SettingsDialogProps) {
  const [activeTab, setActiveTab] = useState<SyncProvider>("github");
  const [githubPat, setGithubPat] = useState('');
  const [azurePat, setAzurePat] = useState('');
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>('idle');

  const handleConnect = async () => {
    setConnectionStatus('connecting');
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const pat = activeTab === 'github' ? githubPat : azurePat;

    if (pat) {
        // In a real app, you'd verify the PAT with the provider's API
      if (pat.length > 10) { // Simple validation for demo
        setConnectionStatus('connected');
      } else {
        setConnectionStatus('error');
      }
    } else {
        setConnectionStatus('error');
    }
  };

  const onTabChange = (value: string) => {
    setActiveTab(value as SyncProvider);
    setConnectionStatus('idle'); // Reset status on tab change
    setGithubPat('');
    setAzurePat('');
  }
  
  const renderStatus = () => {
    switch (connectionStatus) {
      case 'connecting':
        return <p className="text-sm text-muted-foreground flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" />Connecting...</p>;
      case 'connected':
        return <p className="text-sm text-green-500 flex items-center gap-2"><CheckCircle className="h-4 w-4" />Connected successfully.</p>;
      case 'error':
        return <p className="text-sm text-destructive flex items-center gap-2"><XCircle className="h-4 w-4" />Connection failed. Check your token.</p>;
      case 'idle':
      default:
        return null;
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Settings</DialogTitle>
          <DialogDescription>
            Manage your token synchronization settings.
          </DialogDescription>
        </DialogHeader>
        
        <Tabs defaultValue="sync" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="general">General</TabsTrigger>
                <TabsTrigger value="sync">Sync</TabsTrigger>
            </TabsList>
            <TabsContent value="general" className="p-4">
                <p className="text-sm text-muted-foreground">General settings will be available here.</p>
            </TabsContent>
            <TabsContent value="sync">
                 <div className="flex gap-4">
                    <div className="w-1/3">
                        <Tabs
                            orientation="vertical"
                            value={activeTab}
                            onValueChange={onTabChange}
                            className="w-full"
                        >
                            <TabsList className="flex flex-col h-auto bg-transparent border-r">
                                <TabsTrigger value="github" className="w-full justify-start gap-2">
                                    <Github className="h-4 w-4" /> GitHub
                                </TabsTrigger>
                                <TabsTrigger value="azure" className="w-full justify-start gap-2">
                                    <AzureDevOpsIcon className="h-4 w-4" /> Azure
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>
                    </div>
                    <div className="w-2/3">
                        <div className="space-y-4">
                            {activeTab === 'github' && (
                                <div className="space-y-4">
                                    <div>
                                        <Label htmlFor="github-pat">Personal Access Token</Label>
                                        <Input id="github-pat" type="password" placeholder="ghp_..." value={githubPat} onChange={(e) => setGithubPat(e.target.value)} disabled={connectionStatus === 'connecting'} />
                                        <p className="text-xs text-muted-foreground mt-1">Required scopes: `repo`.</p>
                                    </div>
                                    <div className="h-8">
                                        {connectionStatus !== 'idle' && renderStatus()}
                                    </div>
                                    <Button onClick={handleConnect} disabled={connectionStatus === 'connecting' || !githubPat}>
                                        {connectionStatus === 'connecting' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                        Connect to GitHub
                                    </Button>
                                    {connectionStatus === 'connected' && (
                                        <>
                                            <div>
                                                <Label htmlFor="github-repo">Repository</Label>
                                                <Input id="github-repo" placeholder="owner/repo-name" />
                                            </div>
                                            <div>
                                                <Label htmlFor="github-branch">Branch</Label>
                                                <Input id="github-branch" placeholder="main" />
                                            </div>
                                            <div>
                                                <Label htmlFor="github-path">File Path</Label>
                                                <Input id="github-path" placeholder="data/tokens.json" />
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                            {activeTab === 'azure' && (
                                <div className="space-y-4">
                                     <div>
                                        <Label htmlFor="azure-pat">Personal Access Token</Label>
                                        <Input id="azure-pat" type="password" value={azurePat} onChange={(e) => setAzurePat(e.target.value)} disabled={connectionStatus === 'connecting'} />
                                    </div>
                                     <div className="h-8">
                                        {connectionStatus !== 'idle' && renderStatus()}
                                    </div>
                                    <Button onClick={handleConnect} disabled={connectionStatus === 'connecting' || !azurePat}>
                                        {connectionStatus === 'connecting' ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                                        Connect to Azure
                                    </Button>
                                    {connectionStatus === 'connected' && (
                                        <>
                                            <div>
                                                <Label htmlFor="azure-org">Organization URL</Label>
                                                <Input id="azure-org" placeholder="https://dev.azure.com/my-org" />
                                            </div>
                                            <div>
                                                <Label htmlFor="azure-project">Project</Label>
                                                <Input id="azure-project" placeholder="MyProject" />
                                            </div>
                                            <div>
                                                <Label htmlFor="azure-repo">Repository</Label>
                                                <Input id="azure-repo" placeholder="MyRepo" />
                                            </div>
                                            <div>
                                                <Label htmlFor="azure-branch">Branch</Label>
                                                <Input id="azure-branch" placeholder="main" />
                                            </div>
                                            <div>
                                                <Label htmlFor="azure-path">File Path</Label>
                                                <Input id="azure-path" placeholder="data/tokens.json" />
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                 </div>
            </TabsContent>
        </Tabs>

        <DialogFooter>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={connectionStatus !== 'connected'}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
