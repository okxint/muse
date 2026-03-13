import { SearchHero } from "@/components/search/search-hero";
import { db } from "@/lib/db";
import { ArtistCard } from "@/components/artist/artist-card";
import { Palette, Search, Calendar } from "lucide-react";
import Link from "next/link";

export default async function Home() {
  const artists = await db.artistProfile.findMany({
    where: { isAvailable: true },
    include: {
      portfolioItems: { take: 4, orderBy: { sortOrder: "asc" } },
      reviews: { select: { rating: true } },
      user: { select: { image: true } },
    },
    take: 8,
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <SearchHero />

      {/* How it works */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <h2 className="text-center text-2xl font-bold">How Muse Works</h2>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {[
            {
              icon: Search,
              title: "Describe what you need",
              desc: "Use natural language to search. \"Oil portrait artist in Chicago\" or \"someone who does large-scale murals\" — we'll find them.",
            },
            {
              icon: Palette,
              title: "Explore portfolios",
              desc: "Browse artist profiles, see their work, read reviews from past clients. Find the perfect match for your vision.",
            },
            {
              icon: Calendar,
              title: "Book directly",
              desc: "Check availability, send a booking request, and start collaborating. No middleman, no agency fees.",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
                <Icon className="h-6 w-6 text-zinc-700" />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-zinc-500">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured artists */}
      {artists.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-20">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Featured Artists</h2>
            <Link href="/artists" className="text-sm text-zinc-500 hover:text-zinc-900 transition-colors">
              View all
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {artists.map((artist) => (
              <ArtistCard
                key={artist.id}
                slug={artist.slug}
                displayName={artist.displayName}
                headline={artist.headline}
                tags={JSON.parse(artist.tags)}
                city={artist.city}
                state={artist.state}
                hourlyRate={artist.hourlyRate}
                isAvailable={artist.isAvailable}
                avgRating={
                  artist.reviews.length
                    ? artist.reviews.reduce((s, r) => s + r.rating, 0) / artist.reviews.length
                    : null
                }
                reviewCount={artist.reviews.length}
                portfolioImages={artist.portfolioItems.map((p) => p.imageUrl)}
                userImage={artist.user.image}
              />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-zinc-200 bg-zinc-50 py-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <h2 className="text-2xl font-bold">Are you an artist?</h2>
          <p className="mt-3 text-zinc-500">
            Create your profile, showcase your portfolio, and get discovered by clients looking for exactly your style.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-block rounded-full bg-zinc-900 px-8 py-3 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors"
          >
            Create Your Profile
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 py-8">
        <div className="mx-auto max-w-7xl px-4 flex items-center justify-between text-xs text-zinc-400">
          <span>muse © 2026</span>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-zinc-600">About</Link>
            <Link href="/artists" className="hover:text-zinc-600">Artists</Link>
          </div>
        </div>
      </footer>
    </>
  );
}
