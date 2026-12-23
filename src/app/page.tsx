import { Suspense } from "react";
import Link from "next/link";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { CodeWindow } from "@/components/site/code-window";
import { ProjectList } from "@/components/site/project-list";
import { RepoList } from "@/components/site/repo-list";
import { getRepos } from "@/lib/github";
import { GITHUB_URL } from "@/lib/links";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

async function LatestProjects() {
  const projects = await getProjects();
  if (!projects?.length) {
    return <p className="text-muted-foreground">No projects to show right now. My code is on GitHub.</p>;
  }
  return <ProjectList projects={projects.slice(0, 4)} level="h3" />;
}

async function OpenSource() {
  const repos = await getRepos();
  // Reageert GitHub niet, dan laten we het hele blok weg
  if (!repos.length) return null;
  return (
    <section className="shell mt-20" aria-labelledby="open-source">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 id="open-source" className="text-2xl font-semibold tracking-tight">Open source</h2>
        <Button asChild variant="ghost" className="-mr-4">
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">All repositories</a>
        </Button>
      </div>
      <RepoList repos={repos} />
    </section>
  );
}

export default function Home() {
  return (
    <main>
      <section className="shell grid items-center gap-10 pt-12 lg:grid-cols-2 lg:gap-14 lg:pt-20">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight sm:text-6xl">Luca Manuel</h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
            Front-end developer from the Netherlands. I build web apps with React, Next.js and TypeScript, and
            open-source tools when I need something that doesn’t exist yet.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="h-11 sm:h-10">
              <Link href="/projects">See projects</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 sm:h-10">
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden /> GitHub
              </a>
            </Button>
          </div>
        </div>
        <CodeWindow />
      </section>

      <section className="shell mt-20 lg:mt-28" aria-labelledby="projects">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 id="projects" className="text-2xl font-semibold tracking-tight">Projects</h2>
          <Button asChild variant="ghost" className="-mr-4">
            <Link href="/projects">All projects</Link>
          </Button>
        </div>
        <Suspense
          fallback={
            <div className="grid gap-4 md:grid-cols-2">
              <Skeleton className="h-52" />
              <Skeleton className="h-52" />
            </div>
          }
        >
          <LatestProjects />
        </Suspense>
      </section>

      <Suspense fallback={null}>
        <OpenSource />
      </Suspense>
    </main>
  );
}
