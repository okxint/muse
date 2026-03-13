"use client";

import Link from "next/link";
import { Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold tracking-tight text-zinc-900">
          muse
        </Link>

        <form onSubmit={handleSearch} className="hidden md:flex items-center gap-2 flex-1 max-w-md mx-8">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search artists... try &quot;watercolor portrait NYC&quot;"
              className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none transition-colors focus:border-zinc-400 focus:bg-white"
            />
          </div>
        </form>

        <div className="hidden md:flex items-center gap-6">
          <Link href="/artists" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
            Browse Artists
          </Link>
          <Link href="/login" className="text-sm text-zinc-600 hover:text-zinc-900 transition-colors">
            Log In
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 transition-colors"
          >
            Join as Artist
          </Link>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-4">
          <form onSubmit={handleSearch}>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search artists..."
                className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-10 pr-4 text-sm outline-none focus:border-zinc-400"
              />
            </div>
          </form>
          <Link href="/artists" className="block text-sm text-zinc-600" onClick={() => setMobileOpen(false)}>Browse Artists</Link>
          <Link href="/login" className="block text-sm text-zinc-600" onClick={() => setMobileOpen(false)}>Log In</Link>
          <Link href="/register" className="block text-sm font-medium" onClick={() => setMobileOpen(false)}>Join as Artist</Link>
        </div>
      )}
    </nav>
  );
}
