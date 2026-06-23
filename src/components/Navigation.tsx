import React, { useState, useEffect } from 'react';
import { Compass, ShieldCheck, Image, Play, Quote } from 'lucide-react';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'estrategia', 'galeria', 'multimedia', 'reflexion'];
      const scrollPosition = window.scrollY + 150;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav id="nav-desktop" className="fixed top-0 w-full z-50 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-primary/10 flex justify-between items-center px-6 md:px-20 py-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollTo('hero')}>
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center font-bold text-black font-display text-lg shadow-[0_0_15px_rgba(45,212,191,0.3)]">
            V
          </div>
          <span className="font-display font-extrabold text-2xl tracking-tight text-white">
            Viaco <span className="text-primary font-light text-base uppercase tracking-widest pl-1">COPILOT</span>
          </span>
        </div>

        <div className="hidden md:flex gap-8">
          <button
            onClick={() => scrollTo('hero')}
            className={`font-semibold text-sm transition-all duration-300 ${
              activeSection === 'hero' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Inicio
          </button>
          <button
            onClick={() => scrollTo('estrategia')}
            className={`font-semibold text-sm transition-all duration-300 ${
              activeSection === 'estrategia' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Estrategia IA
          </button>
          <button
            onClick={() => scrollTo('galeria')}
            className={`font-semibold text-sm transition-all duration-300 ${
              activeSection === 'galeria' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Galería
          </button>
          <button
            onClick={() => scrollTo('multimedia')}
            className={`font-semibold text-sm transition-all duration-300 ${
              activeSection === 'multimedia' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Multimedia
          </button>
          <button
            onClick={() => scrollTo('reflexion')}
            className={`font-semibold text-sm transition-all duration-300 ${
              activeSection === 'reflexion' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
            }`}
          >
            Reflexión
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button className="relative w-10 h-10 rounded-full border border-white/10 hover:bg-white/5 flex items-center justify-center transition-all cursor-pointer">
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-secondary"></span>
          </button>
          <button className="w-10 h-10 rounded-full border border-white/10 hover:bg-white/5 flex items-center justify-center transition-all cursor-pointer">
            <span className="material-symbols-outlined text-on-surface-variant hover:text-primary">account_circle</span>
          </button>
        </div>
      </nav>

      {/* Persistent Navigation (Mobile Only) */}
      <div id="nav-mobile" className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-2 bg-black/90 backdrop-blur-md border-t border-white/5 rounded-t-2xl z-50 shadow-[0_-4px_30px_rgba(13,115,119,0.3)]">
        <button
          onClick={() => scrollTo('estrategia')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeSection === 'estrategia' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <ShieldCheck size={20} />
          <span className="text-[10px] font-semibold">Estrategia</span>
        </button>
        <button
          onClick={() => scrollTo('galeria')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeSection === 'galeria' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Image size={20} />
          <span className="text-[10px] font-semibold">Galería</span>
        </button>
        <button
          onClick={() => scrollTo('hero')}
          className="flex flex-col items-center justify-center -translate-y-5 w-14 h-14 bg-gradient-to-tr from-primary to-secondary text-black rounded-full shadow-lg border-4 border-black transition-transform active:scale-95"
        >
          <Compass size={24} className="animate-spin-slow" />
        </button>
        <button
          onClick={() => scrollTo('multimedia')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeSection === 'multimedia' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Play size={20} />
          <span className="text-[10px] font-semibold">Multimedia</span>
        </button>
        <button
          onClick={() => scrollTo('reflexion')}
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            activeSection === 'reflexion' ? 'text-primary' : 'text-on-surface-variant'
          }`}
        >
          <Quote size={20} />
          <span className="text-[10px] font-semibold">Reflexión</span>
        </button>
      </div>
    </>
  );
}
