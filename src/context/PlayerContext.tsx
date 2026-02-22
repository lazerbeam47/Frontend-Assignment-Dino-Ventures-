import React, { createContext, useContext, useState, useCallback } from "react";
import { Video, Category, PlayerState } from "@/types/video";

interface PlayerContextValue extends PlayerState {
  playVideo: (video: Video, category: Category) => void;
  minimize: () => void;
  restore: () => void;
  close: () => void;
  togglePlay: () => void;
  setIsPlaying: (playing: boolean) => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

export function PlayerProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PlayerState>({
    currentVideo: null,
    currentCategory: null,
    isMinimized: false,
    isPlaying: false,
  });

  const playVideo = useCallback((video: Video, category: Category) => {
    setState({
      currentVideo: video,
      currentCategory: category,
      isMinimized: false,
      isPlaying: true,
    });
  }, []);

  const minimize = useCallback(() => {
    setState((s) => ({ ...s, isMinimized: true }));
  }, []);

  const restore = useCallback(() => {
    setState((s) => ({ ...s, isMinimized: false }));
  }, []);

  const close = useCallback(() => {
    setState({
      currentVideo: null,
      currentCategory: null,
      isMinimized: false,
      isPlaying: false,
    });
  }, []);

  const togglePlay = useCallback(() => {
    setState((s) => ({ ...s, isPlaying: !s.isPlaying }));
  }, []);

  const setIsPlaying = useCallback((playing: boolean) => {
    setState((s) => ({ ...s, isPlaying: playing }));
  }, []);

  return (
    <PlayerContext.Provider
      value={{ ...state, playVideo, minimize, restore, close, togglePlay, setIsPlaying }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const ctx = useContext(PlayerContext);
  if (!ctx) throw new Error("usePlayer must be used within PlayerProvider");
  return ctx;
}
