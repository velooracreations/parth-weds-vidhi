import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { royalAudio } from '../utils/royalAudio';
import { useWeddingData } from '../context/WeddingDataContext';

export const MusicController: React.FC = () => {
  const { musicAssets } = useWeddingData();
  const [isUnmuted, setIsUnmuted] = useState(() => !royalAudio.isUserMuted());

  // Sync active CMS music asset and start playback automatically on load (unmuted by default)
  useEffect(() => {
    if (musicAssets.length > 0) {
      royalAudio.setCustomAudioUrl(musicAssets[0].audio_url);
      if (!royalAudio.isUserMuted() && !royalAudio.isPlaying() && !document.hidden) {
        royalAudio.play();
      }
    }
  }, [musicAssets]);

  useEffect(() => {
    if (!royalAudio.isUserMuted() && !document.hidden) {
      royalAudio.play();
    }

    const onFirstGesture = () => {
      if (!royalAudio.isUserMuted() && !royalAudio.isPlaying() && !document.hidden) {
        royalAudio.play();
        setIsUnmuted(!royalAudio.isUserMuted());
      }
    };

    window.addEventListener('pointerdown', onFirstGesture, { passive: true, capture: true });
    window.addEventListener('touchstart', onFirstGesture, { passive: true, capture: true });
    window.addEventListener('click', onFirstGesture, { passive: true, capture: true });
    window.addEventListener('keydown', onFirstGesture, { capture: true });

    return () => {
      window.removeEventListener('pointerdown', onFirstGesture, { capture: true });
      window.removeEventListener('touchstart', onFirstGesture, { capture: true });
      window.removeEventListener('click', onFirstGesture, { capture: true });
      window.removeEventListener('keydown', onFirstGesture, { capture: true });
    };
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIsUnmuted(!royalAudio.isUserMuted());
    }, 350);
    return () => clearInterval(id);
  }, []);

  const togglePlay = () => {
    if (!royalAudio.isUserMuted()) {
      royalAudio.pause(true);
      setIsUnmuted(false);
    } else {
      royalAudio.play(true);
      setIsUnmuted(true);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isUnmuted ? 'Pause wedding music' : 'Play wedding music'}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full royal-glass-dark text-[#E5D2A4] text-xs font-display font-semibold tracking-wider uppercase hover:brightness-110 transition-all cursor-pointer"
      >
        {isUnmuted ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        <span>{isUnmuted ? 'Music On' : 'Muted'}</span>
      </button>
    </div>
  );
};
