import { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: string;
    };
  }
}

export type ArtistWithProfile = {
  id: string;
  slug: string;
  displayName: string;
  bio: string;
  headline: string | null;
  tags: string[];
  medium: string[];
  genres: string[];
  city: string | null;
  state: string | null;
  country: string | null;
  hourlyRate: number | null;
  projectMin: number | null;
  isAvailable: boolean;
  portfolioItems: {
    id: string;
    title: string;
    imageUrl: string;
    description: string | null;
  }[];
  reviews: {
    rating: number;
  }[];
  user: {
    image: string | null;
  };
};
