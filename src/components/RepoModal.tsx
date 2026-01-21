import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

interface RepoModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRepoAdded: (repo: any) => void;
}

export function RepoModal({ open, onOpenChange, onRepoAdded }: RepoModalProps) {
  const [owner, setOwner] = useState("");
  const [repoName, setRepoName] = useState("");
  const [token, setToken] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!owner || !repoName || !token) {
      setError("All fields are required.");
      return;
    }

    try {
      setLoading(true);

      const authToken = localStorage.getItem("token");

      const res = await fetch("http://localhost:4000/api/repo/addRepo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authToken || "",
        },
        body: JSON.stringify({
          owner,
          repoName,
          token,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Failed to connect repository");
        return;
      }

      // 🎉 Repo added successfully
      if (onRepoAdded) onRepoAdded(data.repo);

      // Reset fields
      setOwner("");
      setRepoName("");
      setToken("");

      onOpenChange(false);
    } catch (err) {
      console.error(err);
      setError("Server not reachable");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Connect GitHub Repository</DialogTitle>
          <DialogDescription>
            Enter repository details & GitHub PAT to allow AutoDocs to generate documentation.
          </DialogDescription>
        </DialogHeader>

        {error && (
          <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Repository Owner</Label>
            <Input
              placeholder="e.g., yogithasivakumar"
              value={owner}
              onChange={(e) => setOwner(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Repository Name</Label>
            <Input
              placeholder="e.g., FocusZen"
              value={repoName}
              onChange={(e) => setRepoName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>GitHub Personal Access Token (PAT)</Label>
            <Input
              type="password"
              placeholder="Enter your GitHub PAT"
              value={token}
              onChange={(e) => setToken(e.target.value)}
            />
          </div>

          <Button disabled={loading} className="w-full" variant="hero">
            {loading ? "Connecting..." : "Connect Repository"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
