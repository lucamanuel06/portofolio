import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ExternalLink, Github } from "lucide-react";
import { Markdown } from "@/components/markdown";
import { SitePreview } from "@/components/site/site-preview";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { canEmbed, getProject, summarize, techStack, withoutLeadingHeading } from "@/lib/projects";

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

  const stack = techStack(project.description, 10);
  const showSite = !project.image && project.website ? await canEmbed(project.website) : false;

  return (
    <main className="shell pt-8 lg:pt-12">
      <Button asChild variant="ghost" className="-ml-4 text-muted-foreground">
        <Link href="/projects"><ChevronLeft aria-hidden /> All projects</Link>
      </Button>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
        <h1 className="min-w-0 break-words text-4xl font-semibold tracking-tight">{project.name}</h1>
        {project.website || project.github ? (
          <div className="flex flex-wrap gap-3">
            {project.website ? (
              <Button asChild>
                <a href={project.website} target="_blank" rel="noopener noreferrer">
                  <ExternalLink aria-hidden /> Visit website
                </a>
              </Button>
            ) : null}
            {project.github ? (
              <Button asChild variant="outline">
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden /> View on GitHub
                </a>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
      {stack.length ? (
        <div className="mt-5 flex flex-wrap gap-1.5">
          {stack.map((name) => (
            <Badge key={name} variant="secondary" className="font-normal">{name}</Badge>
          ))}
        </div>
      ) : null}

      {project.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={project.image} alt={`Screenshot of ${project.name}`} className="mt-10 h-auto w-full rounded-lg border" />
      ) : showSite && project.website ? (
        <div className="mt-10">
          <SitePreview name={project.name} url={project.website} />
        </div>
      ) : null}

      <Separator className="mt-10" />
      <Markdown className="mt-10 max-w-[70ch] break-words leading-relaxed">
        {withoutLeadingHeading(project.description)}
      </Markdown>
    </main>
  );
}
