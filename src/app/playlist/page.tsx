"use client";

import { usePlaylist } from "@/context/PlaylistContext";
import { useMediaContext } from "@/context/MrdiaContext";
import Link from "next/link";
import Image from "next/image";
import { Media } from "@/types";

export default function PlaylistPage() {
  const { playlist, removeFromPlaylist, clearPlaylist } = usePlaylist();
  const { query } = useMediaContext(); // using global query from Navbar

  if (playlist.length === 0) {
    return (
      <div className="flex items-center justify-center w-screen h-screen flex-col gap-3">
        <h2 className="text-lg font-semibold">No media found in playlist</h2>
        <Link href={"/playlist/add"}>
          <button className="bg-yellow-600 px-3 py-2 rounded-md cursor-pointer hover:bg-yellow-700 hover:scale-105 transition-transform duration-300 text-white font-semibold">
            Add media
          </button>
        </Link>
      </div>
    );
  }

  // Filtering playlist using global search query
  const filteredPlaylist = playlist.filter((media) => {
    const title = media.title?.toLowerCase() || "";
    const artist = media.artist?.name?.toLowerCase() || "";
    const album = media.album?.title?.toLowerCase() || "";
    const q = query.toLowerCase();

    return title.includes(q) || artist.includes(q) || album.includes(q);
  });

  return (
    <div className="mt-12 max-w-[1200px] mx-auto px-4">
      <h2 className="text-2xl font-bold mt-24 mb-6 text-center text-gray-700">
        Your Playlist
      </h2>

      <div className="space-y-4">
        {filteredPlaylist.length > 0 ? (
          filteredPlaylist.map((media: Media) => (
            <div
              key={media.id}
              className="flex justify-between items-center bg-gray-800 p-3 rounded-lg hover:scale-[1.01] transition-transform duration-300"
            >
              <Link
                href={`/media/${media.id}`}
                className="flex items-center gap-4 w-full"
              >
                <Image
                  src={media.album?.cover || "/default.jpg"}
                  alt={media.title || "Media Cover"}
                  width={60}
                  height={60}
                  className="rounded-full object-cover"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-100">
                    {media.title}
                  </h3>
                  <p className="text-sm text-gray-400">
                    {media.artist?.name || "Unknown Artist"}
                  </p>
                </div>
              </Link>

              <button
                onClick={() => removeFromPlaylist(media.id)}
                className="text-red-500 hover:text-red-600 text-md pr-4 cursor-pointer font-medium transition-colors"
              >
                Remove
              </button>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-700 mt-8">
            No media matches your search
          </p>
        )}
      </div>

      <div className="flex justify-center gap-4 my-8">
        <Link
          href="/playlist/add"
          className="bg-yellow-600 px-4 py-2 rounded text-white hover:bg-yellow-700 transition-colors"
        >
          Add More Items
        </Link>
        <button
          onClick={clearPlaylist}
          className="bg-red-600 px-6 py-2 rounded text-white hover:bg-red-700 transition-colors cursor-pointer"
        >
          Clear Playlist
        </button>
      </div>
    </div>
  );
}
