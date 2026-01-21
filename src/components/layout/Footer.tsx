import { Link } from "react-router-dom";
import { FileCode2 } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container py-12">
        <div className="flex flex-col items-center text-center">
          <Link to="/" className="flex items-center gap-2 mb-4">
            <FileCode2 className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">
              Auto<span className="text-primary">Docs</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground mb-4 max-w-md">
            Intelligent documentation generator that keeps your docs in sync with your code.
          </p>
        </div>

        <div className="mt-8 pt-8 border-t border-border">
          <p className="text-sm text-muted-foreground text-center">
            © {new Date().getFullYear()} AutoDocs. Built for developers, by developers.
          </p>
        </div>
      </div>
    </footer>
  );
}