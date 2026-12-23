import { Fragment } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const files = [
  {
    name: "luca.ts",
    code: `import { stack } from "./stack";

export const luca = {
  role: "Front-end developer",
  based: "Netherlands",
  school: "Bit Academy, Purmerend",
  builds: [
    "web apps",
    "desktop tools",
    "audio plugins",
  ],
  stack,
  email: "info@lucamanuel.dev",
};`,
  },
  {
    name: "stack.ts",
    code: `export const stack = {
  daily: [
    "React",
    "Next.js",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
  ],
  backend: ["Node.js", "NestJS", "PostgreSQL"],
  alsoUsed: ["Angular", "Vue"],
};`,
  },
];

// Kleine syntaxkleuring: strings, sleutelwoorden en objectsleutels
function highlight(line: string) {
  return line.split(/("[^"]*"|\b(?:import|from|export|const)\b|\b\w+(?=:))/).map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const color = part.startsWith('"')
      ? "text-[hsl(var(--code-string))]"
      : /^(import|from|export|const)$/.test(part)
        ? "text-[hsl(var(--code-keyword))]"
        : "text-[hsl(var(--code-key))]";
    return <span key={i} className={color}>{part}</span>;
  });
}

export function CodeWindow() {
  return (
    <Card className="min-w-0 overflow-hidden">
      <Tabs defaultValue={files[0].name}>
        <TabsList className="h-11 w-full justify-start rounded-none border-b bg-muted/50 p-0">
          {files.map(({ name }) => (
            <TabsTrigger
              key={name}
              value={name}
              className="h-full rounded-none border-r px-4 font-mono text-[13px] font-normal data-[state=active]:bg-card data-[state=active]:shadow-none focus-visible:ring-inset focus-visible:ring-offset-0"
            >
              {name}
            </TabsTrigger>
          ))}
        </TabsList>
        {files.map(({ name, code }) => (
          <TabsContent key={name} value={name} className="mt-0">
            <pre translate="no" className="min-h-[23rem] overflow-x-auto py-4 font-mono text-[13px] leading-6">
              <code>
                {code.split("\n").map((line, i) => (
                  <span key={i} className="flex pr-4">
                    <span aria-hidden className="w-12 shrink-0 select-none pr-4 text-right text-muted-foreground">
                      {i + 1}
                    </span>
                    <span>{highlight(line)}</span>
                  </span>
                ))}
              </code>
            </pre>
          </TabsContent>
        ))}
      </Tabs>
    </Card>
  );
}
