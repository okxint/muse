import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({ url: "file:./dev.db" });
const prisma = new PrismaClient({ adapter });

const artists = [
  {
    name: "Maya Chen",
    email: "maya@example.com",
    slug: "maya-chen",
    displayName: "Maya Chen",
    headline: "Muralist & Mixed Media Artist",
    bio: "I paint large-scale murals and create mixed media installations. My work explores the intersection of urban environments and natural forms. Based in Brooklyn, available for commissions worldwide.",
    tags: ["murals", "mixed media", "installations", "large-scale"],
    medium: ["acrylic", "spray paint", "found objects"],
    genres: ["contemporary", "street art", "abstract"],
    city: "Brooklyn",
    state: "NY",
    country: "USA",
    hourlyRate: 150,
    projectMin: 2000,
  },
  {
    name: "James Okafor",
    email: "james@example.com",
    slug: "james-okafor",
    displayName: "James Okafor",
    headline: "Portrait Artist & Illustrator",
    bio: "Specializing in hyperrealistic oil portraits and editorial illustration. I've worked with publications like The New Yorker, Vanity Fair, and Time. Every portrait tells a story — let me tell yours.",
    tags: ["portraits", "illustration", "editorial", "hyperrealism"],
    medium: ["oil", "charcoal", "digital"],
    genres: ["realism", "hyperrealism", "editorial"],
    city: "Chicago",
    state: "IL",
    country: "USA",
    hourlyRate: 200,
    projectMin: 1500,
  },
  {
    name: "Sakura Tanaka",
    email: "sakura@example.com",
    slug: "sakura-tanaka",
    displayName: "Sakura Tanaka",
    headline: "Watercolor & Botanical Artist",
    bio: "Japanese-born, LA-based watercolor artist specializing in botanical illustrations and nature-inspired abstract work. My pieces have been exhibited at galleries across the US and Japan.",
    tags: ["watercolor", "botanical", "nature", "abstract"],
    medium: ["watercolor", "ink", "gouache"],
    genres: ["botanical", "abstract", "Japanese-inspired"],
    city: "Los Angeles",
    state: "CA",
    country: "USA",
    hourlyRate: 125,
    projectMin: 800,
  },
  {
    name: "Diego Reyes",
    email: "diego@example.com",
    slug: "diego-reyes",
    displayName: "Diego Reyes",
    headline: "Digital Artist & Concept Designer",
    bio: "Concept artist with 8 years in game and film. Previously at Riot Games and Naughty Dog. Now freelancing and taking on select commissions for characters, environments, and key art.",
    tags: ["concept art", "characters", "environments", "game art"],
    medium: ["digital", "3D", "Photoshop", "Blender"],
    genres: ["fantasy", "sci-fi", "concept art"],
    city: "Austin",
    state: "TX",
    country: "USA",
    hourlyRate: 175,
    projectMin: 1000,
  },
  {
    name: "Amara Williams",
    email: "amara@example.com",
    slug: "amara-williams",
    displayName: "Amara Williams",
    headline: "Sculptor & Ceramic Artist",
    bio: "I create sculptural ceramics that challenge conventional forms. My work draws from West African textile patterns and modernist architecture. Currently artist-in-residence at Watershed Center for Ceramic Arts.",
    tags: ["sculpture", "ceramics", "pottery", "installations"],
    medium: ["ceramic", "stoneware", "porcelain", "bronze"],
    genres: ["contemporary", "abstract", "African-inspired"],
    city: "Portland",
    state: "OR",
    country: "USA",
    hourlyRate: 140,
    projectMin: 1200,
  },
  {
    name: "Liam Park",
    email: "liam@example.com",
    slug: "liam-park",
    displayName: "Liam Park",
    headline: "Tattoo Artist & Fine Line Specialist",
    bio: "Fine line tattoo artist with a focus on botanical, geometric, and minimalist designs. 6 years experience, based in San Francisco. Booking 2-3 months out.",
    tags: ["tattoo", "fine line", "botanical", "geometric", "minimalist"],
    medium: ["tattoo ink", "pen and ink"],
    genres: ["minimalist", "botanical", "geometric"],
    city: "San Francisco",
    state: "CA",
    country: "USA",
    hourlyRate: 250,
    projectMin: 300,
  },
];

async function main() {
  console.log("Seeding database...");

  for (const artist of artists) {
    const user = await prisma.user.create({
      data: {
        name: artist.name,
        email: artist.email,
        role: "ARTIST",
        artistProfile: {
          create: {
            slug: artist.slug,
            displayName: artist.displayName,
            headline: artist.headline,
            bio: artist.bio,
            tags: JSON.stringify(artist.tags),
            medium: JSON.stringify(artist.medium),
            genres: JSON.stringify(artist.genres),
            city: artist.city,
            state: artist.state,
            country: artist.country,
            hourlyRate: artist.hourlyRate,
            projectMin: artist.projectMin,
            isAvailable: true,
            searchText: [
              artist.displayName,
              artist.headline,
              artist.bio,
              artist.tags.join(", "),
              artist.medium.join(", "),
              artist.genres.join(", "),
              `${artist.city}, ${artist.state}`,
            ].join(". "),
          },
        },
      },
    });
    console.log(`  Created: ${user.name}`);
  }

  console.log("Done! Created ${artists.length} artists.");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
