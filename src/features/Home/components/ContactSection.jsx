import { MapPin, Phone, Clock, ArrowRight, Mail } from 'lucide-react';

// Ícone do Instagram desenhado no estilo Lucide
const InstagramIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

// Ícone do Facebook desenhado no estilo Lucide
const FacebookIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function ContactSection() {
  return (
    <section id="contactos" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* CABEÇALHO */}
        <div className="mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Visite-nos
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Estamos de <span className="font-serif italic font-medium text-green-900">portas abertas.</span>
          </h3>
        </div>

        {/* ESTRUTURA EM DUAS COLUNAS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* COLUNA ESQUERDA: Informações de Contacto */}
          <div className="space-y-10">
            
            {/* Bloco: Morada */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <MapPin size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Morada</h4>
                <p className="text-slate-600 font-bold mb-1">Escola de Música da Vila do Prado</p>
                <p className="text-slate-600 font-light leading-relaxed">
                  Praça Comendador Sousa Lima Nº51<br />
                  4730-450 Vila de Prado, Portugal
                </p>
                <a 
                  href="https://maps.google.com/?q=Praça+Comendador+Sousa+Lima+Vila+de+Prado" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-green-900 hover:text-green-700 transition-colors"
                >
                  Obter Direções <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Bloco: Contactos Diretos */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <Phone size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Contactos</h4>
                <div className="text-slate-600 font-light space-y-2">
                  <a href="tel:+351917593241" className="flex items-center gap-3 hover:text-green-900 transition-colors">
                    <Phone size={14} className="text-slate-400" />
                    +351 917 593 241
                  </a>
                  <a href="mailto:escolamusicaprado@gmail.com" className="flex items-center gap-3 hover:text-green-900 transition-colors">
                    <Mail size={14} className="text-slate-400" />
                    escolamusicaprado@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Bloco: Redes Sociais */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <InstagramIcon size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Redes Sociais</h4>
                <p className="text-slate-600 font-light mb-4">
                  Siga-nos para ver o nosso dia-a-dia, eventos e os nossos alunos em ação.
                </p>
                <div className="flex items-center gap-4">
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all">
                    <InstagramIcon size={18} />
                  </a>
                  <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all">
                    <FacebookIcon size={18} />
                  </a>
                </div>
              </div>
            </div>

          </div>

          {/* COLUNA DIREITA: O Mapa */}
          <div className="relative w-full h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl border border-slate-100 group">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop" 
              alt="Localização no Mapa" 
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
            />
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-16 h-16 bg-white/90 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center animate-bounce">
                <MapPin size={28} className="text-green-900" />
              </div>
            </div>
            
            <a 
              href="https://maps.google.com/?q=Praça+Comendador+Sousa+Lima+Vila+de+Prado" 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute inset-0 z-10"
              aria-label="Abrir localização no Google Maps"
            ></a>
          </div>

        </div>
      </div>
    </section>
  );
}