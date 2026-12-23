import type { Metadata } from "next";
import { ProjectList } from "@/components/site/project-list";
import { GITHUB_URL } from "@/lib/links";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects" };

const GitHubLink = () => (
  <a className="text-foreground underline underline-offset-4" href={GITHUB_URL}>GitHub</a>
);

export default async function Projects() {
  const projects = await getProjects();
  return (
    <main className="shell pt-12 lg:pt-16">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">Projects</h1>
      {projects === null ? (
        <p className="text-muted-foreground">
          The projects couldn’t be loaded. Refresh the page to try again, or look on <GitHubLink />.
        </p>
      ) : projects.length === 0 ? (
        <p className="text-muted-foreground">No projects here yet. My code is on <GitHubLink />.</p>
      ) : (
        <ProjectList projects={projects} />
      )}
    </main>
  );
}
