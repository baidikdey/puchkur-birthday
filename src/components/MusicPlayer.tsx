import { useState } from 'react';
import { HelpCircle, Music, Pause, Play, Volume2, VolumeX, X } from 'lucide-react';

interface MusicPlayerProps {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  usingCustomMp3: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
}

export function MusicPlayer({
  isPlaying,
  isMuted,
  volume,
  usingCustomMp3,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
}: MusicPlayerProps) {
  const [showVolume, setShowVolume] = useState(false);
  const [showGuide, setShowGuide] = useState(false);

  return (
    <>
      {/* Compact Floating Music Controller */}
      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-1.5 rounded-full border border-[#eec887]/30 bg-[#120914]/85 p-1.5 shadow-[0_10px_35px_rgba(0,0,0,0.65)] backdrop-blur-md sm:right-6 sm:bottom-6">
        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? 'Pause romantic music' : 'Play romantic music'}
          className="flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#4b1831] to-[#2c1125] px-3.5 text-xs font-medium text-[#fef3c7] transition-transform hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887] active:scale-95"
        >
          {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          <span className="hidden whitespace-nowrap sm:inline">
            {isPlaying ? 'Soundtrack On' : 'Play Music'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => {
            onToggleMute();
            setShowVolume((prev) => !prev);
          }}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="flex h-11 w-11 items-center justify-center rounded-full text-[#e7d6df] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887]"
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="h-4 w-4 text-[#f28ba8]" />
          ) : (
            <Volume2 className="h-4 w-4 text-[#eec887]" />
          )}
        </button>

        {showVolume && (
          <div className="flex items-center px-2">
            <label htmlFor="universe-volume" className="sr-only">
              Music Volume
            </label>
            <input
              id="universe-volume"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={isMuted ? 0 : volume}
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="h-1.5 w-20 cursor-pointer accent-[#eec887]"
            />
          </div>
        )}

        <button
          type="button"
          onClick={() => setShowGuide(true)}
          aria-label="Music soundtrack information"
          className="flex h-11 w-11 items-center justify-center rounded-full text-[#c9b9c2] transition-colors hover:bg-white/10 hover:text-[#faf4f6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#eec887]"
        >
          <HelpCircle className="h-4 w-4" />
        </button>
      </div>

      {/* Optional Custom MP3 Instructions Modal */}
      {showGuide && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="music-guide-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-2xl border border-[#eec887]/25 bg-[#120914] p-6 text-left shadow-2xl">
            <button
              type="button"
              onClick={() => setShowGuide(false)}
              aria-label="Close music guide"
              className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full text-[#c9b9c2] hover:bg-white/10 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex items-center gap-3 text-[#eec887]">
              <Music className="h-5 w-5" />
              <h3 id="music-guide-title" className="font-display text-2xl font-semibold text-[#faf4f6]">
                Romantic Soundtrack
              </h3>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#c9b9c2]">
              {usingCustomMp3
                ? 'Currently playing your custom audio file from public/music.mp3.'
                : 'Currently playing the built-in soft romantic piano, ambient pad, and gentle string soundtrack composed for Ruhi.'}
            </p>

            <div className="mt-4 rounded-xl border border-white/10 bg-black/30 p-4 text-xs leading-relaxed text-[#e7d6df]">
              <p className="font-semibold text-[#eec887]">Want to use your own MP3 file?</p>
              <p className="mt-1.5 text-[#c9b9c2]">
                Place any royalty-free instrumental MP3 file inside the{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#fef3c7]">public/</code>{' '}
                folder named{' '}
                <code className="rounded bg-white/10 px-1.5 py-0.5 text-[#fef3c7]">music.mp3</code>{' '}
                (so it serves at <code className="rounded bg-white/10 px-1.5 py-0.5">/music.mp3</code>), and the player will automatically use it.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
