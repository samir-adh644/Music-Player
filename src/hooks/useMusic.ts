import { useState } from "react"

interface SongType{
    id:number;
    title:string;
    artist:string;
    url:string;
    duration:string;
}

const songs:SongType[] =[
    {
        id:1,
        title:"Song1",
        artist:'Artist1',
        url:'/songs/song1.mp3',
        duration:"2:10"
    },
    {
        id:2,
        title:"Song2",
        artist:'Artist2',
        url:'/songs/song2.mp3',
        duration:"1:47"
    },
    {
        id:3,
        title:"Song3",
        artist:'Artist3',
        url:'/songs/song3.mp3',
        duration:"2:06"
    },
    {
        id:4,
        title:"Song4",
        artist:'Artist4',
        url:'/songs/song4.mp3',
        duration:"2:02"
    },
    {
        id:5,
        title:"Song5",
        artist:'Artist5',
        url:'/songs/song5.mp3',
        duration:"2:18"
    },
    {
        id:6,
        title:"Song6",
        artist:'Artist6',
        url:'/songs/song6.mp3',
        duration:"1:31"
    }
]



export const useMusic = () =>{
    const [allSongs, setAllSongs]=useState<SongType[]>(songs);
    const [currentTrack,setCurrentTrack]=useState<SongType>(songs[0]);
    const [currentTrackIndex,setCurrentTrackIndex]=useState<number>(0);
    const [currentTime,setCurrentTime]=useState<number>(0);
    const [duration,setDuration]=useState<number>(0);
    const [isPlaying,setIsPlaying]=useState<boolean>(false)
    const [volume, setVolume] = useState<number>(1);

    const handlePlaySong = (song:SongType,index:number)=>{
        setCurrentTrack(song);
        setCurrentTrackIndex(index);
        setIsPlaying(false);
    };

    const nextTrack = ()=>{
        setCurrentTrackIndex((prev)=>{
            const nextIndex = (prev+1)%allSongs.length;
            setCurrentTrack(allSongs[nextIndex])

            return nextIndex;
        });

        setIsPlaying(false);
        
    }

    const previousTrack = ()=>{
                setCurrentTrackIndex((prev)=>{
            const nextIndex = prev === 0? allSongs.length - 1 : prev -1;
            setCurrentTrack(allSongs[nextIndex]);
            // setCurrentTrackIndex(nextIndex);
            return nextIndex;
        });
        setIsPlaying(false);
    }

    const formatTime = (time:number)=>{
        if (isNaN(time) || time===undefined) return "0:00";

        const min= Math.floor(time / 60);
        const sec= Math.floor(time % 60);

        return `${min}:${sec.toString().padStart(2,"0")}`;
    }

    const play = ()=> setIsPlaying(true);

    const pause = ()=> setIsPlaying(false)



    return { allSongs, handlePlaySong, currentTrackIndex, currentTrack,
         setCurrentTime,currentTime,formatTime,
         duration,setDuration,
         nextTrack,
         previousTrack,
         isPlaying,
         play,
         pause,
         volume,
         setVolume
        };
}



