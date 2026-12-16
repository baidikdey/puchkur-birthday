/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { BirthdayCakeScene } from './components/BirthdayCakeScene';
import { EternalRoseGarden } from './components/EternalRoseGarden';
import { FinalEndingSection } from './components/FinalEndingSection';
import { FirstScene } from './components/FirstScene';
import { FutureDreamSection } from './components/FutureDreamSection';
import { LoveLetterSection } from './components/LoveLetterSection';
import { MusicPlayer } from './components/MusicPlayer';
import { OpeningScene } from './components/OpeningScene';
import { ReasonsSection } from './components/ReasonsSection';
import { SecretGiftSection } from './components/SecretGiftSection';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { TopNav } from './components/TopNav';
import { romanticAudio } from './utils/romanticAudio';

export default function App() {
  const [entered, setEntered] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.36);
  const [usingCustomMp3, setUsingCustomMp3] = useState(false);

  const handleEnterUniverse = async () => {
    setEntered(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    await romanticAudio.start();
    const state = romanticAudio.getState();
    setIsPlaying(state.isPlaying);
    setUsingCustomMp3(state.usingCustomMp3);
  };

  const handleTogglePlay = async () => {
    const playing = await romanticAudio.togglePlay();
    setIsPlaying(playing);
    setUsingCustomMp3(romanticAudio.getState().usingCustomMp3);
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    romanticAudio.setMuted(nextMuted);
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (val > 0 && isMuted) {
      setIsMuted(false);
    }
    romanticAudio.setVolume(val);
  };

  const handleReplayUniverse = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Smoothly adapt soundtrack atmosphere to emotional sections
  useEffect(() => {
    if (!entered) return;

    const letterEl = document.getElementById('love-letter');
    const finalEl = document.getElementById('final-ending');
    if (!letterEl || !finalEl) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let letterVisible = false;
        let finalVisible = false;

        entries.forEach((entry) => {
          if (entry.target.id === 'love-letter' && entry.isIntersecting) {
            letterVisible = true;
          }
          if (entry.target.id === 'final-ending' && entry.isIntersecting) {
            finalVisible = true;
          }
        });

        if (letterVisible) {
          romanticAudio.setMood('gentle');
        } else if (finalVisible) {
          romanticAudio.setMood('finale');
        } else {
          romanticAudio.setMood('normal');
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(letterEl);
    observer.observe(finalEl);

    return () => observer.disconnect();
  }, [entered]);

  return (
    <div className="relative min-h-screen bg-[#06050a] text-[#faf4f6]">
      {/* Global Animated Night Sky & Particles */}
      <StarfieldCanvas />

      {!entered ? (
        <OpeningScene onEnter={handleEnterUniverse} />
      ) : (
        <div className="relative z-10 animate-[fadeIn_1.1s_ease-out]">
          <TopNav />

          <main>
            <FirstScene />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#eec887]/25 to-transparent" />
            <BirthdayCakeScene />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#f28ba8]/25 to-transparent" />
            <EternalRoseGarden />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#cbb6f8]/25 to-transparent" />
            <ReasonsSection />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#f28ba8]/30 to-transparent" />
            <LoveLetterSection />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#eec887]/25 to-transparent" />
            <FutureDreamSection />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#f28ba8]/25 to-transparent" />
            <SecretGiftSection />

            <div className="mx-auto h-px max-w-4xl bg-gradient-to-r from-transparent via-[#eec887]/35 to-transparent" />
            <FinalEndingSection onReplayUniverse={handleReplayUniverse} />
          </main>

          <MusicPlayer
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            usingCustomMp3={usingCustomMp3}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
          />
        </div>
      )}
    </div>
  );
}
