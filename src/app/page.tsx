import { Suspense } from "react";
import Link from "next/link";
import { ProjectList } from "@/components/site/project-list";
import { ResizableFrame } from "@/components/site/resizable-frame";
import { StretchName } from "@/components/site/stretch-name";
import { getProjects } from "@/lib/projects";

export const dynamic = "force-dynamic";

const Label = ({ children }: { children: string }) => (
  <span aria-hidden className="layer-label">
    {children}
  </span>
);

async function LatestProjects() {
  const projects = await getProjects();
  if (!projects?.length) {
    return (
      <p className="text-lg">
        No projects to show right now. My code is on{" "}
        <a className="link" href="https://github.com/lucamanuel06">
          GitHub
        </a>
        .
      </p>
    );
  }
  return <ProjectList projects={projects.slice(0, 3)} level="h3" />;
}

export default function Home() {
  return (
    <main>
      <div className="shell pt-2">
        <ResizableFrame hint="Drag the edge">
          <div className="boxes">
            <div className="layer layer-margin">
              <Label>margin</Label>
              <div className="layer layer-border">
                <Label>border</Label>
                <div className="layer layer-padding">
                  <Label>padding</Label>
                  <div className="layer-content">
                    <div className="hero-inner">
                      <StretchName first="Luca" last="Manuel" />
                      <div className="hero-foot grid gap-6">
                        <p className="max-w-[46ch] text-lg leading-snug sm:text-xl">
                          I’m a front-end developer from the Netherlands. I
                          build interfaces in React and Next.js that hold
                          together at any width.
                        </p>
                        <div className="hero-actions">
                          <Link href="/projects" className="btn btn-solid">
                            See projects
                          </Link>
                          <Link href="/contact" className="btn">
                            Contact me
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ResizableFrame>
      </div>

      <section className="shell mt-20 sm:mt-28" aria-labelledby="projects">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2 id="projects" className="heading">
            Latest projects
          </h2>
          <Link href="/projects" className="link py-2">
            All projects
          </Link>
        </div>
        <Suspense
          fallback={<p className="min-h-80 text-soft">Loading projects…</p>}
        >
          <LatestProjects />
        </Suspense>
      </section>

      <section
        className="shell mt-20 grid gap-x-10 gap-y-4 sm:mt-28 md:grid-cols-2"
        aria-labelledby="about"
      >
        <h2 id="about" className="heading">
          About me
        </h2>
        <div className="max-w-[60ch] text-lg leading-relaxed">
          <p>
            I study at Bit Academy in Purmerend, where I’ve built projects with
            classmates and for a company. Most of my work is front-end, with
            Node.js behind it when a project needs it.
          </p>
          <Link href="/about" className="link mt-3 inline-block py-2">
            More about me
          </Link>
        </div>
      </section>
    </main>
  );
}
