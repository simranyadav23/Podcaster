import React, { useRef, useState, useEffect } from 'react'; 
import { IoPlaySkipBack, IoPlaySkipForward } from "react-icons/io5";
import { FaCirclePause, FaPlay } from "react-icons/fa6";
import { ImCross } from "react-icons/im";
import { useDispatch, useSelector } from 'react-redux';
import { playerActions } from '../../store/player';

const AudioPlayer = () => {
    const dispatch = useDispatch();
    const PlayerDivState = useSelector((state) => state.player.isPlayerDiv);
    const songPath = useSelector((state) => state.player.songPath);
    const img = useSelector((state) => state.player.img);

    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);

    // Play audio when songPath changes
    useEffect(() => {
        if (songPath && audioRef.current) {
            audioRef.current.play()
                .then(() => setIsPlaying(true))
                .catch(err => console.log("Audio play error:", err));
        }
    }, [songPath]);

    // Update current time and duration
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateTime = () => setCurrentTime(audio.currentTime);
        const setAudioDuration = () => setDuration(audio.duration);

        audio.addEventListener("timeupdate", updateTime);
        audio.addEventListener("loadedmetadata", setAudioDuration);

        return () => {
            audio.removeEventListener("timeupdate", updateTime);
            audio.removeEventListener("loadedmetadata", setAudioDuration);
        };
    }, [songPath]);

    const togglePlayPause = () => {
        if (!audioRef.current) return;

        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            audioRef.current.play();
            setIsPlaying(true);
        }
    };

    const skipForward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = Math.min(audioRef.current.currentTime + 10, duration);
        }
    };

    const skipBackward = () => {
        if (audioRef.current) {
            audioRef.current.currentTime = Math.max(audioRef.current.currentTime - 10, 0);
        }
    };

    const closeAudioPlayerDiv = () => {
        if (audioRef.current) {
            audioRef.current.pause();
            audioRef.current.currentTime = 0;
        }
        dispatch(playerActions.closeDiv());
        dispatch(playerActions.changeImage(""));
        dispatch(playerActions.changeSong(""));
        setIsPlaying(false);
        setCurrentTime(0);
        setDuration(0);
    };

    // Format time in mm:ss
    const formatTime = (time) => {
        const minutes = Math.floor(time / 60) || 0;
        const seconds = Math.floor(time % 60) || 0;
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    };

    // Handle progress bar change (seek)
    const handleProgressChange = (e) => {
        if (audioRef.current) {
            audioRef.current.currentTime = (e.target.value / 100) * duration;
        }
    };

    const progressPercent = duration ? (currentTime / duration) * 100 : 0;

    return (
        <div className={`${PlayerDivState ? "fixed" : "hidden"} bottom-0 left-0 w-full bg-zinc-900 text-zinc-300 p-4 rounded flex items-center gap-4`}>
            
            {/* Image */}
            <div className='hidden md:block w-1/3'>
                {img && <img src={img} alt="cover" className="w-12 h-12 rounded-full object-cover" />}
            </div>

            {/* Controls */}
            <div className='w-full md:w-1/3 flex flex-col items-center justify-center'>
                <div className="w-full flex items-center justify-center gap-4 text-xl">
                    <button onClick={skipBackward}><IoPlaySkipBack /></button>
                    <button onClick={togglePlayPause}>
                        {isPlaying ? <FaCirclePause /> : <FaPlay />}
                    </button>
                    <button onClick={skipForward}><IoPlaySkipForward /></button>
                </div>

                {/* Progress bar */}
                <div className='w-full flex items-center justify-center mt-3'>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={progressPercent}
                        onChange={handleProgressChange}
                        className='w-full hover:cursor-pointer  h-2 accent-blue-500 rounded-lg cursor-pointer"'
                    />
                </div>

                {/* Time display */}
                <div className='w-full flex items-center justify-between text-sm'>
                    <span>{formatTime(currentTime)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>

            {/* Close button */}
            <div className='w-1/3 flex items-center justify-end'>
                <button onClick={closeAudioPlayerDiv} className='text-xl text-red-500 hover:text-red-700'>
                    <ImCross />
                </button>
            </div>

            {/* Hidden audio element */}
            <audio ref={audioRef} src={songPath} />
        </div>
    );
};

export default AudioPlayer;
