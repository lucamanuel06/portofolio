import { FolderGit2 } from "lucide-react";
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Repo } from "@/lib/github";

const date = new Intl.DateTimeFormat("en-GB", { month: "short", year: "numeric", timeZone: "Europe/Amsterdam" });

export function RepoList({ repos }: { repos: Repo[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {repos.map((repo) => (
        <li key={repo.name} className="min-w-0">
          <Card className="relative flex h-full flex-col transition-colors focus-within:ring-2 focus-within:ring-ring hover:border-muted-foreground/60">
            <CardHeader className="flex-1">
              <CardTitle className="flex items-center gap-2 font-mono text-sm">
                <FolderGit2 aria-hidden className="size-4 shrink-0 text-muted-foreground" />
                <h3 className="min-w-0 truncate">
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="outline-none after:absolute after:inset-0"
                  >
                    {repo.name}
                  </a>
                </h3>
              </CardTitle>
              <CardDescription className="leading-relaxed">{repo.description}</CardDescription>
            </CardHeader>
            <CardFooter className="justify-between text-xs text-muted-foreground">
              <span>{repo.language}</span>
              <span>Updated {date.format(new Date(repo.pushed_at))}</span>
            </CardFooter>
          </Card>
        </li>
      ))}
    </ul>
  );
}
