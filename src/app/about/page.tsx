import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About" };

const sections = [
  {
    title: "What I work with",
    text: "React, Next.js and TypeScript for most projects, with Tailwind CSS, shadcn/ui and Framer Motion for the interface. I’ve also worked with Angular and Vue, and I use Node.js when a project needs a back end.",
  },
  {
    title: "What I’ve done",
    text: "During my studies I’ve worked on projects with classmates and on a project for a company. They taught me how much a good result depends on teamwork and clear communication.",
  },
  {
    title: "Where I’m going",
    text: "I have an eye for detail and I like learning. I’m looking for new challenges where I can grow technically and build things that people find useful.",
  },
];

export default function About() {
  return (
    <main className="shell pt-12 sm:pt-20">
      <h1 className="title">About me</h1>
      <p className="mt-8 max-w-[44ch] text-xl leading-relaxed sm:text-2xl">
        I’m Luca, a front-end developer. I’m studying at Bit Academy in Purmerend and building modern,
        user-friendly web apps along the way.
      </p>
      <div className="mt-16 grid gap-12 sm:mt-24">
        {sections.map(({ title, text }) => (
          <section key={title} className="grid gap-x-10 gap-y-3 md:grid-cols-2">
            <h2 className="heading">{title}</h2>
            <p className="max-w-[60ch] text-lg leading-relaxed">{text}</p>
          </section>
        ))}
      </div>
      <Link href="/contact" className="btn btn-solid mt-16">Contact me</Link>
    </main>
  );
}
