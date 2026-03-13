import Link from "next/link";
import { MapPin, Star } from "lucide-react";

type ArtistCardProps = {
  slug: string;
  displayName: string;
  headline: string | null;
  tags: string[];
  city: string | null;
  state: string | null;
  hourlyRate: number | null;
  isAvailable: boolean;
  avgRating: number | null;
  reviewCount: number;
  portfolioImages: string[];
  userImage: string | null;
};

export function ArtistCard({
  slug,
  displayName,
  headline,
  tags,
  city,
  state,
  hourlyRate,
  isAvailable,
  avgRating,
  reviewCount,
  portfolioImages,
  userImage,
}: ArtistCardProps) {
  const location = [city, state].filter(Boolean).join(", ");

  return (
    <Link
      href={`/artists/${slug}`}
      className="group block rounded-2xl border border-zinc-200 bg-white overflow-hidden hover:shadow-lg hover:border-zinc-300 transition-all duration-200"
    >
      {/* Portfolio preview grid */}
      <div className="grid grid-cols-2 gap-0.5 aspect-[4/3] bg-zinc-100">
        {portfolioImages.length > 0 ? (
          portfolioImages.slice(0, 4).map((img, i) => (
            <div
              key={i}
              className="bg-zinc-200 bg-cover bg-center"
              style={{ backgroundImage: `url(${img})` }}
            />
          ))
        ) : (
          <div className="col-span-2 flex items-center justify-center text-zinc-400 text-sm">
            No portfolio yet
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            {userImage ? (
              <img src={userImage} alt="" className="h-10 w-10 rounded-full object-cover" />
            ) : (
              <div className="h-10 w-10 rounded-full bg-zinc-200 flex items-center justify-center text-sm font-medium text-zinc-500">
                {displayName[0]}
              </div>
            )}
            <div>
              <h3 className="font-semibold text-zinc-900 group-hover:text-zinc-700">{displayName}</h3>
              {headline && <p className="text-xs text-zinc-500 line-clamp-1">{headline}</p>}
            </div>
          </div>
          {isAvailable && (
            <span className="shrink-0 rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-700">
              Available
            </span>
          )}
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600">
              {tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="text-xs text-zinc-400">+{tags.length - 3}</span>
          )}
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-zinc-500">
          <div className="flex items-center gap-3">
            {location && (
              <span className="flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {location}
              </span>
            )}
            {avgRating && (
              <span className="flex items-center gap-1">
                <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                {avgRating.toFixed(1)} ({reviewCount})
              </span>
            )}
          </div>
          {hourlyRate && (
            <span className="font-medium text-zinc-700">
              ${hourlyRate}/hr
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
