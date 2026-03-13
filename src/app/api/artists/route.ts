import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET(req: NextRequest) {
  const medium = req.nextUrl.searchParams.get("medium");
  const city = req.nextUrl.searchParams.get("city");
  const page = parseInt(req.nextUrl.searchParams.get("page") ?? "1");
  const limit = 20;

  const artists = await db.artistProfile.findMany({
    where: {
      isAvailable: true,
      ...(city && { city: { contains: city } }),
      ...(medium && { medium: { contains: medium } }),
    },
    include: {
      portfolioItems: { take: 4, orderBy: { sortOrder: "asc" } },
      reviews: { select: { rating: true } },
      user: { select: { image: true } },
    },
    skip: (page - 1) * limit,
    take: limit,
    orderBy: { createdAt: "desc" },
  });

  const results = artists.map((a) => ({
    ...a,
    tags: JSON.parse(a.tags),
    medium: JSON.parse(a.medium),
    genres: JSON.parse(a.genres),
    avgRating: a.reviews.length
      ? a.reviews.reduce((sum, r) => sum + r.rating, 0) / a.reviews.length
      : null,
  }));

  return NextResponse.json({ results });
}
