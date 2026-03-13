import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import { MapPin, Star, Clock, DollarSign } from "lucide-react";
import Link from "next/link";

export default async function ArtistProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const artist = await db.artistProfile.findUnique({
    where: { slug },
    include: {
      user: { select: { image: true, name: true } },
      portfolioItems: { orderBy: { sortOrder: "asc" } },
      reviews: {
        include: { author: { select: { name: true, image: true } } },
        orderBy: { createdAt: "desc" },
      },
    },
  });

  if (!artist) notFound();

  const tags = JSON.parse(artist.tags) as string[];
  const medium = JSON.parse(artist.medium) as string[];
  const avgRating = artist.reviews.length
    ? artist.reviews.reduce((s, r) => s + r.rating, 0) / artist.reviews.length
    : null;
  const location = [artist.city, artist.state, artist.country].filter(Boolean).join(", ");

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row gap-6 items-start">
        {artist.user.image ? (
          <img src={artist.user.image} alt="" className="h-24 w-24 rounded-2xl object-cover" />
        ) : (
          <div className="h-24 w-24 rounded-2xl bg-zinc-200 flex items-center justify-center text-2xl font-bold text-zinc-400">
            {artist.displayName[0]}
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-3xl font-bold">{artist.displayName}</h1>
            {artist.isAvailable && (
              <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                Available
              </span>
            )}
          </div>
          {artist.headline && <p className="mt-1 text-lg text-zinc-500">{artist.headline}</p>}

          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-zinc-500">
            {location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" /> {location}
              </span>
            )}
            {avgRating && (
              <span className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                {avgRating.toFixed(1)} ({artist.reviews.length} reviews)
              </span>
            )}
            {artist.hourlyRate && (
              <span className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                ${artist.hourlyRate}/hr
              </span>
            )}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {[...tags, ...medium].map((t) => (
              <span key={t} className="rounded-full bg-zinc-100 px-3 py-1 text-xs text-zinc-600">
                {t}
              </span>
            ))}
          </div>
        </div>

        <Link
          href={`/artists/${slug}/book`}
          className="shrink-0 rounded-xl bg-zinc-900 px-8 py-3 text-sm font-semibold text-white hover:bg-zinc-700 transition-colors"
        >
          Book This Artist
        </Link>
      </div>

      {/* Bio */}
      <section className="mt-12">
        <h2 className="text-lg font-semibold">About</h2>
        <p className="mt-3 text-zinc-600 leading-relaxed whitespace-pre-line">{artist.bio}</p>
      </section>

      {/* Portfolio */}
      {artist.portfolioItems.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">Portfolio</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {artist.portfolioItems.map((item) => (
              <div key={item.id} className="group relative overflow-hidden rounded-xl border border-zinc-200">
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="aspect-square w-full object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <p className="text-sm font-medium text-white">{item.title}</p>
                  {item.description && (
                    <p className="mt-0.5 text-xs text-white/70 line-clamp-2">{item.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      {artist.reviews.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-semibold">Reviews</h2>
          <div className="mt-4 space-y-4">
            {artist.reviews.map((review) => (
              <div key={review.id} className="rounded-xl border border-zinc-200 p-4">
                <div className="flex items-center gap-3">
                  {review.author.image ? (
                    <img src={review.author.image} alt="" className="h-8 w-8 rounded-full" />
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-zinc-200" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{review.author.name}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < review.rating
                              ? "fill-amber-400 text-amber-400"
                              : "text-zinc-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                {review.title && <p className="mt-2 text-sm font-medium">{review.title}</p>}
                <p className="mt-1 text-sm text-zinc-600">{review.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
