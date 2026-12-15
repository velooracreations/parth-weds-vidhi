import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, SlidersHorizontal, Sparkles } from 'lucide-react';
import { royalAudio } from '../utils/royalAudio';
import { useWeddingData } from '../context/WeddingDataContext';

export const MusicController: React.FC = () => {
  const { musicAssets } = useWeddingData();
  const [isPlaying, setIsPlaying] = useState(() => !royalAudio.isUserMuted());
  const [volume, setVolume] = useState(royalAudio.getVolume());
  const [sfxEnabled, setSfxEnabled] = useState(royalAudio.isSfxEnabled());
  const [panelOpen, setPanelOpen] = useState(false);
  const [selectedTrackId, setSelectedTrackId] = useState<string>('');

  // Sync active CMS music asset and start playback automatically on load (with first-gesture fallback for mobile browsers)
  useEffect(() => {
    if (musicAssets.length > 0) {
      const current = musicAssets.find((m) => m.id === selectedTrackId) || musicAssets[0];
      if (!selectedTrackId) setSelectedTrackId(current.id);
      royalAudio.setCustomAudioUrl(current.audio_url);
      if (!royalAudio.isUserMuted() && !royalAudio.isPlaying() && !document.hidden) {
        royalAudio.play();
      }
    }
  }, [musicAssets, selectedTrackId]);

  useEffect(() => {
    if (!royalAudio.isUserMuted() && !document.hidden) {
      royalAudio.play();
    }

    const onFirstGesture = () => {
      if (!royalAudio.isUserMuted() && !royalAudio.isPlaying() && !document.hidden) {
        royalAudio.play();
        setIsPlaying(!royalAudio.isUserMuted());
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

  // Periodically mirror engine unmuted/playing state
  useEffect(() => {
    const id = window.setInterval(() => {
      setIsPlaying(!royalAudio.isUserMuted() && (royalAudio.isPlaying() || true));
      if (royalAudio.isUserMuted()) setIsPlaying(false);
    }, 350);
    return () => clearInterval(id);
  }, []);

  const togglePlay = () => {
    if (!royalAudio.isUserMuted() && royalAudio.isPlaying()) {
      royalAudio.pause(true);
      setIsPlaying(false);
    } else if (!royalAudio.isUserMuted() && !royalAudio.isPlaying()) {
      royalAudio.play(true);
      setIsPlaying(true);
    } else {
      royalAudio.play(true);
      setIsPlaying(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    royalAudio.setVolume(val);
  };

  const toggleSfx = () => {
    const next = !sfxEnabled;
    setSfxEnabled(next);
    royalAudio.setSfxEnabled(next);
  };

  const currentTrack = musicAssets.find((m) => m.id === selectedTrackId) || musicAssets[0];

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
      {panelOpen && (
        <div className="w-72 p-4 rounded-2xl bg-[#FFF9EF]/95 backdrop-blur-md border border-[#C5A46D] shadow-2xl text-[#49302D]">
          <div className="flex items-center justify-between border-b border-[#E8DCC8] pb-2.5 mb-3">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#641E32]">
              Royal Soundscape
            </span>
            <span className="text-[11px] text-[#8F6B35] font-medium">
              {isPlaying ? 'Playing' : 'Paused'}
            </span>
          </div>

          {currentTrack && (
            <div className="mb-3">
              <p className="text-xs font-semibold text-[#49302D] truncate">{currentTrack.title}</p>
              <p className="text-[11px] text-[#641E32]/80 truncate">{currentTrack.instrument_label}</p>
            </div>
          )}

          {musicAssets.length > 1 && (
            <div className="mb-3">
              <label className="block text-[10px] uppercase tracking-wider text-[#8F6B35] mb-1">
                Select Composition
              </label>
              <select
                value={selectedTrackId}
                onChange={(e) => setSelectedTrackId(e.target.value)}
                className="w-full text-xs px-2.5 py-1.5 rounded-lg bg-white border border-[#C5A46D]/60 text-[#49302D]"
              >
                {musicAssets.map((track) => (
                  <option key={track.id} value={track.id}>
                    {track.title}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Volume Slider */}
          <div className="flex items-center gap-2.5 mb-3">
            {volume === 0 ? (
              <VolumeX className="w-4 h-4 text-[#641E32]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#641E32]" />
            )}
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              aria-label="Music volume"
              className="w-full accent-[#641E32] cursor-pointer"
            />
          </div>

          {/* SFX Toggle */}
          <button
            type="button"
            onClick={toggleSfx}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
              sfxEnabled
                ? 'bg-[#641E32]/10 border-[#C5A46D] text-[#641E32]'
                : 'bg-white border-[#E8DCC8] text-[#49302D]/70'
            }`}
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ceremonial Sound Effects</span>
            </span>
            <span>{sfxEnabled ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      )}

      {/* Floating Compact Bar */}
      <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-[#173B43]/95 border border-[#C5A46D]/80 shadow-xl backdrop-blur-md">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
          className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#641E32] text-[#E5D2A4] text-xs font-display font-semibold tracking-wider uppercase hover:brightness-110 transition-all cursor-pointer"
        >
          {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Music'}</span>
        </button>

        <button
          type="button"
          onClick={() => setPanelOpen((p) => !p)}
          aria-label="Open audio volume and sound effect controls"
          className="p-2 rounded-full text-[#E5D2A4] hover:bg-white/10 transition-colors cursor-pointer"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
