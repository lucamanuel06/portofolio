import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Markdown } from "@/components/markdown";
import { ResizableFrame } from "@/components/site/resizable-frame";
import { canEmbed, getProject, summarize, withoutLeadingHeading } from "@/lib/projects";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

// Eén keer ophalen voor zowel de metadata als de pagina
const loadProject = cache(getProject);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = await loadProject((await params).id);
  if (!project) return { title: "Page not found" };
  return { title: project.name, description: summarize(project.description).slice(0, 160) };
}

export default async function ProjectDetailsPage({ params }: Props) {
  const project = await loadProject((await params).id);
  if (!project) notFound();

  const showSite = !project.image && project.website ? await canEmbed(project.website) : false;

  return (
    <main className="shell pt-12 sm:pt-20">
      <h1 className="title">{project.name}</h1>

      {project.website || project.github ? (
        <div className="mt-8 flex flex-wrap gap-3">
          {project.website ? (
            <a href={project.website} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Visit website
            </a>
          ) : null}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn">
              View on GitHub
            </a>
          ) : null}
        </div>
      ) : null}

      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={`Screenshot of ${project.name}`} className="mt-12 h-auto w-full" />
      ) : showSite ? (
        <div className="mt-12">
          <ResizableFrame hint="Drag the edge to see the site at other widths">
            <iframe
              title={`${project.name} website`}
              src={project.website}
              className="block h-[70vh] w-full border-2 border-line bg-white"
              loading="lazy"
              referrerPolicy="no-referrer"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            />
          </ResizableFrame>
        </div>
      ) : null}

      <Markdown className="mt-12 max-w-[68ch] break-words text-lg leading-relaxed">
        {withoutLeadingHeading(project.description)}
      </Markdown>

      <Link href="/projects" className="link mt-10 inline-block py-2">All projects</Link>
    </main>
  );
}
