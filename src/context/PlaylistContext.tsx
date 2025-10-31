"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { MediaDetails, PlaylistContextType } from "@/types";
import { toast } from "react-toastify";

const PlaylistContext = createContext<PlaylistContextType | undefined>(
  undefined
);

export const PlaylistProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [playlist, setPlaylist] = useState<MediaDetails[]>([]);

  // Loading from localStorage on first mount
  useEffect(() => {
    const saved = localStorage.getItem("playlist");
    if (saved) setPlaylist(JSON.parse(saved));
  }, []);

  // Saving to localStorage whenever playlist changes
  useEffect(() => {
    localStorage.setItem("playlist", JSON.stringify(playlist));
  }, [playlist]);

  const addToPlaylist = (media: MediaDetails) => {
    setPlaylist((prev) => {
      if (prev.some((item) => item.id === media.id)) return prev; // avoid duplicates
      return [...prev, media];
    });
  };

  const removeFromPlaylist = (id: number) => {
    setPlaylist((prev) => prev.filter((item) => item.id !== id));
    toast.success("Item removed from the playlist!");
  };

  const clearPlaylist = () => {
    setPlaylist([]);
    toast.warning("Playlist cleared!");
  };

  return (
    <PlaylistContext.Provider
      value={{ playlist, addToPlaylist, removeFromPlaylist, clearPlaylist }}
    >
      {children}
    </PlaylistContext.Provider>
  );
};

export const usePlaylist = () => {
  const context = useContext(PlaylistContext);
  if (!context)
    throw new Error("usePlaylist must be used within a PlaylistProvider");
  return context;
};
