import { Landmark, Building2, Music2, Users } from 'lucide-react';

export default function PartnersSection() {
  // Replace bgImage paths with your actual partner images
  const partners = [
    { name: 'Junta de Freguesia da Vila de Prado', icon: Building2, bgImage: '/images/Partners/JuntaFreguesiaVilaDoPrado.jpg' },
    { name: 'Companhia de Dança BragaDança', icon: Music2, bgImage: '/images/Partners/BragaDanca.jpg' },
    { name: 'Associação de Pais de Moure e Ribeira da Neiva', icon: Users, bgImage: '/images/Partners/eTwining.jpg' },
    { name: 'Câmara Municipal de Vila Verde', icon: Landmark, bgImage: '/images/Partners/JuntaDeFreguesia.jpg' },
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-900 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Parcerias
            <span className="w-8 h-[1px] bg-green-900"></span>
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
            Uma rede de <span className="font-serif italic text-green-900 font-medium">excelência.</span>
          </h3>
          <p className="mt-4 text-slate-500 font-light max-w-xl mx-auto">
            O nosso projeto educativo é possível graças ao apoio contínuo das instituições que acreditam no valor do ensino artístico.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {partners.map((partner, index) => {
            const Icon = partner.icon;
            return (
              <div
                key={index}
                className="relative group flex flex-col items-center justify-center p-8 rounded-xl border border-slate-100 shadow-sm opacity-70 grayscale hover:grayscale-0 hover:opacity-100 hover:shadow-lg hover:border-green-100 transition-all duration-500 cursor-default overflow-hidden"
              >
                {/* Background Image Layer */}
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url("${partner.bgImage}")` }}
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
                    {partner.name}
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