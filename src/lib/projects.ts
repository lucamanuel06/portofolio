import { createSupabaseServerClient } from "@/lib/supabase-server";
import type { Project } from "@/lib/supabase";
import { sampleProjects } from "@/lib/sample-projects";

// SAMPLE_PROJECTS=1 toont voorbeeldprojecten zonder database (voor de preview)
const useSamples = () => process.env.SAMPLE_PROJECTS === "1";

// Alle projecten, nieuwste eerst. Geeft null terug als ophalen mislukt.
export async function getProjects(): Promise<Project[] | null> {
  if (useSamples()) return sampleProjects;
  try {
    const { data, error } = await createSupabaseServerClient()
      .from("projects")
      .select("*")
      .order("created_at", { ascending: false });
    if (error) throw new Error(error.message);
    return (data ?? []) as Project[];
  } catch (error) {
    console.error("Projecten ophalen mislukt:", error);
    return null;
  }
}

export async function getProject(id: string): Promise<Project | null> {
  if (useSamples()) return sampleProjects.find((p) => p.id === id) ?? null;
  const { data, error } = await createSupabaseServerClient()
    .from("projects")
    .select("*")
    .eq("id", id)
    .maybeSingle();
  if (error) return null;
  return data as Project | null;
}

const plain = (md: string) =>
  md
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// Eerste gewone alinea van de Markdown-beschrijving
export function summarize(markdown: string) {
  const paragraph = markdown
    .replace(/\r/g, "")
    .replace(/^#{1,6} .*$/gm, "\n")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .find((block) => block && !/^([-*+]\s|\d+\.\s|>|\||```|---)/.test(block));
  return paragraph ? plain(paragraph) : "";
}

// Korte namen uit de lijst onder een kop "Tech stack", voor de badges
export function techStack(markdown: string, max = 6) {
  const section = markdown.replace(/\r/g, "").split(/^#{1,6}\s*tech stack\s*$/im)[1];
  if (!section) return [];
  const names = section
    .split(/^#{1,6} /m)[0]
    .split("\n")
    .filter((line) => /^\s*[-*+]\s/.test(line))
    .map((line) =>
      plain(line.replace(/^\s*[-*+]\s/, ""))
        .replace(/\([^)]*\)/g, "")
        .split(/,| \+ | \/ /)
        .map((name) => name.trim())
        .filter(Boolean)
    )
    // Een punt met een langere zin is uitleg, geen opsomming van technologie
    .filter((parts) => parts.every((name) => name.split(" ").length <= 3 && name.length <= 20))
    .flat();
  return Array.from(new Set(names)).slice(0, max);
}

// De paginatitel toont de naam al; laat een openingskop in de beschrijving dan weg
export function withoutLeadingHeading(markdown: string) {
  return markdown.replace(/^\s*#{1,2} .*(\r?\n|$)/, "");
}

// Alleen een live preview tonen als de site bereikbaar is en zich laat insluiten
export async function canEmbed(url: string) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(2500), next: { revalidate: 300 } });
    const csp = res.headers.get("content-security-policy") ?? "";
    return res.ok && !res.headers.has("x-frame-options") && !csp.includes("frame-ancestors");
  } catch {
    return false;
  }
}
