import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Loader2, Copy } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface DocsPreviewModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  loading: boolean;
  markdown: string;
}

export function DocsPreviewModal({
  open,
  onOpenChange,
  loading,
  markdown,
}: DocsPreviewModalProps) {
  const copyToClipboard = async () => {
    if (!markdown) return;
    await navigator.clipboard.writeText(markdown);
    alert("README copied to clipboard");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader className="flex justify-between items-center">
          <DialogTitle>📘 Generated Documentation Preview</DialogTitle>

          {!loading && markdown && (
            <Button size="sm" variant="outline" onClick={copyToClipboard}>
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          )}
        </DialogHeader>

        <div className="flex-1 border rounded-md overflow-hidden">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full gap-3">
              <Loader2 className="w-6 h-6 animate-spin text-primary" />
              <p className="text-muted-foreground text-sm">
                Generating documentation using AI…
              </p>
            </div>
          ) : (
            <ScrollArea className="h-full p-4">
              {markdown ? (
                <div className="prose prose-invert max-w-none">
                  <ReactMarkdown>{markdown}</ReactMarkdown>
                </div>
              ) : (
                <p className="text-muted-foreground">
                  No documentation generated yet.
                </p>
              )}
            </ScrollArea>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
