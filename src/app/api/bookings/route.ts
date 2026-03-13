import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { artistSlug, title, description, startDate, budget } = body;

  const artist = await db.artistProfile.findUnique({
    where: { slug: artistSlug },
  });

  if (!artist) {
    return NextResponse.json({ error: "Artist not found" }, { status: 404 });
  }

  const booking = await db.booking.create({
    data: {
      clientId: session.user.id,
      artistId: artist.id,
      title,
      description,
      startDate: startDate ? new Date(startDate) : null,
      budget: budget ? parseFloat(budget) : null,
    },
  });

  return NextResponse.json({ booking }, { status: 201 });
}

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const bookings = await db.booking.findMany({
    where: {
      OR: [
        { clientId: session.user.id },
        { artist: { userId: session.user.id } },
      ],
    },
    include: {
      client: { select: { name: true, image: true } },
      artist: { select: { displayName: true, slug: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ bookings });
}
