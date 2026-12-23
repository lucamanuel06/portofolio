import type { Metadata } from "next";
import { ProjectList } from "@/components/site/project-list";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Projects" };

export default async function Projects() {
  const projects = await getProjects();
  return (
    <main className="shell pt-12 sm:pt-20">
      <h1 className="title mb-14 sm:mb-20">Projects</h1>
      {projects === null ? (
        <p className="text-lg">
          The projects couldn’t be loaded. Refresh the page to try again, or look on{" "}
          <a className="link" href="https://github.com/lucamanuel06">GitHub</a>.
        </p>
      ) : projects.length === 0 ? (
        <p className="text-lg">
          No projects here yet. My code is on{" "}
          <a className="link" href="https://github.com/lucamanuel06">GitHub</a>.
        </p>
      ) : (
        <ProjectList projects={projects} />
      )}
    </main>
  );
}
