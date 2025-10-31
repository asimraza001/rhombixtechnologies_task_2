"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";

interface MediaContextType {
  query: string;
  setQuery: React.Dispatch<React.SetStateAction<string>>;
}

const MediaContext = createContext<MediaContextType | undefined>(undefined);

export const MediaProvider = ({ children }: { children: ReactNode }) => {
  const [query, setQuery] = useState("Top Hits");

  return (
    <MediaContext.Provider value={{ query, setQuery }}>
      {children}
    </MediaContext.Provider>
  );
};

export const useMediaContext = () => {
  const context = useContext(MediaContext);
  if (!context) {
    throw new Error("useMediaContext must be used within MediaProvider");
  }
  return context;
};
