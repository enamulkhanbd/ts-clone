"use client"

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTokens } from '@/contexts/token-provider';
import { suggestTokenName } from '@/ai/flows/suggest-token-name';
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  value: z.string().min(1, "Value is required."),
  type: z.enum(['color', 'spacing', 'typography', 'other', 'sizing', 'borderRadius', 'borderWidth', 'border', 'opacity', 'boxShadow', 'fontFamily', 'fontWeight', 'lineHeight', 'fontSize', 'letterSpacing', 'paragraphSpacing', 'textCase', 'textDecoration', 'composition', 'assets', 'dimension', 'boolean', 'text', 'number']),
  description: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

interface NewTokenDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function NewTokenDialog({ open, onOpenChange }: NewTokenDialogProps) {
  const [isSuggesting, setIsSuggesting] = useState(false);
  const { addToken } = useTokens();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      value: "",
      type: "color",
      description: "",
    },
  });

  const handleSuggestName = async () => {
    setIsSuggesting(true);
    const { value, type } = form.getValues();
    if (!value || !type) {
      toast({
        variant: "destructive",
        title: "Cannot suggest name",
        description: "Please provide a token type and value first.",
      });
      setIsSuggesting(false);
      return;
    }
    
    try {
      const result = await suggestTokenName({
        tokenType: type,
        tokenProperties: `Value is ${value}`,
        styleGuide: "Generate a descriptive, camelCase name (e.g., colorPrimary, spacingSmall)."
      });
      if (result.suggestedName) {
        form.setValue("name", result.suggestedName, { shouldValidate: true });
        toast({
          title: "Name Suggested!",
          description: `AI suggested the name "${result.suggestedName}".`,
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "AI Suggestion Failed",
        description: "Could not get a name suggestion at this time.",
      });
    } finally {
      setIsSuggesting(false);
    }
  };
  
  const onSubmit = (values: FormValues) => {
    addToken(values);
    form.reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Token</DialogTitle>
          <DialogDescription>
            Define a new design token to use across your project.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a token type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="color">Color</SelectItem>
                      <SelectItem value="spacing">Spacing</SelectItem>
                      <SelectItem value="sizing">Sizing</SelectItem>
                      <SelectItem value="typography">Typography</SelectItem>
                      <SelectItem value="fontFamily">Font Family</SelectItem>
                      <SelectItem value="fontWeight">Font Weight</SelectItem>
                      <SelectItem value="lineHeight">Line Height</SelectItem>
                      <SelectItem value="fontSize">Font Size</SelectItem>
                      <SelectItem value="letterSpacing">Letter Spacing</SelectItem>
                      <SelectItem value="paragraphSpacing">Paragraph Spacing</SelectItem>
                      <SelectItem value="textCase">Text Case</SelectItem>
                      <SelectItem value="textDecoration">Text Decoration</SelectItem>
                      <SelectItem value="border">Border</SelectItem>
                      <SelectItem value="borderRadius">Border Radius</SelectItem>
                      <SelectItem value="borderWidth">Border Width</SelectItem>
                      <SelectItem value="opacity">Opacity</SelectItem>
                      <SelectItem value="boxShadow">Box Shadow</SelectItem>
                      <SelectItem value="composition">Composition</SelectItem>
                      <SelectItem value="assets">Assets</SelectItem>
                      <SelectItem value="dimension">Dimension</SelectItem>
                      <SelectItem value="boolean">Boolean</SelectItem>
                      <SelectItem value="text">Text</SelectItem>
                      <SelectItem value="number">Number</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="value"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Value</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., #64B5F6 or 16px" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                   <div className="flex gap-2">
                    <FormControl>
                      <Input placeholder="e.g., colorPrimary" {...field} />
                    </FormControl>
                    <Button type="button" variant="outline" size="icon" onClick={handleSuggestName} disabled={isSuggesting} aria-label="Suggest Name">
                      {isSuggesting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4 text-primary" />}
                    </Button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (Optional)</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the token's purpose" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
              <Button type="submit">Create Token</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
