"use client";

import { useMediaContext } from "@/context/MrdiaContext";
import { FetchMediaProps, Media } from "@/types";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

export default function FetchMedia({ renderItem }: FetchMediaProps) {
  const [data, setData] = useState<Media[]>([]);
  const [loading, setLoading] = useState(true);
  const { query } = useMediaContext();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const fetchMedia = async () => {
      setLoading(true); // ensure it shows loader each time
      try {
        const res = await fetch(`/api/media?q=${query}`);
        const json = await res.json();
        setData(json.data || json);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false); // only set false after setting data
      }
    };

    fetchMedia();
  }, [query]);

  const loadMore = async () => {
    try {
      const nextIndex = index + 25;
      const res = await fetch(`/api/media?q=${query}&index=${nextIndex}`);
      const json = await res.json();

      const newMedia = Array.isArray(json) ? json : json.data || [];

      if (newMedia.length > 0) {
        setData((prev) => {
          const combined = [...prev, ...newMedia];
          const uniqueMap = new Map();
          combined.forEach((media) => {
            if (!uniqueMap.has(media.id)) {
              uniqueMap.set(media.id, media);
            }
          });
          return Array.from(uniqueMap.values());
        });

        setIndex(nextIndex);
      } else {
        console.warn("No more media found");
      }
    } catch (error) {
      console.error("Error fetching more media:", error);
    }
  };

  if (loading)
    return (
      <div className="flex justify-center items-center h-60">
        <p className="text-gray-900 animate-pulse">Loading Media...</p>
      </div>
    );

  return (
    <div className="mt-18 max-w-[1200px] mx-auto">
      {data && data.length > 0 ? (
        data.map((media) =>
          renderItem ? (
            renderItem(media)
          ) : (
            <div
              key={media.id}
              className="pt-3 px-3 flex justify-between items-center"
            >
              <Link
                href={`/media/${media.id}`}
                className="w-full flex items-center gap-4 pb-3 border-gray-500 rounded-lg transition-transform duration-500 hover:translate-x-3"
              >
                <div className="w-full flex items-center gap-4 pb-3 border-b border-gray-500">
                  <Image
                    src={media.album.cover || "No Image"}
                    alt={media.title}
                    className="rounded-full"
                    width={50}
                    height={50}
                  />
                  <div>
                    <h2 className="font-semibold">{media.title}</h2>
                    <h4 className="text-sm text-gray-700">
                      {media.artist.name}
                    </h4>
                  </div>
                </div>
              </Link>
            </div>
          )
        )
      ) : (
        <p className="text-center text-gray-400 mt-4">No media found</p>
      )}

      <div className="flex justify-center">
        <button
          onClick={loadMore}
          className="px-3 py-1 mt-6 text-gray-300 bg-gray-600 border border-gray-700 hover:bg-gray-700 rounded-lg cursor-pointer"
        >
          Load More
        </button>
      </div>
    </div>
  );
}
