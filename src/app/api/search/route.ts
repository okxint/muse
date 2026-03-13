import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { semanticSearch } from "@/lib/ai";

export async function GET(req: NextRequest) {
  const query = req.nextUrl.searchParams.get("q");
  const medium = req.nextUrl.searchParams.get("medium");
  const city = req.nextUrl.searchParams.get("city");
  const maxPrice = req.nextUrl.searchParams.get("maxPrice");

  if (!query) {
    return NextResponse.json({ error: "Query required" }, { status: 400 });
  }

  const artists = await db.artistProfile.findMany({
    where: {
      isAvailable: true,
      ...(city && { city: { contains: city } }),
      ...(maxPrice && { hourlyRate: { lte: parseFloat(maxPrice) } }),
    },
    include: {
      portfolioItems: { take: 4, orderBy: { sortOrder: "asc" } },
      reviews: { select: { rating: true } },
      user: { select: { image: true } },
    },
  });

  const ranked = await semanticSearch(
    query,
    artists.map((a) => ({ id: a.id, searchText: a.searchText, displayName: a.displayName }))
  );

  const rankedMap = new Map(ranked.map((r) => [r.id, r.score]));
  const results = artists
    .filter((a) => rankedMap.has(a.id))
    .sort((a, b) => (rankedMap.get(b.id) ?? 0) - (rankedMap.get(a.id) ?? 0))
    .map((a) => ({
      ...a,
      tags: JSON.parse(a.tags),
      medium: JSON.parse(a.medium),
      genres: JSON.parse(a.genres),
      score: rankedMap.get(a.id),
      avgRating: a.reviews.length
        ? a.reviews.reduce((sum, r) => sum + r.rating, 0) / a.reviews.length
        : null,
    }));

  return NextResponse.json({ results, total: results.length });
}
