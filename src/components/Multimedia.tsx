import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Video, VolumeX, Monitor } from 'lucide-react';
import { reflectionText } from '../data';

export default function Multimedia() {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize standard HTML5 audio instance
    audioRef.current = new Audio('/audio-viaco.mp3');
    audioRef.current.loop = true;

    // Handle standard audio stop on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlayingAudio) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => {
        console.log("Audio play deferred until user gesture", err);
      });
    }
    setIsPlayingAudio(!isPlayingAudio);
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <section id="multimedia" className="py-24 bg-surface-lowest relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-secondary font-display font-semibold uppercase tracking-widest text-xs">
            Experiencias Narrativas
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
            Multimedia AI Experience
          </h2>
          <p className="font-sans text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Escucha la cuña de audio y reproduce el cortometraje promocional del proyecto. Ambos componentes han sido generados por herramientas de IA avanzadas.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-secondary to-primary mx-auto rounded-full mt-4"></div>
        </div>

        {/* Binary split page for audio and video */}
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Audio Experience Card (ElevenLabs) */}
          <div className="glass p-8 rounded-3xl border border-white/10 glow-secondary relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-4 select-none pointer-events-none">
              <span className="text-secondary font-display font-extrabold text-xs opacity-10 tracking-widest uppercase">ElevenLabs AI</span>
            </div>

            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] text-secondary font-bold uppercase tracking-wider font-mono">Audio Generado</span>
                <h3 className="font-display font-bold text-2xl text-white">Experiencia Sonora (Cuña Radial)</h3>
                <p className="text-xs text-on-surface-variant font-mono">Prompt: "Male/Neutral calm energetic voice, Colombian Spanish accent."</p>
              </div>

              {/* Narrated script box container */}
              <div className="p-4 bg-black/40 rounded-xl border border-white/5 max-h-[160px] overflow-y-auto terminal-scroll text-left">
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed italic text-justify select-text">
                  "{reflectionText.audioScript}"
                </p>
              </div>

              {/* Player UI */}
              <div className="flex flex-col sm:flex-row items-center gap-6 bg-black/20 p-4 rounded-2xl border border-white/5">
                <button 
                  onClick={toggleAudio}
                  className="w-16 h-16 rounded-full bg-secondary text-black flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer hover:bg-[#85f8c2] group shrink-0"
                >
                  {isPlayingAudio ? (
                    <Pause size={24} className="fill-current" />
                  ) : (
                    <Play size={24} className="fill-current translate-x-0.5" />
                  )}
                </button>

                {/* Animated waves or flat static */}
                <div className="flex-1 w-full h-12 flex items-center gap-1.5 px-2">
                  {[...Array(24)].map((_, i) => {
                    const h = isPlayingAudio 
                      ? `${20 + Math.sin(i * 0.5) * 60 + Math.random() * 20}%` 
                      : '20%';
                    
                    return (
                      <div 
                        key={i} 
                        className={`w-1 rounded-full transition-all duration-300 ${
                          isPlayingAudio ? 'bg-secondary' : 'bg-secondary/30'
                        }`}
                        style={{ height: h }}
                      />
                    );
                  })}
                </div>

                {/* Speaker Mute Control */}
                <button 
                  onClick={toggleMute}
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-on-surface-variant hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
                </button>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-[10px] text-on-surface-variant/60 font-mono text-left">
              * Nota: Si la reproducción automática es bloqueada por el navegador, haz clic en el botón verde.
            </div>
          </div>

          {/* Video Showcase Card (Canva IA) */}
          <div className="glass p-8 rounded-3xl border border-white/10 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 p-4 select-none pointer-events-none">
              <span className="text-primary font-display font-extrabold text-xs opacity-10 tracking-widest uppercase">Canva AI Motion</span>
            </div>

            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] text-primary font-bold uppercase tracking-wider font-mono">Video Promocional</span>
                <h3 className="font-display font-bold text-2xl text-white">Motion Showcase (Demo de App)</h3>
                <p className="text-xs text-on-surface-variant font-mono">Formato: Video vertical publicitario animado (9:16)</p>
              </div>

              {/* Native video tag inside stylized screen holder */}
              <div className="aspect-video bg-black/80 rounded-2xl border border-white/5 relative overflow-hidden group">
                <video 
                  className="absolute inset-0 w-full h-full object-cover"
                  controls
                  preload="metadata"
                  poster="https://lh3.googleusercontent.com/aida-public/AB6AXuDghBDwqQ8r9QelmpqddJXlTy6vZ06ZihGm60E6_PvjLeqBlCTbPEwnkyNEp-tLYS-V9IGdL4xN28wyt6AaUkz1UtnBUH4faBt96ocTObmZ86Vh5g22rJn-njO0TCGHRM2GC1w_0qyba4AzRfPAa8DKfNnMG5WhWTiTcl0XSR3yvfsBH56M2wKVw1ccpniEk11WYnerI6IowzQ8Rx8W6t0SEHJ7FGEwJW4hfwCL28zng8bdGUIANtLKUB0BwkY_FC-dquVciH5CybC9"
                  src="/video-viaco.mp4"
                />
              </div>

              {/* Storyboard or Prompt description split */}
              <div className="p-4 bg-black/40 rounded-xl border border-white/5 max-h-[120px] overflow-y-auto terminal-scroll text-left">
                <h5 className="text-[10px] text-primary font-bold uppercase tracking-wider mb-1">Storyboard / Prompt de Generación:</h5>
                <p className="font-sans text-[11px] text-on-surface-variant leading-relaxed select-text text-justify">
                  "{reflectionText.videoPrompt}"
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[10px] text-on-surface-variant/60 font-mono">
              <div className="flex items-center gap-1.5 text-primary">
                <Video size={12} />
                <span>Video Integrado - Listo para Reproducción</span>
              </div>
              <span>Duración: 15s</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
