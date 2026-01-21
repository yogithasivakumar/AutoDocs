import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link, useSearchParams } from "react-router-dom";

import { RepoModal } from "@/components/RepoModal";
import { DocsPreviewModal } from "@/components/DocsPreviewModal";

import {
  FileCode2,
  FolderGit2,
  Settings,
  LogOut,
  PlusCircle,
  History,
  BookOpen,
  Github,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState<{ name?: string; email?: string }>({});
  const [repos, setRepos] = useState<any[]>([]);
  const [repoModalOpen, setRepoModalOpen] = useState(false);
  const [githubConnected, setGithubConnected] = useState(false);

  // 🔹 Docs preview state
  const [docsModalOpen, setDocsModalOpen] = useState(false);
  const [docsLoading, setDocsLoading] = useState(false);
  const [generatedReadme, setGeneratedReadme] = useState("");

  const [params] = useSearchParams();

  // Detect OAuth redirect
  useEffect(() => {
    const ghToken = params.get("github_token");
    const ghUser = params.get("username");

    if (ghToken) {
      localStorage.setItem("github_token", ghToken);
      localStorage.setItem("github_username", ghUser || "");
      setGithubConnected(true);
      window.history.replaceState({}, "", "/dashboard");
    }
  }, []);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));

    const token = localStorage.getItem("github_token");
    if (token) setGithubConnected(true);

    const savedRepos = localStorage.getItem("repos");
    if (savedRepos) setRepos(JSON.parse(savedRepos));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = "/";
  };

  const handleRepoAdded = (repo: any) => {
    const updated = [...repos, repo];
    setRepos(updated);
    localStorage.setItem("repos", JSON.stringify(updated));
  };

  const connectGithub = () => {
    window.location.href = "http://localhost:4000/api/github/login";
  };

  // 🔥 Generate Docs handler
  const generateDocs = async (repoId: string) => {
    try {
      setDocsLoading(true);
      setDocsModalOpen(true);
      setGeneratedReadme("");

      const res = await fetch("http://localhost:4000/api/docs/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: localStorage.getItem("token") || "",
        },
        body: JSON.stringify({ repoId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);

      setGeneratedReadme(data.readme);
    } catch (err: any) {
      setGeneratedReadme("❌ Failed to generate documentation.");
    } finally {
      setDocsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      {/* SIDEBAR */}
      <aside className="w-64 border-r border-border p-6 hidden md:flex flex-col gap-6">
        <div className="text-2xl font-bold flex items-center gap-2">
          <FileCode2 className="text-primary" />
          AutoDocs
        </div>

        <nav className="flex flex-col gap-2">
          <Link to="/dashboard" className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary">
            <BookOpen className="w-5 h-5" />
            Dashboard
          </Link>

          <button
            onClick={() => setRepoModalOpen(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary"
          >
            <FolderGit2 className="w-5 h-5" />
            Repositories
          </button>

          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary">
            <History className="w-5 h-5" />
            Activity Logs
          </button>

          <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-secondary">
            <Settings className="w-5 h-5" />
            Settings
          </button>
        </nav>

        <div className="mt-auto">
          <button
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-destructive/20 text-destructive"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome back,
              <span className="text-primary"> {user.name || user.email} </span> 👋
            </h1>
            <p className="text-muted-foreground mt-2">
              Manage your repositories and documentation here.
            </p>
          </div>

          <div className="flex gap-3">
            {!githubConnected ? (
              <Button onClick={connectGithub} className="flex gap-2">
                <Github className="w-5 h-5" />
                Connect GitHub
              </Button>
            ) : (
              <Badge variant="success" className="px-4 py-2 flex gap-2">
                <Github className="w-4 h-4" /> Connected
              </Badge>
            )}

            <Button variant="hero" onClick={() => setRepoModalOpen(true)}>
              <PlusCircle className="w-4 h-4 mr-2" />
              Add New Project
            </Button>
          </div>
        </div>

        {/* REPO LIST */}
        <section>
          <h2 className="text-2xl font-semibold mb-4">Your Repositories</h2>

          {repos.length === 0 ? (
            <p className="text-muted-foreground">No repositories connected yet.</p>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {repos.map((repo, index) => (
                <Card key={index} className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FolderGit2 className="w-5 h-5 text-primary" />
                    <p className="font-semibold">
                      {repo.owner}/{repo.repoName}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    className="mt-3 w-full flex gap-2"
                    onClick={() => generateDocs(repo._id)}
                  >
                    <FileText className="w-4 h-4" />
                    Generate Docs
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>

      <RepoModal
        open={repoModalOpen}
        onOpenChange={setRepoModalOpen}
        onRepoAdded={handleRepoAdded}
      />

      <DocsPreviewModal
        open={docsModalOpen}
        onOpenChange={setDocsModalOpen}
        loading={docsLoading}
        markdown={generatedReadme}
      />
    </div>
  );
}
