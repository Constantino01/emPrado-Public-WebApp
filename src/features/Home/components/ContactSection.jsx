import { MapPin, Phone, ArrowRight, Mail } from 'lucide-react';

const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Av.+do+C%C3%A1vado+2%2F4%2C+4730-460+Vila+de+Prado%2C+Portugal';

const MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=Av.%20do%20C%C3%A1vado%202%2F4%2C%204730-460%20Vila%20de%20Prado%2C%20Portugal&t=&z=16&ie=UTF8&iwloc=&output=embed';

const FACEBOOK_URL =
  'https://www.facebook.com/EscolaMusicaPrado/?locale=pt_PT';

// Facebook icon drawn in Lucide stroke style
const FacebookIcon = ({ size = 24, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

export default function ContactSection() {
  return (
    <section id="contactos" className="scroll-mt-20 py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECTION HEADER */}
        <div className="mb-16">
          <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Visita-nos
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Estamos de <span className="font-serif italic font-medium text-green-900">portas abertas.</span>
          </h3>
        </div>

        {/* TWO-COLUMN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* LEFT COLUMN: Contact Details */}
          <div className="space-y-10">
            
            {/* Address Block */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <MapPin size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Morada</h4>
                <p className="text-slate-600 font-bold mb-1">Escola de Música da Vila de Prado</p>
                <p className="text-slate-600 font-light leading-relaxed">
                  Av. do Cávado 2/4<br />
                  4730-460 Vila de Prado, Portugal
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-4 text-xs font-bold uppercase tracking-widest text-green-900 hover:text-green-700 transition-colors"
                >
                  Obter Direções <ArrowRight size={14} />
                </a>
              </div>
            </div>

            {/* Direct Contacts Block */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <Phone size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Contactos</h4>
                <div className="text-slate-600 font-light space-y-2">
                  <a
                    href="tel:+351917593241"
                    className="flex items-center gap-3 hover:text-green-900 transition-colors"
                  >
                    <Phone size={14} className="text-slate-400" />
                    +351 917 593 241
                  </a>
                  <a
                    href="mailto:escolamusicaprado@gmail.com"
                    className="flex items-center gap-3 hover:text-green-900 transition-colors"
                  >
                    <Mail size={14} className="text-slate-400" />
                    escolamusicaprado@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Social Media Block (Facebook only) */}
            <div className="flex items-start gap-6 group">
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center flex-shrink-0 border border-slate-100 group-hover:bg-green-950 group-hover:text-white transition-colors duration-300">
                <FacebookIcon size={20} className="text-green-900 group-hover:text-white transition-colors" />
              </div>
              <div>
                <h4 className="text-sm font-bold tracking-widest uppercase text-slate-900 mb-2">Facebook</h4>
                <p className="text-slate-600 font-light mb-4">
                  Acompanha o nosso dia-a-dia, audições, eventos e os nossos alunos em ação.
                </p>
                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-green-900 hover:text-green-700 transition-colors"
                >
                  Visitar página no Facebook <ArrowRight size={14} />
                </a>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Interactive Google Map */}
          <div className="relative w-full h-[400px] lg:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-100">
            <iframe
              title="Localização da Escola de Música da Vila de Prado"
              src={MAPS_EMBED_URL}
              className="w-full h-full border-0 md:grayscale md:opacity-90 md:hover:grayscale-0 md:hover:opacity-100 transition-all duration-700"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>
      </div>
    </section>
  );
}