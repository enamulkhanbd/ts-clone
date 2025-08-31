import { useTokens } from '@/contexts/token-provider';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from './ui/scroll-area';
import { useToast } from '@/hooks/use-toast';

interface JsonExportDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function JsonExportDialog({ open, onOpenChange }: JsonExportDialogProps) {
  const { tokenSets } = useTokens();
  const { toast } = useToast();

  const jsonString = JSON.stringify(tokenSets, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    toast({
        title: "Copied to Clipboard",
        description: "The JSON tokens have been copied.",
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl h-[70vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Export Tokens</DialogTitle>
          <DialogDescription>
            Here are all your token sets in JSON format.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="flex-grow rounded-md border p-4 bg-secondary/20">
            <pre className="text-sm text-foreground">
                <code>{jsonString}</code>
            </pre>
        </ScrollArea>
        <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Close</Button>
            <Button type="button" onClick={handleCopy}>Copy JSON</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
