import Link from "next/link";
import type { Project } from "@/lib/supabase";
import { summarize, techStack } from "@/lib/projects";

export function ProjectList({ projects, level = "h2" }: { projects: Project[]; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <ul className="grid gap-14">
      {projects.map((project) => {
        const stack = techStack(project.description);
        const summary = summarize(project.description);
        return (
          <li key={project.id} className="grid gap-x-10 gap-y-3 md:grid-cols-2">
            <Heading className="min-w-0 text-3xl leading-none sm:text-4xl">
              <Link href={`/projects/${project.id}`} className="inline-block max-w-full py-1 hover:text-action">
                <span className="project-name break-words">{project.name}</span>
              </Link>
            </Heading>
            <div className="min-w-0 max-w-[60ch]">
              {summary ? <p className="line-clamp-4 text-lg leading-relaxed">{summary}</p> : null}
              {stack.length ? <p className="mt-3 text-soft">Built with {stack.join(", ")}</p> : null}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
