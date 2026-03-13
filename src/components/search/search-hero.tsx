"use client";

import { Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

const suggestions = [
  "watercolor portrait artist in NYC",
  "digital illustrator for book covers",
  "muralist available for commissions",
  "abstract sculptor in Los Angeles",
  "tattoo artist specializing in Japanese style",
];

export function SearchHero() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <section className="relative overflow-hidden bg-zinc-950 py-24 md:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(120,80,255,0.1),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(255,120,80,0.08),transparent_50%)]" />

      <div className="relative mx-auto max-w-3xl px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
          Find your artist.
        </h1>
        <p className="mt-4 text-lg text-zinc-400">
          Discover and book incredible artists using AI-powered search.
          <br className="hidden sm:block" />
          Just describe what you&apos;re looking for.
        </p>

        <form onSubmit={handleSearch} className="mt-8">
          <div className="relative">
            <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe the artist you're looking for..."
              className="w-full rounded-2xl border border-zinc-700 bg-zinc-900 py-4 pl-12 pr-28 text-white placeholder-zinc-500 outline-none transition-colors focus:border-zinc-500 focus:ring-1 focus:ring-zinc-500 text-lg"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl bg-white px-6 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-100 transition-colors"
            >
              <Search className="h-4 w-4 inline mr-1.5" />
              Search
            </button>
          </div>
        </form>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => {
                setQuery(s);
                router.push(`/search?q=${encodeURIComponent(s)}`);
              }}
              className="rounded-full border border-zinc-700 px-3 py-1.5 text-xs text-zinc-400 hover:border-zinc-500 hover:text-zinc-300 transition-colors"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
