import React from 'react';
import { Compass, ShieldAlert, Users } from 'lucide-react';
import { introductionText } from '../data';

export default function Introduction() {
  return (
    <section id="introduccion" className="py-24 bg-gradient-to-b from-surface-low to-surface-lowest relative">
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-primary tracking-tight">
            Introducción a Viaco
          </h2>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full"></div>
        </div>

        {/* Introduction Text Row */}
        <div className="grid md:grid-cols-12 gap-8 items-center max-w-5xl mx-auto mb-20">
          <div className="md:col-span-7 space-y-6 text-left">
            <h3 className="font-display font-bold text-2xl text-white">
              Cerrando el vacío en la micromovilidad de Bogotá
            </h3>
            <p className="font-sans text-on-surface-variant leading-relaxed text-justify">
              {introductionText.p1}
            </p>
            <p className="font-sans text-secondary font-bold text-lg leading-relaxed text-justify">
              {introductionText.p2}
            </p>
            <p className="font-sans text-on-surface-variant leading-relaxed text-justify">
              {introductionText.p3}
            </p>
            <p className="font-sans text-on-surface-variant leading-relaxed text-justify">
              {introductionText.p4}
            </p>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <div className="relative p-1 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl shadow-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <img 
                alt="Viaco App Preview" 
                className="w-full max-w-[280px] h-auto rounded-[22px] shadow-2xl scale-100 group-hover:scale-[1.02] transition-transform duration-500"
                src="/imagen-manos-celular.jpg"
                onError={(e) => {
                  // Fallback if image isn't loaded yet
                  e.currentTarget.src = "https://lh3.googleusercontent.com/aida-public/AB6AXuDghBDwqQ8r9QelmpqddJXlTy6vZ06ZihGm60E6_PvjLeqBlCTbPEwnkyNEp-tLYS-V9IGdL4xN28wyt6AaUkz1UtnBUH4faBt96ocTObmZ86Vh5g22rJn-njO0TCGHRM2GC1w_0qyba4AzRfPAa8DKfNnMG5WhWTiTcl0XSR3yvfsBH56M2wKVw1ccpniEk11WYnerI6IowzQ8Rx8W6t0SEHJ7FGEwJW4hfwCL28zng8bdGUIANtLKUB0BwkY_FC-dquVciH5CybC9";
                }}
              />
            </div>
          </div>
        </div>

        {/* 3 Pillars Grid */}
        <div className="max-w-5xl mx-auto">
          <h4 className="font-display font-semibold text-xl text-center text-on-surface-variant mb-10 uppercase tracking-widest">
            Nuestros Tres Pilares Fundacionales
          </h4>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Pillar 1 */}
            <div className="glass p-8 rounded-2xl border border-white/5 hover:border-primary/20 hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-[0_0_15px_rgba(129,212,216,0.1)] group-hover:bg-primary group-hover:text-black duration-300">
                <Compass size={24} />
              </div>
              <h5 className="font-display font-bold text-xl text-white mb-3">Pilar 1: Viaje</h5>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed text-justify">
                Navegación especializada que prioriza los más de 636 km de red de ciclorutas de Bogotá en lugar de calles congestionadas o de alto riesgo vehicular. Cuenta con indicaciones guiadas por voz para viajar sin mirar el celular.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="glass p-8 rounded-2xl border border-white/5 hover:border-secondary/20 hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary mb-6 shadow-[0_0_15px_rgba(103,220,167,0.1)] group-hover:bg-secondary group-hover:text-black duration-300">
                <ShieldAlert size={24} />
              </div>
              <h5 className="font-display font-bold text-xl text-white mb-3">Pilar 2: Seguridad</h5>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed text-justify">
                La app identifica zonas de alta tasa de delincuencia, baches mortales para micromovilidad, vías con pendientes pronunciadas u obras inconclusas, sugiriendo de forma activa rutas alternativas seguras basadas en reportes válidos.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="glass p-8 rounded-2xl border border-white/5 hover:border-primary/20 hover:-translate-y-2 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 shadow-[0_0_15px_rgba(129,212,216,0.1)] group-hover:bg-primary group-hover:text-black duration-300">
                <Users size={24} />
              </div>
              <h5 className="font-display font-bold text-xl text-white mb-3">Pilar 3: Comunicación</h5>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed text-justify">
                La primera red social de movilidad en Bogotá. Un espacio genuino para que la comunidad comparta anécdotas en tiempo real, colabore en el reporte de cierres viales o manifestaciones, y construya conocimiento colectivo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
