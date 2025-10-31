import { JSX } from "react";

export type Media = {
  id: number;
  title: string;
  preview: string;
  artist: {
    name: string;
  };
  album: {
    cover: string;
    title: string;
  };
  error: boolean;
};

export interface MediaDetails {
  id: number;
  title: string;
  preview: string;
  artist: { name: string };
  album: { cover: string; title: string };
  error: boolean;
}

export interface MediaPageProps {
  params: { id: string };
}

export interface PlaylistContextType {
  playlist: MediaDetails[];
  addToPlaylist: (media: MediaDetails) => void;
  removeFromPlaylist: (id: number) => void;
  clearPlaylist: () => void;
}
export interface FetchMediaProps {
  renderItem?: (media: Media) => JSX.Element; // optional custom render
}
