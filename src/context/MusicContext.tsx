import { createContext, useContext, useState, type ReactNode } from "react";

export interface SongType {
  id: number;
  title: string;
  artist: string;
  url: string;
  duration: string;
}

interface MusicContextType {
  allSongs: SongType[];
  setAllSongs: React.Dispatch<React.SetStateAction<SongType[]>>;
  currentTrack: SongType;
  currentTrackIndex: number;
  currentTime: number;
  setCurrentTime: React.Dispatch<React.SetStateAction<number>>;
  duration: number;
  setDuration: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  volume: number;
  setVolume: React.Dispatch<React.SetStateAction<number>>;
  handlePlaySong: (song: SongType, index: number) => void;
  nextTrack: () => void;
  previousTrack: () => void;
  formatTime: (time: number) => string;
  play: () => void;
  pause: () => void;
}

const songs: SongType[] = [
  { id: 1, title: "Song1", artist: "Artist1", url: "/songs/song1.mp3", duration: "2:10" },
  { id: 2, title: "Song2", artist: "Artist2", url: "/songs/song2.mp3", duration: "1:47" },
  { id: 3, title: "Song3", artist: "Artist3", url: "/songs/song3.mp3", duration: "2:06" },
  { id: 4, title: "Song4", artist: "Artist4", url: "/songs/song4.mp3", duration: "2:02" },
  { id: 5, title: "Song5", artist: "Artist5", url: "/songs/song5.mp3", duration: "2:18" },
  { id: 6, title: "Song6", artist: "Artist6", url: "/songs/song6.mp3", duration: "1:31" },
];

export const MusicContext = createContext<MusicContextType | undefined>(undefined);

interface MusicProviderProps {
  children: ReactNode;
}

export const MusicProvider = ({ children }: MusicProviderProps) => {
  const [allSongs, setAllSongs] = useState<SongType[]>(songs);
  const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(1);

  const currentTrack = allSongs[currentTrackIndex] ?? songs[0];

  const handlePlaySong = (song: SongType, index: number) => {
    const resolvedIndex = allSongs.findIndex((item) => item.id === song.id);
    setCurrentTrackIndex(resolvedIndex !== -1 ? resolvedIndex : index);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const nextTrack = () => {
    if (allSongs.length === 0) return;
    setCurrentTrackIndex((prev) => (prev + 1) % allSongs.length);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const previousTrack = () => {
    if (allSongs.length === 0) return;
    setCurrentTrackIndex((prev) => (prev === 0 ? allSongs.length - 1 : prev - 1));
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const formatTime = (time: number) => {
    if (!Number.isFinite(time) || time < 0) return "0:00";

    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);

    return `${min}:${sec.toString().padStart(2, "0")}`;
  };

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);

  return (
    <MusicContext.Provider
      value={{
        allSongs,
        setAllSongs,
        currentTrack,
        currentTrackIndex,
        currentTime,
        setCurrentTime,
        duration,
        setDuration,
        isPlaying,
        volume,
        setVolume,
        handlePlaySong,
        nextTrack,
        previousTrack,
        formatTime,
        play,
        pause,
      }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used within a MusicProvider");
  }
  return context;
};