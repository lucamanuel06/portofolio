import { GITHUB_USER } from "@/lib/links";

export type Repo = {
  name: string;
  description: string;
  html_url: string;
  language: string | null;
  pushed_at: string;
};

// Eigen openbare repo's met een omschrijving, laatst bijgewerkt eerst. Leeg als GitHub niet reageert.
export async function getRepos(max = 3): Promise<Repo[]> {
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(4000),
      next: { revalidate: 3600 },
    });
    if (!res.ok) throw new Error(`GitHub gaf ${res.status}`);
    const repos = (await res.json()) as (Repo & { fork: boolean; archived: boolean })[];
    return repos.filter((r) => !r.fork && !r.archived && r.description).slice(0, max);
  } catch (error) {
    console.error("GitHub-repo's ophalen mislukt:", error);
    return [];
  }
}
