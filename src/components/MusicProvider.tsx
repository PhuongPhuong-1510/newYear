import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";
import musicFile from "../assets/nhac-tet.mp3";

type MusicCtx = {
  isPlaying: boolean;
  toggle: () => void;
  play: () => void;
  pause: () => void;
};

const MusicContext = createContext<MusicCtx | null>(null);

export function useMusic() {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusic must be used within MusicProvider");
  return ctx;
}

export default function MusicProvider({ children }: { children: React.ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const enableAutoplay = () => {
      const a = audioRef.current;
      if (!a) return;
      a.play()
        .then(() => {
          setIsPlaying(true);
          window.removeEventListener("click", enableAutoplay);
        })
        .catch(() => {});
    };

    window.addEventListener("click", enableAutoplay);
    return () => window.removeEventListener("click", enableAutoplay);
  }, []);

  const api = useMemo<MusicCtx>(() => ({
    isPlaying,
    toggle: () => {
      const a = audioRef.current;
      if (!a) return;
      if (a.paused) {
        a.play().then(() => setIsPlaying(true)).catch(() => {});
      } else {
        a.pause();
        setIsPlaying(false);
      }
    },
    play: () => {
      const a = audioRef.current;
      if (!a) return;
      a.play().then(() => setIsPlaying(true)).catch(() => {});
    },
    pause: () => {
      const a = audioRef.current;
      if (!a) return;
      a.pause();
      setIsPlaying(false);
    },
  }), [isPlaying]);

  return (
    <MusicContext.Provider value={api}>
      {/* audio nằm ở đây => không bị unmount khi đổi route */}
      <audio ref={audioRef} src={musicFile} loop />
      {children}
    </MusicContext.Provider>
  );
}
