'use client'
import { useRef, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import "@/styles/home.css";

export default function BirthdayAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handlePlay = async () => {
    if (!isMounted) return;

    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0.5;
      await audio.play();
      setIsPlaying(true);
      setTimeout(() => router.push('/main'), 50);
    } catch (error) {
      console.warn('Playback failed:', error);
      router.push('/main');
    }
  };

  if (!isMounted) {
    return (
      <div className='main_container'>
        <div className="px-4 py-2 text-white rounded-md shadow-md bg-gray-400 transition">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className='main_container'>
      {!isPlaying && (
        <button
          type='button'
          onClick={handlePlay}
          className="px-4 py-2 text-white rounded-md shadow-md bg-blue-400 hover:bg-blue-700 transition"
        >
          `-_!Unwrap the Surprise!_-`
        </button>
      )}
      {isMounted && <audio ref={audioRef} src="/music/background.mp3" loop />}
    </div>
  );
}
