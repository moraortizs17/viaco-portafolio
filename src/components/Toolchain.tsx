import React, { useState } from 'react';
import { toolsData } from '../data';
import { Shield, Sparkles, AlertCircle, Copy, Terminal, Database } from 'lucide-react';

export default function Toolchain() {
  // Store the active tab ('prompt' | 'response') for each tool
  const [viewModes, setViewModes] = useState<Record<string, 'prompt' | 'response'>>({
    chatgpt: 'response',
    gemini: 'response',
    claude: 'response',
    perplexity: 'response',
    deepseek: 'response'
  });

  const toggleMode = (toolId: string, mode: 'prompt' | 'response') => {
    setViewModes(prev => ({ ...prev, [toolId]: mode }));
  };

  return (
    <section id="estrategia" className="py-24 bg-surface-lowest relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-secondary font-display font-semibold uppercase tracking-widest text-xs">
            Ingeniería de Prompts & Estrategia
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
            Estrategia de IA & Solución de Negocios
          </h2>
          <p className="font-sans text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Explora las interacciones estratégicas y los hallazgos sin resumir generados por nuestra suite de modelos de IA. Cambia entre el <strong>Prompt</strong> técnico y su <strong>Respuesta completa</strong> en cada tarjeta.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full mt-4"></div>
        </div>

        {/* Vertical/Stacked Terminal Layout */}
        <div className="space-y-12 max-w-5xl mx-auto">
          {toolsData.map((tool) => {
            const currentMode = viewModes[tool.id];
            
            return (
              <div 
                key={tool.id} 
                className="glass rounded-2xl border border-primary/15 shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-primary/30 hover:scale-[1.01]"
              >
                {/* Terminal Top Window Bar */}
                <div className="bg-surface-low/90 px-6 py-4 flex flex-wrap justify-between items-center border-b border-primary/10 select-none gap-4">
                  <div className="flex items-center gap-3">
                    {/* Status Console Dots */}
                    <div className="flex gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                      <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant ml-2 pl-2 border-l border-white/10">
                      <Terminal size={14} className="text-secondary animate-pulse" />
                      <span>{tool.name}</span>
                      <span className="text-white/30 font-light">|</span>
                      <span className="text-primary text-[10px] bg-primary/10 px-2 py-0.5 rounded-full font-sans uppercase font-semibold">
                        {tool.badge}
                      </span>
                    </div>
                  </div>

                  {/* Toggle Modes Control buttons */}
                  <div className="flex bg-black rounded-lg p-1 border border-white/5">
                    <button
                      onClick={() => toggleMode(tool.id, 'prompt')}
                      className={`px-3 py-1 text-xs rounded-md font-medium transition-all cursor-pointer ${
                        currentMode === 'prompt' 
                          ? 'bg-primary text-black font-semibold' 
                          : 'text-on-surface-variant hover:text-white'
                      }`}
                    >
                      PROMPT
                    </button>
                    <button
                      onClick={() => toggleMode(tool.id, 'response')}
                      className={`px-3 py-1 text-xs rounded-md font-medium transition-all cursor-pointer ${
                        currentMode === 'response' 
                          ? 'bg-secondary text-black font-semibold' 
                          : 'text-on-surface-variant hover:text-white'
                      }`}
                    >
                      RESPUESTA
                    </button>
                  </div>
                </div>

                {/* Content Viewport */}
                <div className="p-6 md:p-8 bg-surface-lowest/40 max-h-[460px] overflow-y-auto terminal-scroll text-left">
                  {currentMode === 'prompt' ? (
                    <div className="font-mono text-sm space-y-4 text-on-surface-variant whitespace-pre-wrap leading-relaxed select-text border-l-2 border-primary/30 pl-4">
                      {tool.prompt}
                    </div>
                  ) : (
                    <div className="text-on-surface space-y-6">
                      
                      {/* Custom UI enhancements for specific responses */}
                      {tool.id === 'chatgpt' && (
                        <div className="space-y-6">
                          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center gap-4 mb-4">
                            <Sparkles className="text-primary animate-bounce shrink-0" size={24} />
                            <div>
                              <p className="text-xs text-primary font-bold uppercase tracking-wider">Eslogan Ganador de Posicionamiento</p>
                              <h4 className="text-xl font-bold font-display text-white italic">"Viaco: Muévete mejor, llega seguro"</h4>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Claude POS Table Custom rendering */}
                      {tool.id === 'claude' && (
                        <div className="space-y-6">
                          {/* Síntesis del posicionamiento Table */}
                          <div className="mt-4 border border-white/5 rounded-xl overflow-hidden bg-black/40">
                            <div className="bg-primary/10 border-b border-white/5 px-4 py-3 flex items-center gap-2">
                              <Shield size={16} className="text-primary animate-pulse" />
                              <span className="font-display font-semibold text-xs uppercase tracking-wider text-primary">
                                Síntesis de Posicionamiento Competitivo
                              </span>
                            </div>
                            <div className="overflow-x-auto">
                              <table className="w-full text-left border-collapse text-sm">
                                <thead>
                                  <tr className="border-b border-white/10 bg-white/5 text-[11px] uppercase tracking-widest font-semibold text-on-surface-variant">
                                    <th className="px-4 py-3 border-r border-white/5">Dimensión</th>
                                    <th className="px-4 py-3 border-r border-white/5">Competidores (Waze/Maps/Moovit)</th>
                                    <th className="px-4 py-3 text-secondary">Viaco 🛴</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-white/5 text-on-surface-variant font-sans text-xs">
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Segmento</td>
                                    <td className="px-4 py-3 border-r border-white/5">Conductores / pasajeros generales</td>
                                    <td className="px-4 py-3 text-white font-medium">Usuarios de microvehículos eléctricos</td>
                                  </tr>
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Red vial prioritaria</td>
                                    <td className="px-4 py-3 border-r border-white/5">Calles vehiculares (diseño para autos)</td>
                                    <td className="px-4 py-3 text-secondary font-medium">Ciclorutas y vías ciclo-aptas</td>
                                  </tr>
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Modo interacción</td>
                                    <td className="px-4 py-3 border-r border-white/5">Visual constante (pantalla táctil)</td>
                                    <td className="px-4 py-3 text-white font-medium">Instrucciones por Voz + pantalla limpia</td>
                                  </tr>
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Alertas de riesgo</td>
                                    <td className="px-4 py-3 border-r border-white/5">Tráfico automotor y accidentes de carros</td>
                                    <td className="px-4 py-3 text-secondary font-medium font-mono">Riesgos específicos para el modo (baches, robos)</td>
                                  </tr>
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Comunidad</td>
                                    <td className="px-4 py-3 border-r border-white/5">Ninguna, pasiva o rudimentaria</td>
                                    <td className="px-4 py-3 text-white font-medium">Red social interactiva y activa de movilidad</td>
                                  </tr>
                                  <tr className="hover:bg-white/5 transition-colors">
                                    <td className="px-4 py-3 font-semibold text-white border-r border-white/5 bg-white/2">Contexto geográfico</td>
                                    <td className="px-4 py-3 border-r border-white/5">Lógica genérica y global</td>
                                    <td className="px-4 py-3 text-secondary font-medium">Bogotá adaptado (IDU + mapas locales)</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Perplexity Price List custom rendering */}
                      {tool.id === 'perplexity' && (
                        <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-4 flex flex-col md:flex-row justify-between gap-6 mb-4">
                          <div className="space-y-1">
                            <span className="text-[10px] text-secondary font-bold uppercase tracking-wider">Plan Pro Mensual</span>
                            <h5 className="text-2xl font-bold font-display text-white">$12.900 <span className="text-xs text-on-surface-variant font-normal">COP/mes</span></h5>
                            <p className="text-xs text-on-surface-variant">0.7% del salario mínimo, menor a Spotify</p>
                          </div>
                          <div className="space-y-1 border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6">
                            <span className="text-[10px] text-primary font-bold uppercase tracking-wider">Plan Pro Anual</span>
                            <h5 className="text-2xl font-bold font-display text-white">$99.900 <span className="text-xs text-on-surface-variant font-normal">COP/año</span></h5>
                            <p className="text-xs text-secondary font-semibold">¡Ahorra un 35% (Equivale a $8.300 COP/mes)!</p>
                          </div>
                        </div>
                      )}

                      {/* DeepSeek Bogotá Advantage custom callout */}
                      {tool.id === 'deepseek' && (
                        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-xl p-5 mb-4">
                          <div className="flex items-start gap-4">
                            <Database className="text-primary animate-pulse shrink-0 mt-1" size={20} />
                            <div className="text-left space-y-1">
                              <h5 className="font-display font-bold text-sm text-white uppercase tracking-wider">
                                Key Structural Advantage: IDU & Mobility Secretariat Data
                              </h5>
                              <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                                Viaco integrates live public infrastructure data from the <strong>IDU</strong> and the <strong>Secretaría de Movilidad</strong> to automatically personalize nav logical structures for local Bogotá dynamic rules like <em>ciclovías dominicales</em>, street blockades, and <em>ciclorutas</em>.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="font-sans text-sm space-y-4 text-on-surface-variant whitespace-pre-wrap leading-relaxed text-justify">
                        {tool.response}
                      </div>

                    </div>
                  )}
                </div>

                {/* Foot Tags strip */}
                <div className="px-6 py-3 bg-surface-lowest/20 flex flex-wrap gap-2 justify-start border-t border-white/5 pointer-events-none select-none">
                  {tool.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className="text-[10px] font-mono text-on-surface-variant font-semibold bg-white/5 px-2.5 py-1 rounded"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
