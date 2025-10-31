"use client";

import { usePlaylist } from "@/context/PlaylistContext";
import FetchMedia from "@/app/components/FetchMedia";
import { useEffect, useState } from "react";
import { Media } from "@/types";
import Image from "next/image";
import { toast } from "react-toastify";
import Link from "next/link";

export default function AddMediaPage() {
  const { addToPlaylist, playlist } = usePlaylist();
  const [selected, setSelected] = useState<Media[]>([]);

  // initialize from playlist (so added ones appear highlighted)
  useEffect(() => {
    setSelected(playlist);
  }, [playlist]);

  const toggleSelect = (media: Media) => {
    // Only add new items; don't allow deselect
    if (!selected.some((m) => m.id === media.id)) {
      setSelected((prev) => [...prev, media]);
    }
  };

  // only count new additions
  const newSelections = selected.filter(
    (media) => !playlist.some((p) => p.id === media.id)
  );

  const handleAdd = () => {
    if (newSelections.length === 0) return;
    newSelections.forEach((media) => addToPlaylist(media));
    toast.success(`${newSelections.length} items added to playlist!`);
  };

  return (
    <div className="mt-16 max-w-[1200px] mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">
        Add Media to Playlist
      </h2>

      <div className="flex justify-between items-center">
        <Link href={"/playlist"}>
          <button className="bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700 cursor-pointer">
            See the Playlist
          </button>
        </Link>

        {newSelections.length > 0 && (
          <button
            onClick={handleAdd}
            className="bg-blue-600 px-4 py-2 rounded-md text-white hover:bg-blue-700 cursor-pointer"
          >
            Add {newSelections.length} item
            {newSelections.length > 1 ? "s" : ""} to Playlist
          </button>
        )}
      </div>

      <FetchMedia
        renderItem={(media: Media) => {
          const alreadyInPlaylist = playlist.some((p) => p.id === media.id);
          const isSelected = selected.some((m) => m.id === media.id);

          return (
            <div
              key={media.id}
              className={`p-3 flex justify-between items-center border-b border-gray-700 ${
                alreadyInPlaylist || isSelected
                  ? "bg-gray-500"
                  : "hover:bg-gray-200"
              } transition`}
            >
              <div className="flex items-center gap-4">
                <Image
                  src={media.album.cover}
                  alt={media.title}
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div>
                  <h3 className="font-semibold">{media.title}</h3>
                  <p className="text-sm text-gray-700">{media.artist.name}</p>
                </div>
              </div>

              <button
                onClick={() => toggleSelect(media)}
                disabled={alreadyInPlaylist}
                className={`px-3 py-2 rounded-md text-white ${
                  alreadyInPlaylist
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-green-600 hover:bg-green-700 cursor-pointer"
                }`}
              >
                {alreadyInPlaylist ? "Added" : "Add to playlist"}
              </button>
            </div>
          );
        }}
      />
    </div>
  );
}
