import { FileCode2, GitBranch, Zap, Search, Play, FileText } from "lucide-react";

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: <FileCode2 className="w-6 h-6" />,
    title: "AST-Based Parsing",
    description: "Deep code analysis using Tree-sitter to extract endpoints, functions, and type definitions with precision.",
  },
  {
    icon: <GitBranch className="w-6 h-6" />,
    title: "Provenance Tracking",
    description: "Every documentation fragment links back to its source: commit, author, file, and exact line numbers.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Auto-Generated OpenAPI",
    description: "Automatically create OpenAPI/Swagger specifications from your codebase with embedded UI.",
  },
  {
    icon: <Search className="w-6 h-6" />,
    title: "Full-Text Search",
    description: "MongoDB-powered text search across all documentation with optional semantic search capabilities.",
  },
  {
    icon: <Play className="w-6 h-6" />,
    title: "Sandbox Execution",
    description: "Run code examples safely in isolated Docker containers with CPU, memory, and time limits.",
  },
  {
    icon: <FileText className="w-6 h-6" />,
    title: "Mermaid Diagrams",
    description: "Generate architecture diagrams automatically from function call graphs and dependencies.",
  },
];