import React from 'react';
import { Quote, Sparkles } from 'lucide-react';
import { reflectionText } from '../data';

export default function Reflection() {
  return (
    <section id="reflexion" className="py-24 bg-gradient-to-b from-surface-low to-surface-lowest relative">
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            Análisis de Impacto
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
            Reflexión Final sobre la IA
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-12 gap-12 items-stretch items-center">
          
          {/* Quote Block Card */}
          <div className="md:col-span-5 bg-surface-lowest p-8 rounded-3xl border border-white/5 flex flex-col justify-between shadow-2xl relative overflow-hidden text-left h-full">
            <div className="absolute top-2 right-2 opacity-5 select-none text-[150px] font-serif leading-none select-none pointer-events-none text-primary">
              ”
            </div>
            
            <div className="space-y-6 relative z-10">
              <Quote size={40} className="text-primary animate-pulse" />
              <p className="font-display font-bold text-lg md:text-xl text-on-surface leading-relaxed italic text-justify">
                "{reflectionText.quote}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 relative z-10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-primary to-secondary flex items-center justify-center font-bold text-black text-sm">
                VD
              </div>
              <div>
                <h5 className="font-display font-bold text-sm text-white">{reflectionText.author}</h5>
                <p className="text-xs text-on-surface-variant">{reflectionText.location}</p>
              </div>
            </div>
          </div>

          {/* Personal Reflection Text */}
          <div className="md:col-span-7 space-y-6 text-left flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full text-[10px] font-semibold uppercase tracking-wider w-fit">
              <Sparkles size={12} />
              <span>Pensamiento Académico y Profesional</span>
            </div>
            
            <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white">
              Perspectiva de Santiago Mora
            </h3>
            
            <div className="space-y-4 font-sans text-on-surface-variant leading-relaxed text-justify text-sm">
              {reflectionText.personalReflection.split('\n\n').map((paragraph, index) => (
                <p key={index} className="leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
