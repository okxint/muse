"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState, Suspense } from "react";
import { ArtistCard } from "@/components/artist/artist-card";
import { Search, Loader2 } from "lucide-react";

type SearchResult = {
  id: string;
  slug: string;
  displayName: string;
  headline: string | null;
  tags: string[];
  medium: string[];
  city: string | null;
  state: string | null;
  hourlyRate: number | null;
  isAvailable: boolean;
  avgRating: number | null;
  reviews: { rating: number }[];
  portfolioItems: { id: string; imageUrl: string }[];
  user: { image: string | null };
  score: number;
};

function SearchResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") ?? "";
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;
    setLoading(true);
    fetch(`/api/search?q=${encodeURIComponent(query)}`)
      .then((r) => r.json())
      .then((data) => {
        setResults(data.results ?? []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [query]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <div className="flex items-center gap-3">
        <Search className="h-5 w-5 text-zinc-400" />
        <h1 className="text-2xl font-bold">
          {query ? `Results for "${query}"` : "Search Artists"}
        </h1>
      </div>

      {loading ? (
        <div className="mt-20 flex flex-col items-center gap-3 text-zinc-400">
          <Loader2 className="h-8 w-8 animate-spin" />
          <p className="text-sm">Finding the best artists for you...</p>
        </div>
      ) : results.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((artist) => (
            <ArtistCard
              key={artist.id}
              slug={artist.slug}
              displayName={artist.displayName}
              headline={artist.headline}
              tags={artist.tags}
              city={artist.city}
              state={artist.state}
              hourlyRate={artist.hourlyRate}
              isAvailable={artist.isAvailable}
              avgRating={artist.avgRating}
              reviewCount={artist.reviews.length}
              portfolioImages={artist.portfolioItems.map((p) => p.imageUrl)}
              userImage={artist.user.image}
            />
          ))}
        </div>
      ) : query ? (
        <div className="mt-20 text-center text-zinc-400">
          <p className="text-lg">No artists found for that search.</p>
          <p className="mt-2 text-sm">Try different keywords or browse all artists.</p>
        </div>
      ) : null}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-zinc-400">Loading...</div>}>
      <SearchResults />
    </Suspense>
  );
}
