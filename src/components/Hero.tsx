import React from 'react';
import { ArrowDown, Play } from 'lucide-react';

export default function Hero() {
  const scrollDown = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header id="hero" className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full bg-cover bg-center opacity-30 select-none pointer-events-none scale-105 transition-transform duration-1000"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDrtF7vyIiLem2gdbedFnUAQ8t6qzvZGsLekXMhL8-tLG1RKmhrlD3HtpD2Jo2VCPRjVU4s9fCNpGVx9OVA8KvJ12BOB4sESCij0C2ryeCVVSlJ7dMOnofYjiWyHpAs5D7DsIgbWxl1ExmiS78wXXPxtUiglwDPljgqSrDYpBWoyZI_igQEyahvhSvtXeHwxHMJyuVDQiqX53KKUGo6BphcbGMYmflhfMi_Jz68wd-IpcKNmfWHWkvSY7n5NSYZCImOkMDgr5ydo9D_')" 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-black/70" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/10 rounded-full blur-[120px] animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] animate-pulse pointer-events-none" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-3xl space-y-8 text-left">
          {/* Tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary border border-primary/20 rounded-full text-xs font-semibold uppercase tracking-wider animate-bounce">
            <span className="w-2 h-2 rounded-full bg-secondary"></span>
            Bogotá Micromovilidad 2026
          </div>

          <h1 className="font-display font-extrabold text-5xl md:text-7xl leading-none text-white tracking-tight">
            Viaco, tu copiloto <br />
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
              para cada recorrido
            </span>
          </h1>

          <p className="font-sans text-lg md:text-xl text-on-surface-variant max-w-2xl leading-relaxed">
            La primera aplicación de navegación diseñada exclusivamente para patinetas eléctricas en Bogotá. 
            Conéctate con ciclorutas optimizadas, recibe alertas por voz en tiempo real y viaja seguro.
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => scrollDown('introduccion')}
              className="bg-secondary text-on-secondary px-8 py-4 rounded-full font-bold shadow-[0_4px_20px_rgba(103,220,167,0.4)] hover:scale-105 active:scale-95 hover:shadow-[0_4px_30px_rgba(103,220,167,0.6)] hover:bg-[#85f8c2] duration-300 transition-all flex items-center gap-2 cursor-pointer"
            >
              Conocer Proyecto
              <ArrowDown size={18} />
            </button>
            <button 
              onClick={() => scrollDown('multimedia')}
              className="border border-primary text-primary hover:bg-primary/10 px-8 py-4 rounded-full font-bold duration-300 transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
            >
              <Play size={18} />
              Ver Demo Video
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
