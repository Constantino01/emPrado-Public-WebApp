import { Landmark, Building2, School, GraduationCap, Library, Music2, Users, Handshake } from 'lucide-react';

export default function PartnersSection() {
  // Added 'bgImage' placeholder. Replace with actual image paths.
  const partners = [
    { name: 'Ministério da Educação', icon: Landmark, bgImage: '/images/Sponsors/a.png' },
    { name: 'Lidl', icon: Building2, bgImage: 'images/Sponsors/b.png' },
    { name: 'Município de Amares', icon: Building2, bgImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80' },
    { name: 'Agrupamento Moure', icon: School, bgImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400&q=80' },
    // Fill the rest with appropriate URLs...b.pn
  ];

  return (
    <section className="py-24 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-900 mb-4 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Apoios e Parcerias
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
                // Removed bg-white. Added relative positioning and overflow-hidden for the image layer
                className="relative group flex flex-col items-center justify-center p-8 rounded-xl border border-slate-100 shadow-sm opacity-70 grayscale hover:grayscale-0 hover:opacity-100 hover:shadow-lg hover:border-green-100 transition-all duration-500 cursor-default overflow-hidden"
              >
                {/* Background Image Layer */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                  style={{ backgroundImage: `url(${partner.bgImage})` }}
                />
                
                {/* Overlay Layer: Essential for readability. Using a white tint to keep current text colors visible */}
                <div className="absolute inset-0 bg-white/85 group-hover:bg-white/70 transition-colors duration-500" />

                {/* Content Layer (z-index ensures it stays above the image and overlay) */}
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