"use client";

import { useMediaContext } from "@/context/MrdiaContext";
import { Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const { query, setQuery } = useMediaContext();
  const pathname = usePathname();

  // hide search bar on single media page
  const hideSearch = pathname.startsWith("/media/");

  return (
    <nav className="fixed top-0 left-0 w-full bg-gray-800 backdrop-blur-md z-50 shadow-sm">
      <div className="max-w-[1200px] mx-auto flex items-center justify-between p-3 text-white">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-wide">
          🎧 MyMusic
        </Link>

        {/* Search Bar — only show when not on media page */}
        {!hideSearch && (
          <div className="relative w-1/3">
            <input
              type="text"
              placeholder="Search songs, artists..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full rounded-full bg-gray-600 py-2 pl-10 pr-4 focus:outline-none"
            />
            <Search className="absolute left-3 top-2.5 text-gray-500 w-5 h-5" />
          </div>
        )}

        {/* Playlist Button */}
        <Link href={"/playlist"}>
          <button className="ml-4 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer">
            Playlist
          </button>
        </Link>
      </div>
    </nav>
  );
}
