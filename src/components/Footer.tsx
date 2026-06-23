import React from 'react';
import { Globe, Play, Share2, CornerRightDown } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-surface-lowest py-16 border-t border-primary/10 pb-28 md:pb-16 text-center select-none">
      <div className="container mx-auto px-6 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 max-w-6xl mx-auto">
          
          {/* Brand Left */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={scrollToTop}>
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-black font-display text-base">
              V
            </div>
            <span className="font-display font-extrabold text-xl text-white tracking-tight">Viaco <span className="text-primary font-light text-xs pl-1">COPILOT</span></span>
          </div>

          {/* Socials Middle */}
          <div className="flex gap-6">
            <button className="w-10 h-10 rounded-full border border-white/10 hover:border-primary/40 hover:text-primary hover:bg-white/5 flex items-center justify-center text-on-surface-variant transition-all cursor-pointer">
              <Globe size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-white/10 hover:border-secondary/40 hover:text-secondary hover:bg-white/5 flex items-center justify-center text-on-surface-variant transition-all cursor-pointer">
              <Play size={18} />
            </button>
            <button className="w-10 h-10 rounded-full border border-white/10 hover:border-primary/40 hover:text-primary hover:bg-white/5 flex items-center justify-center text-on-surface-variant transition-all cursor-pointer">
              <Share2 size={18} />
            </button>
          </div>

          {/* App store Badges Right */}
          <div className="flex flex-wrap gap-3 justify-center">
            <div className="bg-black/60 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-2xl text-primary">apps</span>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[8px] text-on-surface-variant uppercase tracking-wider">Download on the</span>
                <span className="text-xs font-bold text-white">App Store</span>
              </div>
            </div>
            
            <div className="bg-black/60 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer hover:bg-white/5 transition-colors">
              <span className="material-symbols-outlined text-2xl text-secondary">play_books</span>
              <div className="flex flex-col text-left leading-none">
                <span className="text-[8px] text-on-surface-variant uppercase tracking-wider">Get it on</span>
                <span className="text-xs font-bold text-white">Google Play</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Credits credits block */}
        <div className="mt-12 pt-8 border-t border-white/5 text-[11px] text-on-surface-variant/40 space-y-2">
          <p>© 2026 Viaco Inc. Bogotá, Colombia. Todos los derechos reservados. Diseñado con IA.</p>
          <p className="font-light">Junio de 2026 • Trabajo Universitario "Introducción a la IA - Entrega 1" • Santiago Mora</p>
        </div>
      </div>
    </footer>
  );
}
