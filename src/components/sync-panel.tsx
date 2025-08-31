"use client"

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Github, GitBranch, UploadCloud } from "lucide-react";

export function SyncPanel() {
    const { toast } = useToast();

    const handleSync = (platform: string) => {
        toast({
            title: `Syncing with ${platform}...`,
            description: "This is a placeholder for the actual sync functionality."
        })
    }
  return (
    <Card className="border-0 mt-auto">
      <CardHeader>
        <CardTitle>Sync & Export</CardTitle>
        <CardDescription>
            Sync tokens with your repositories.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button className="w-full" variant="secondary" onClick={() => handleSync('GitHub')}>
            <Github className="mr-2 h-4 w-4"/>
            Sync to GitHub
        </Button>
        <Button className="w-full" variant="secondary" onClick={() => handleSync('Azure DevOps')}>
            <GitBranch className="mr-2 h-4 w-4"/>
            Sync to Azure DevOps
        </Button>
         <Button className="w-full" onClick={() => handleSync('JSON')}>
            <UploadCloud className="mr-2 h-4 w-4"/>
            Export as JSON
        </Button>
      </CardContent>
    </Card>
  );
}
