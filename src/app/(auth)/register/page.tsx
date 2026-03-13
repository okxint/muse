"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { Palette, Users } from "lucide-react";
import { useState } from "react";

export default function RegisterPage() {
  const [role, setRole] = useState<"ARTIST" | "CLIENT" | null>(null);

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md">
        <h1 className="text-2xl font-bold text-center">Join Muse</h1>
        <p className="mt-2 text-center text-sm text-zinc-500">
          How do you want to use Muse?
        </p>

        <div className="mt-8 grid grid-cols-2 gap-4">
          <button
            onClick={() => setRole("ARTIST")}
            className={`rounded-2xl border-2 p-6 text-left transition-colors ${
              role === "ARTIST"
                ? "border-zinc-900 bg-zinc-50"
                : "border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <Palette className="h-8 w-8 text-zinc-700" />
            <p className="mt-3 font-semibold">I&apos;m an Artist</p>
            <p className="mt-1 text-xs text-zinc-500">
              Create a profile, showcase work, get booked
            </p>
          </button>

          <button
            onClick={() => setRole("CLIENT")}
            className={`rounded-2xl border-2 p-6 text-left transition-colors ${
              role === "CLIENT"
                ? "border-zinc-900 bg-zinc-50"
                : "border-zinc-200 hover:border-zinc-300"
            }`}
          >
            <Users className="h-8 w-8 text-zinc-700" />
            <p className="mt-3 font-semibold">I&apos;m Looking</p>
            <p className="mt-1 text-xs text-zinc-500">
              Find and book artists for projects
            </p>
          </button>
        </div>

        {role && (
          <div className="mt-6 space-y-3">
            <button
              onClick={() => signIn("google", { callbackUrl: role === "ARTIST" ? "/dashboard/profile" : "/" })}
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium hover:bg-zinc-50 transition-colors"
            >
              Continue with Google
            </button>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-zinc-400">
          Already have an account?{" "}
          <Link href="/login" className="text-zinc-900 hover:underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
