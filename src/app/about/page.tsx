import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = { title: "About" };

const stack = [
  { title: "Languages and frameworks", items: ["TypeScript", "JavaScript", "React", "Next.js", "Angular", "Vue"] },
  { title: "Interface", items: ["Tailwind CSS", "shadcn/ui", "Framer Motion"] },
  { title: "Back end", items: ["Node.js", "NestJS", "PostgreSQL", "Prisma"] },
];

export default function About() {
  return (
    <main className="shell pt-12 lg:pt-16">
      <h1 className="text-4xl font-semibold tracking-tight">About me</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
        <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-muted-foreground">
          <p className="text-foreground">
            I’m Luca, a front-end developer. I’m studying at Bit Academy in Purmerend and building modern,
            user-friendly web apps along the way.
          </p>
          <p>
            During my studies I’ve worked on projects with classmates and on a project for a company. They taught
            me how much a good result depends on teamwork and clear communication.
          </p>
          <p>
            I have an eye for detail and I like learning. I’m looking for new challenges where I can grow
            technically and build things that people find useful.
          </p>
          <Button asChild size="lg" className="h-11 sm:h-10">
            <Link href="/contact">Contact me</Link>
          </Button>
        </div>
        <Card className="self-start">
          <CardHeader>
            <CardTitle><h2>What I work with</h2></CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {stack.map(({ title, items }) => (
              <div key={title}>
                <h3 className="mb-2 text-sm text-muted-foreground">{title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((item) => (
                    <Badge key={item} variant="secondary" className="font-normal">{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
