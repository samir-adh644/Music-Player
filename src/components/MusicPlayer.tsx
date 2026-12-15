import { useEffect, useRef } from "react";
import { useMusic } from "../hooks/useMusic"


const MusicPlayer = () => {

    const {currentTrack,currentTime,setCurrentTime,formatTime, duration, setDuration}=useMusic();
    const audioRef = useRef<HTMLAudioElement |null>(null);

    useEffect(()=>{
        const audio = audioRef.current;
        if (!audio) return;

        const handleLoadedMetadata = () =>{
            setDuration(audio.duration)
        }

        const handleTimeUpdate = () =>{

        }

        const handleEnded = () =>{

        }

        audio.addEventListener("loadedmetadata",handleLoadedMetadata);

        return ()=>{
            audio.removeEventListener("loadedmetadata",handleLoadedMetadata);
        }

    },[setDuration, setCurrentTime, currentTrack])

  return (
    <div className="music-player">
        <audio ref={audioRef} preload="metadata" crossOrigin="anonymous" src={currentTrack.url} ></audio>

        <div className="track-info">
            <h3 className="track-title">
                {currentTrack.title}
            </h3>
            <p className="track-artist">
                {currentTrack.artist}
            </p>
        </div>

        <div className="progress-container">
            <span className="time">{formatTime(currentTime)}</span>
            <input type="range" min="0" max={duration || 0} step="0.1" value={currentTime || 0}
            className="progress-bar" 
            // style={{}}
            />
            <span className="time">{formatTime(duration)}</span>
        </div>

        <div className="controls">
            <button className="control-btn">⏮</button>
            <button className="control-btn play-btn">⏸▶</button>
            <button className="control-btn">⏭</button>            
        </div>

    </div>
  )
}

export default MusicPlayer