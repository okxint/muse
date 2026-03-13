import Anthropic from "@anthropic-ai/sdk";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY ?? "",
});

// Generate embedding using Claude for semantic search
// For MVP, we use Claude to generate a semantic description
// and compare using simple text similarity
// For production, swap to OpenAI text-embedding-3-small or pgvector

export function generateSearchText(profile: {
  displayName: string;
  bio: string;
  headline?: string | null;
  tags: string[];
  medium: string[];
  genres: string[];
  city?: string | null;
  state?: string | null;
  country?: string | null;
  portfolioDescriptions?: string[];
}): string {
  const parts = [
    profile.displayName,
    profile.headline,
    profile.bio,
    `Skills and styles: ${profile.tags.join(", ")}`,
    `Medium: ${profile.medium.join(", ")}`,
    `Genres: ${profile.genres.join(", ")}`,
    profile.city && `Located in ${[profile.city, profile.state, profile.country].filter(Boolean).join(", ")}`,
    ...(profile.portfolioDescriptions ?? []),
  ];
  return parts.filter(Boolean).join(". ");
}

export async function semanticSearch(
  query: string,
  artists: Array<{ id: string; searchText: string | null; displayName: string }>
): Promise<Array<{ id: string; score: number }>> {
  if (artists.length === 0) return [];

  const artistSummaries = artists
    .map((a, i) => `[${i}] ${a.displayName}: ${a.searchText ?? "No description"}`)
    .join("\n");

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5-20251001",
    max_tokens: 1024,
    messages: [
      {
        role: "user",
        content: `You are an artist matching engine. Given a search query and a list of artists, return the indices of the most relevant artists ranked by relevance. Return ONLY a JSON array of objects with "index" (number) and "score" (0-100). No explanation.

Search query: "${query}"

Artists:
${artistSummaries}`,
      },
    ],
  });

  try {
    const text = response.content[0].type === "text" ? response.content[0].text : "";
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];

    const results = JSON.parse(jsonMatch[0]) as Array<{ index: number; score: number }>;
    return results
      .filter((r) => r.score > 20)
      .sort((a, b) => b.score - a.score)
      .map((r) => ({
        id: artists[r.index].id,
        score: r.score,
      }));
  } catch {
    return artists.map((a) => ({ id: a.id, score: 50 }));
  }
}
