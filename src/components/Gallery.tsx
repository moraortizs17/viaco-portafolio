import React, { useState } from 'react';
import { galleryData } from '../data';
import { GalleryItem } from '../types';
import { Maximize2, X, Clipboard, ExternalLink } from 'lucide-react';

export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [copied, setCopied] = useState(false);

  const copyPromptText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="galeria" className="py-24 bg-surface-low relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      
      <div className="container mx-auto px-6 md:px-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            Showcase Colectivo
          </span>
          <h2 className="font-display font-extrabold text-3xl md:text-5xl text-white tracking-tight">
            Visiones Urbanas Generadas por IA
          </h2>
          <p className="font-sans text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Explora las proyecciones visuales de Bogotá generadas mediante ingeniería de prompts avanzada. Haz clic en cualquier polaroid para ver el Prompt exacto sin resumir que le dio vida a la escena.
          </p>
          <div className="w-24 h-1 bg-secondary mx-auto rounded-full mt-4"></div>
        </div>

        {/* 5-Column Grid with Bento Flare */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {galleryData.map((item, index) => {
            // Apply slight rotation and translation offset alternatively for the polaroid organic look
            const rot = index % 3 === 0 ? '-rotate-1 hover:rotate-0' : index % 3 === 1 ? 'rotate-1 hover:rotate-0' : '-rotate-1 hover:rotate-1';
            
            return (
              <div 
                key={item.id}
                onClick={() => setSelectedItem(item)}
                className={`relative bg-[#eae6e2] p-4 pb-14 shadow-2xl rounded-sm transition-all duration-500 hover:scale-[1.04] cursor-pointer group select-none flex flex-col justify-between ${rot}`}
              >
                {/* Image Window */}
                <div className="relative aspect-square overflow-hidden bg-zinc-950 rounded-sm mb-4 border border-black/10">
                  <img 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={item.url}
                    onError={(e) => {
                      // Fallback if local assets are mock or aren't fully resolved during preview startup
                      const fallbackUrls: Record<string, string> = {
                        "imagen-cicloruta-aerea": "https://lh3.googleusercontent.com/aida-public/AB6AXuCI-1OJ3J6_TRxS-0s36cyOJPwNtzy3S46ZmwWnN9rgVUuD3FdTzfv1NlAFFuxT_8yDkvi5EUUZZJdCrOMKZdUTATfD8nv3DdUXj9EO-QOiXi6ytwhz0XDUJkIAYFYXNY2YhGXCIs9iX64lJBxfDcoq2U9xESU_lRFc-89T8chRXea298RuKEwv4CHMZk-2RpM8n0AmOSidc98yVv97jZSKI6IDBqXkK9ofbN-dNR3gQJtrhqsACtrRzXGJvx0nviPtFk0ZVlLjcV4_",
                        "imagen-manos-celular": "https://lh3.googleusercontent.com/aida-public/AB6AXuDghBDwqQ8r9QelmpqddJXlTy6vZ06ZihGm60E6_PvjLeqBlCTbPEwnkyNEp-tLYS-V9IGdL4xN28wyt6AaUkz1UtnBUH4faBt96ocTObmZ86Vh5g22rJn-njO0TCGHRM2GC1w_0qyba4AzRfPAa8DKfNnMG5WhWTiTcl0XSR3yvfsBH56M2wKVw1ccpniEk11WYnerI6IowzQ8Rx8W6t0SEHJ7FGEwJW4hfwCL28zng8bdGUIANtLKUB0BwkY_FC-dquVciH5CybC9",
                        "imagen-feed-comunidad": "https://lh3.googleusercontent.com/aida-public/AB6AXuD-zzc_qrlDYHZwTsqBBYb-ujA7nwTsuHMxRjf9CX9I-iEJHnJ8ctI1DrLxJ39gG4Hyp1ly0cjAlhbb1oVt_FuFqg811VYdIpT7S8-n4plp9uE4YfCz2bDf6f-B9oh_RWQUT-Bka2QEvmlQHP9TFr8koQ6whwVgq1ILCZ16BdHD4u_vSiYhixn0Pde-iMImcE1LDteVRuQN-_DUK996U3n5P9Mnu6sPu9vUdXXh7MP-HH8f4L4qMgwaaBTmjAouD_gWo-Mn5ucqXZ5Z",
                        "imagen-rider-nocturno": "https://lh3.googleusercontent.com/aida-public/AB6AXuDlycv9uQMURfNNJecnPiuLiWJfW8lIDwFDCGWEoxoHmB4MYg9VaqpoqvL1ohqB7fG6xjmZUH3Dzf74DuaIdD3szx0QtUlTiwYnPhxSPfdX0U5OUl87vc756WWsTtHGla5XljcNAJiLNYg_kN01Xt3dfW8RiNFZyIRJTg25IwVpJjibMISsN9w2icziWSpV9hrS1FwlpW8ZSrcuuPy1f47kvfXIoEdrxB9nypfajrRYEeS6lhp89Sxd5Mvq1lF2hgkUlBbbZcrQ_d44",
                        "imagen-manos-abiertas": "https://lh3.googleusercontent.com/aida-public/AB6AXuB2TCuLslYAnZgnDj0NpHjI3BXTClUIRZpmDZUWJ-i8T6rkQWQ3N2tMvTsE6WCC51NtA5-AauXhQuwqgB4XegTZkgVUIo3ibOVRqzntOz79Tj2MrOxYjyBxYVIl0DG8-OhqgXwdvxZhFc-p8TTR1CEuQ7j_-qAxzAsC0g8anUCSbmy6F9rSeD0ozW0TKEMegWfUIm4nHphIYxO_TQVlD6HTBaQvNMhBe4coIIUOGZTWQAA8PNLbCkhg3gyE0kUTtMqEVFKCgK1q0lqH"
                      };
                      e.currentTarget.src = fallbackUrls[item.id] || "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?auto=format&fit=crop&w=800&q=80";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <Maximize2 className="text-white shrink-0" size={28} />
                  </div>
                </div>

                {/* Hand-written Label Look on White Border */}
                <div className="text-[#131313] px-1 select-none">
                  <h3 className="font-display font-extrabold text-[#2a2928] text-sm truncate uppercase tracking-tighter mb-1">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[11px] text-zinc-600 line-clamp-2 italic leading-snug">
                    "{item.prompt}"
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full screen Lightbox Modals */}
      {selectedItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-8 bg-black/95 backdrop-blur-md animate-fade-in">
          {/* Close Area */}
          <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedItem(null)} />

          <div className="glass rounded-3xl border border-white/10 w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl relative z-10 flex flex-col md:flex-row items-stretch select-text">
            {/* Close Button Button */}
            <button 
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/65 border border-white/10 text-white flex items-center justify-center hover:bg-white/10 active:scale-95 duration-200 transition-all cursor-pointer"
            >
              <X size={20} />
            </button>

            {/* Image Pane */}
            <div className="md:w-1/2 bg-black flex items-center justify-center p-4 min-h-[300px]">
              <img 
                alt={selectedItem.title} 
                className="max-h-[50vh] md:max-h-[80vh] w-full object-contain rounded-lg"
                src={selectedItem.url} 
                onError={(e) => {
                  const fallbackUrls: Record<string, string> = {
                    "imagen-cicloruta-aerea": "https://lh3.googleusercontent.com/aida-public/AB6AXuCI-1OJ3J6_TRxS-0s36cyOJPwNtzy3S46ZmwWnN9rgVUuD3FdTzfv1NlAFFuxT_8yDkvi5EUUZZJdCrOMKZdUTATfD8nv3DdUXj9EO-QOiXi6ytwhz0XDUJkIAYFYXNY2YhGXCIs9iX64lJBxfDcoq2U9xESU_lRFc-89T8chRXea298RuKEwv4CHMZk-2RpM8n0AmOSidc98yVv97jZSKI6IDBqXkK9ofbN-dNR3gQJtrhqsACtrRzXGJvx0nviPtFk0ZVlLjcV4_",
                    "imagen-manos-celular": "https://lh3.googleusercontent.com/aida-public/AB6AXuDghBDwqQ8r9QelmpqddJXlTy6vZ06ZihGm60E6_PvjLeqBlCTbPEwnkyNEp-tLYS-V9IGdL4xN28wyt6AaUkz1UtnBUH4faBt96ocTObmZ86Vh5g22rJn-njO0TCGHRM2GC1w_0qyba4AzRfPAa8DKfNnMG5WhWTiTcl0XSR3yvfsBH56M2wKVw1ccpniEk11WYnerI6IowzQ8Rx8W6t0SEHJ7FGEwJW4hfwCL28zng8bdGUIANtLKUB0BwkY_FC-dquVciH5CybC9",
                    "imagen-feed-comunidad": "https://lh3.googleusercontent.com/aida-public/AB6AXuD-zzc_qrlDYHZwTsqBBYb-ujA7nwTsuHMxRjf9CX9I-iEJHnJ8ctI1DrLxJ39gG4Hyp1ly0cjAlhbb1oVt_FuFqg811VYdIpT7S8-n4plp9uE4YfCz2bDf6f-B9oh_RWQUT-Bka2QEvmlQHP9TFr8koQ6whwVgq1ILCZ16BdHD4u_vSiYhixn0Pde-iMImcE1LDteVRuQN-_DUK996U3n5P9Mnu6sPu9vUdXXh7MP-HH8f4L4qMgwaaBTmjAouD_gWo-Mn5ucqXZ5Z",
                    "imagen-rider-nocturno": "https://lh3.googleusercontent.com/aida-public/AB6AXuDlycv9uQMURfNNJecnPiuLiWJfW8lIDwFDCGWEoxoHmB4MYg9VaqpoqvL1ohqB7fG6xjmZUH3Dzf74DuaIdD3szx0QtUlTiwYnPhxSPfdX0U5OUl87vc756WWsTtHGla5XljcNAJiLNYg_kN01Xt3dfW8RiNFZyIRJTg25IwVpJjibMISsN9w2icziWSpV9hrS1FwlpW8ZSrcuuPy1f47kvfXIoEdrxB9nypfajrRYEeS6lhp89Sxd5Mvq1lF2hgkUlBbbZcrQ_d44",
                    "imagen-manos-abiertas": "https://lh3.googleusercontent.com/aida-public/AB6AXuB2TCuLslYAnZgnDj0NpHjI3BXTClUIRZpmDZUWJ-i8T6rkQWQ3N2tMvTsE6WCC51NtA5-AauXhQuwqgB4XegTZkgVUIo3ibOVRqzntOz79Tj2MrOxYjyBxYVIl0DG8-OhqgXwdvxZhFc-p8TTR1CEuQ7j_-qAxzAsC0g8anUCSbmy6F9rSeD0ozW0TKEMegWfUIm4nHphIYxO_TQVlD6HTBaQvNMhBe4coIIUOGZTWQAA8PNLbCkhg3gyE0kUTtMqEVFKCgK1q0lqH"
                  };
                  e.currentTarget.src = fallbackUrls[selectedItem.id] || "https://images.unsplash.com/photo-1519750157634-b6d493a0f77c?auto=format&fit=crop&w=800&q=80";
                }}
              />
            </div>

            {/* Prompt details pane */}
            <div className="md:w-1/2 p-6 md:p-8 flex flex-col justify-between overflow-y-auto bg-surface-lowest">
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="text-secondary text-[10px] font-mono font-bold uppercase tracking-widest">PROMPT INGENIERÍA</span>
                  <h3 className="text-2xl font-display font-extrabold text-white">{selectedItem.title}</h3>
                </div>

                <div className="space-y-3">
                  <h4 className="font-display font-semibold text-xs text-on-surface-variant uppercase tracking-wider">Texto exacto del Prompt:</h4>
                  <div className="bg-black/60 p-4 rounded-xl font-mono text-xs text-on-surface leading-relaxed max-h-[300px] overflow-y-auto select-all border border-white/5">
                    {selectedItem.prompt}
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-white/5 flex gap-4 select-none">
                <button 
                  onClick={() => copyPromptText(selectedItem.prompt)}
                  className="flex-1 bg-primary text-black font-bold h-12 rounded-xl flex items-center justify-center gap-2 hover:bg-[#a2f5f9] transition-colors active:scale-95 duration-200 cursor-pointer"
                >
                  <Clipboard size={16} />
                  {copied ? "¡Prompt Copiado!" : "Copiar Prompt completo"}
                </button>
                <button 
                  onClick={() => setSelectedItem(null)}
                  className="px-6 border border-white/10 text-on-surface-variant hover:text-white hover:bg-white/5 font-semibold h-12 rounded-xl transition-colors cursor-pointer"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
