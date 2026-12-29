import { useRef, useState } from 'react';
import { Disc3, Music2, Pause } from 'lucide-react';
import './MusicPlayer.css';

function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch (error) {
        console.error('Không thể phát nhạc:', error);
        setIsPlaying(false);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/music/acoustic.mp3"
        loop
        preload="metadata"
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
      />

      <div className="music-player">
        <button
          className={`music-disc ${isPlaying ? 'playing' : ''}`}
          onClick={toggleMusic}
          aria-label={isPlaying ? 'Tắt nhạc' : 'Bật nhạc'}
          title={isPlaying ? 'Tắt nhạc' : 'Bật nhạc'}
        >
          <Disc3 size={28} />

          <span className="music-disc-icon">
            {isPlaying ? <Pause size={13} /> : <Music2 size={13} />}
          </span>
        </button>

        {!isPlaying && (
          <button
            className="music-hint"
            onClick={toggleMusic}
          >
            작은 음악을 준비했어요 ♡
            <span>음악 듣기 ♪</span>
          </button>
        )}

        {isPlaying && (
          <div className="music-playing-label">
            Now playing ♡
          </div>
        )}
      </div>
    </>
  );
}

export default MusicPlayer;