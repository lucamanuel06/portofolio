import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import type { Project } from "@/lib/supabase";
import { summarize, techStack } from "@/lib/projects";

export function ProjectList({ projects, level = "h2" }: { projects: Project[]; level?: "h2" | "h3" }) {
  const Heading = level;
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {projects.map((project) => {
        const stack = techStack(project.description);
        return (
          <li key={project.id} className="min-w-0">
            <Card className="relative flex h-full flex-col overflow-hidden transition-colors focus-within:ring-2 focus-within:ring-ring hover:border-muted-foreground/60">
              {project.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={project.image} alt="" loading="lazy" className="aspect-video w-full border-b object-cover" />
              ) : null}
              <CardHeader className="flex-1">
                <CardTitle className="break-words text-lg">
                  <Heading>
                    {/* De link dekt de hele kaart */}
                    <Link href={`/projects/${project.id}`} className="outline-none after:absolute after:inset-0">
                      {project.name}
                    </Link>
                  </Heading>
                </CardTitle>
                <CardDescription className="line-clamp-3 text-sm leading-relaxed">
                  {summarize(project.description)}
                </CardDescription>
              </CardHeader>
              {stack.length ? (
                <CardContent className="flex flex-wrap gap-1.5">
                  {stack.map((name) => (
                    <Badge key={name} variant="secondary" className="font-normal">{name}</Badge>
                  ))}
                </CardContent>
              ) : null}
            </Card>
          </li>
        );
      })}
    </ul>
  );
}
