import {
  Scale,
  PenTool,
  Landmark,
  Building2,
  ShoppingCart,
  Hammer,
  Briefcase,
  Utensils,
  Flower2,
  Store,
  Coffee,
} from 'lucide-react';

export default function SponsorsSection() {
  // Replace bgImage paths with your actual sponsor images
  const sponsors = [
    { name: 'Solicitador Rui Moreira', icon: Scale, bgImage: '/images/Sponsors/RuiMoreiraSolicitador.jpg' },
    { name: 'Papelaria Papeluska', icon: PenTool, bgImage: '/images/Sponsors/PapelariaPapeluska.jpg' },
    { name: 'Câmara Municipal de Vila Verde', icon: Landmark, bgImage: '/images/Partners/JuntaDeFreguesia.jpg' },
    { name: 'Junta de Freguesia da Vila de Prado', icon: Building2, bgImage: '/images/Partners/JuntaFreguesiaVilaDoPrado.jpg' },
    { name: 'Intermarché de Prado', icon: ShoppingCart, bgImage: '/images/Sponsors/Intermarche.jpg' },
    { name: 'Carpintaria Freguesia de Oleiros', icon: Hammer, bgImage: '/images/Sponsors/CarpintariaOleiros.jpg' },
    { name: 'Rober Mac', icon: Briefcase, bgImage: '/images/Sponsors/RoberMac.jpg' },
    { name: 'Pizzaria de Prado', icon: Utensils, bgImage: '/images/Sponsors/PizzariaPrado.jpg' },
    { name: 'Noiva Flor - Florista Vila de Prado', icon: Flower2, bgImage: '/images/Sponsors/NoivaFlor.jpg' },
    { name: 'Talho Meireles', icon: Store, bgImage: '/images/Sponsors/Meireles.jpg' },
    { name: 'Cafés Meltino', icon: Coffee, bgImage: '/images/Sponsors/Meltino.jpg' },
    { name: 'Pastelaria Sininho Cabanelas', icon: Coffee, bgImage: '/images/Sponsors/Cabanelas.jpg' },
  ];

  return (
    <section className="py-24 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-900 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Apoiadores
            <span className="w-8 h-[1px] bg-green-900"></span>
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
            Quem apoia o nosso <span className="font-serif italic text-green-900 font-medium">crescimento.</span>
          </h3>
          <p className="mt-4 text-slate-500 font-light max-w-xl mx-auto">
            Empresas e entidades locais cujo contributo torna possível levar a música mais longe na nossa comunidade.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {sponsors.map((sponsor, index) => {
            const Icon = sponsor.icon;
            return (
              <div
                key={index}
                className="relative group flex flex-col items-center justify-center p-8 rounded-xl border border-slate-100 shadow-sm opacity-70 grayscale hover:grayscale-0 hover:opacity-100 hover:shadow-lg hover:border-green-100 transition-all duration-500 cursor-default overflow-hidden"
              >
                {/* Background Image Layer */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${sponsor.bgImage}")` }}
                />

                {/* Overlay Layer for readability */}
                <div className="absolute inset-0 bg-white/85 group-hover:bg-white/70 transition-colors duration-500" />

                {/* Content Layer */}
                <div className="relative z-10 flex flex-col items-center">
                  <Icon
                    size={32}
                    className="text-slate-600 group-hover:text-green-900 mb-4 transition-colors duration-500 transform group-hover:scale-110"
                    strokeWidth={1.5}
                  />

                  <span className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-slate-600 group-hover:text-slate-900 text-center leading-tight transition-colors duration-500">
                    {sponsor.name}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}