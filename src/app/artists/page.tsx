import { db } from "@/lib/db";
import { ArtistCard } from "@/components/artist/artist-card";

export default async function ArtistsPage() {
  const artists = await db.artistProfile.findMany({
    where: { isAvailable: true },
    include: {
      portfolioItems: { take: 4, orderBy: { sortOrder: "asc" } },
      reviews: { select: { rating: true } },
      user: { select: { image: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12">
      <h1 className="text-3xl font-bold">Browse Artists</h1>
      <p className="mt-2 text-zinc-500">
        Discover talented artists across every medium and style.
      </p>

      {artists.length > 0 ? (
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
      ) : (
        <div className="mt-20 text-center text-zinc-400">
          <p className="text-lg">No artists yet. Be the first to join!</p>
        </div>
      )}
    </div>
  );
}
