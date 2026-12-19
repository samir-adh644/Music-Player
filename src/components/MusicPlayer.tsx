import { useEffect, useRef } from "react";
import { useMusic } from "../hooks/useMusic"



const MusicPlayer = () => {

    const {currentTrack,
        currentTime,
        setCurrentTime,
        formatTime,
         duration,
          setDuration,
          nextTrack,
          previousTrack,
          isPlaying,
          play,
          pause,
          volume,
          setVolume
        }=useMusic()

    const audioRef = useRef<HTMLAudioElement |null>(null);

    const handleTimeChange = (event:React.ChangeEvent<HTMLInputElement>)=>{
        const audio = audioRef.current;
        if(!audio) return;
        const newTime = parseFloat(event.target.value);
        audio.currentTime= newTime;
        setCurrentTime(newTime)
    };

    const handleVolumeChange = (event:React.ChangeEvent<HTMLInputElement>)=>{
        const newVolume = parseFloat(event.target.value)
        setVolume(newVolume);
    };

    useEffect(()=>{
        const audio = audioRef.current;

        if (!audio) return;
        if (isPlaying){
            audio.play().catch((err)=>console.error(err))
        }else {
            audio.pause()
        }
    },[isPlaying])

    useEffect(()=>{
        const audio = audioRef.current;

        if (!audio) return;
        
        audio.volume = volume;
        
    },[volume])

    useEffect(()=>{
        const audio = audioRef.current;
        if (!audio) return;

        const handleLoadedMetadata = () =>{
            setDuration(audio.duration)
        }

        const handleTimeUpdate = () =>{
            setCurrentTime(audio.currentTime);
        }

        const handleEnded = () =>{
            nextTrack();
        }

        audio.addEventListener("loadedmetadata",handleLoadedMetadata);
        audio.addEventListener("canplay",handleLoadedMetadata);
        audio.addEventListener("timeupdate",handleTimeUpdate)
        audio.addEventListener("ended",handleEnded)

        return ()=>{
            audio.removeEventListener("loadedmetadata",handleLoadedMetadata);
            audio.removeEventListener("timeupdate",handleTimeUpdate);
            audio.removeEventListener("ended",handleEnded);

        }

    },[setDuration, setCurrentTime, currentTrack,nextTrack])

    useEffect(()=>{
        const audio = audioRef.current;
        if (!audio) return;

        audio.load()
        setCurrentTime(0)
        setDuration(0)

    },[currentTrack,setCurrentTime,setDuration])

    // const progressPercentage = duration > 0 ? (currentTime/duration)*100 : 0;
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
            onChange={handleTimeChange}
            // style = {{"--progress":`${progressPercentage}`}}
            />
            <span className="time">{formatTime(duration)}</span>
        </div>

        <div className="controls">
            <button className="control-btn" onClick={previousTrack} >⏮</button>
            <button className="control-btn play-btn" onClick={()=> isPlaying ? pause() : play()} >{isPlaying ? "⏸" : "▶"}</button>
            <button className="control-btn" onClick={nextTrack} >⏭</button>            
        </div>

        <div className="volume-container">
            <span className="volume-icon">🔊</span>
            <input type="range"
             min="0"
              max="1"
               step="0.1"
                className="volume-bar"
                 onChange={handleVolumeChange}
                 value={volume} />
        </div>

    </div>
  )
}

export default MusicPlayer