import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Layout } from "@/components/layout/Layout";
import { AuthModal } from "@/components/AuthModal";
import { 
  ArrowRight, 
  Sparkles, 
  Terminal, 
  Code2,
  GitCommit,
  Workflow,
  CheckCircle2,
} from "lucide-react";

export default function LandingPage() {
  const [authModalOpen, setAuthModalOpen] = useState(false);

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,hsl(var(--primary)/0.15),transparent_50%)]" />
        <div className="absolute inset-0 bg-grid-pattern bg-[size:60px_60px] opacity-30" />
        
        <div className="container relative py-24 md:py-32 lg:py-40">
          <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
            <Badge variant="glow" className="mb-6">
              <Sparkles className="w-3 h-3 mr-1" />
              v1.0 — Now with AI-powered summaries
            </Badge>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Documentation that
              <span className="gradient-text block mt-2">writes itself</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-8">
              AutoDocs analyzes your codebase, commit history, and API endpoints to generate 
              comprehensive, always up-to-date technical documentation with full provenance tracking.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center">
              <Button variant="hero" size="xl" onClick={() => setAuthModalOpen(true)}>
                Start Documenting
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button variant="outline" size="xl" onClick={() => setAuthModalOpen(true)}>
                <Terminal className="w-5 h-5 mr-2" />
                View Demo
              </Button>
            </div>

            {/* Code preview */}
            <div className="mt-16 w-full max-w-3xl">
              <div className="code-block p-6 relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-transparent to-accent/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-destructive/60" />
                  <div className="w-3 h-3 rounded-full bg-warning/60" />
                  <div className="w-3 h-3 rounded-full bg-success/60" />
                  <span className="ml-4 text-xs text-muted-foreground">autodocs-cli</span>
                </div>
                <pre className="text-sm md:text-base overflow-x-auto">
                  <code>
                    <span className="text-muted-foreground">$</span>{" "}
                    <span className="text-primary">autodocs</span>{" "}
                    <span className="text-accent">analyze</span>{" "}
                    <span className="text-foreground">./my-api</span>
                    {"\n\n"}
                    <span className="text-success">✓</span> Found 24 endpoints
                    {"\n"}
                    <span className="text-success">✓</span> Parsed 48 source files
                    {"\n"}
                    <span className="text-success">✓</span> Generated OpenAPI spec
                    {"\n"}
                    <span className="text-success">✓</span> Created documentation
                    {"\n\n"}
                    <span className="text-muted-foreground">→</span> Docs available at{" "}
                    <span className="text-primary underline">http://localhost:3000/docs</span>
                  </code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="container">
          <div className="text-center mb-16">
            <Badge variant="secondary" className="mb-4">How it works</Badge>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Three steps to perfect docs
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: <Code2 className="w-8 h-8" />,
                step: "01",
                title: "Connect Repository",
                description: "Link your GitHub, GitLab, or upload a local repository. We'll analyze the entire codebase.",
              },
              {
                icon: <GitCommit className="w-8 h-8" />,
                step: "02", 
                title: "Automatic Analysis",
                description: "Our AST parser extracts endpoints, functions, types, and relationships. Full commit history is tracked.",
              },
              {
                icon: <Workflow className="w-8 h-8" />,
                step: "03",
                title: "Generate & Deploy",
                description: "Beautiful docs with Swagger UI, Mermaid diagrams, and runnable examples. Auto-updates on every commit.",
              },
            ].map((item, index) => (
              <div key={index} className="relative group">
                <div className="absolute -inset-px bg-gradient-to-r from-primary/50 to-accent/50 rounded-2xl opacity-0 group-hover:opacity-100 blur-lg transition-opacity" />
                <Card variant="gradient" className="relative h-full">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        {item.icon}
                      </div>
                      <span className="text-4xl font-bold text-muted-foreground/30">
                        {item.step}
                      </span>
                    </div>
                    <CardTitle className="text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base">
                      {item.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="container">
          <Card variant="glow" className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10" />
            <CardContent className="relative py-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Ready to automate your documentation?
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Join hundreds of teams using AutoDocs to keep their documentation 
                accurate, searchable, and always up-to-date.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Button variant="hero" size="lg" onClick={() => setAuthModalOpen(true)}>
                  Get Started Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button variant="outline" size="lg" onClick={() => setAuthModalOpen(true)}>
                  Schedule Demo
                </Button>
              </div>
              <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  No credit card required
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-success" />
                  Free tier available
                </span>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </Layout>
  );
}
