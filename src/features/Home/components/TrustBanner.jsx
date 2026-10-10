import { Landmark, Building2, School } from 'lucide-react';

export default function TrustBanner() {
  // Dados provisórios dos parceiros. Depois podes trocar os ícones por tags <img> reais
  const partners = [
    { icon: Landmark, name: 'Ministério da Educação' },
    { icon: Building2, name: 'Município de Vila Verde' },
    { icon: School, name: 'Agrupamento de Moure' },
    { icon: School, name: 'Agrupamento Ribeira do Neiva' },
  ];

  return (
    // Fundo totalmente branco para contrastar suavemente com o slate-50 do resto da página
    <section className="bg-white py-12 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Título subtil */}
        <p className="text-center text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase mb-8">
          Com o apoio institucional e parceria de
        </p>

        {/* Grelha de logótipos */}
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div 
                key={index} 
                // Efeito Premium: preto e branco com 50% opacidade. Ao passar o rato, ganha cor total e opacidade 100%
                className="flex items-center gap-3 opacity-50 grayscale hover:grayscale-0 hover:opacity-100 hover:text-green-900 transition-all duration-300 cursor-default"
              >
                <Icon size={28} strokeWidth={1.5} />
                <span className="text-xs font-bold tracking-wider uppercase max-w-[120px] leading-tight">
                  {partner.name}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}   