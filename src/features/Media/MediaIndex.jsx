import { Play, ArrowRight } from 'lucide-react';

export default function MediaIndex() {
  return (
    <section className="relative w-full bg-slate-950 py-32 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* CABEÇALHO */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-500 mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-slate-700"></span>
              Arquivo Multimédia
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              A nossa arte em <br className="hidden sm:block"/>
              <span className="font-serif italic font-medium text-slate-400">movimento.</span>
            </h3>
          </div>
          
          <button className="group flex items-center gap-3 text-xs font-bold tracking-[0.2em] uppercase text-slate-300 hover:text-white transition-colors pb-2 border-b border-slate-700 hover:border-white">
            Explorar Galeria 
            <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* ECRÃ PRINCIPAL */}
        {/* Reduzimos o margin-bottom de mb-20 para mb-14 para ligar melhor à grelha */}
        <div className="group cursor-pointer mb-14">
          {/* Reduzimos o mb-6 para mb-4 para o texto ficar mais perto da imagem */}
          <div className="relative w-full aspect-video lg:aspect-[21/9] rounded-lg overflow-hidden bg-slate-900 mb-4 shadow-2xl">
            <img 
              src="/images/Galery/e.jpg" 
              alt="Concerto de Primavera" 
              className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 ease-out"
            />
            
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border border-white/20 bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-white group-hover:text-slate-900 transition-all duration-500 shadow-2xl group-hover:scale-105">
                <Play size={28} className="ml-1.5" fill="currentColor" strokeWidth={1.5} />
              </div>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
            <div>
              <p className="text-white font-bold tracking-[0.15em] uppercase text-sm">Concerto de Primavera 2026</p>
              <p className="text-slate-400 text-xs mt-1.5 font-light tracking-wide">Grande Auditório, Vila Verde — 1h 45m</p>
            </div>
          </div>
        </div>

        {/* GRELHA SECUNDÁRIA */}
        {/* Reduzimos o gap-x-12 para gap-x-8 e gap-y-16 para gap-y-10 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
          
          {/* Item 1 */}
          <div className="group cursor-pointer">
            {/* Reduzimos o mb-5 para mb-3.5 */}
            <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 mb-3.5">
              <img 
                src="/images/Galery/a.jpg" 
                alt="Audição de Cordas" 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
              />
            </div>
            <div className="flex items-start justify-between px-1">
              <div>
                <p className="text-white font-bold tracking-[0.15em] uppercase text-xs">Concerto Dos Corações</p>
                <p className="text-slate-500 text-xs mt-1 font-light">Auditório Principal</p>
              </div>
              <ArrowRight size={16} className="text-slate-600 group-hover:text-white transform group-hover:translate-x-1 transition-all" />
            </div>
          </div>

          {/* Item 2 */}
          <div className="group cursor-pointer">
            {/* Reduzimos o mb-5 para mb-3.5 */}
            <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 mb-3.5">
              <img 
                src="/images/Galery/c.jpg" 
                alt="Masterclass de Piano" 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
              />
            </div>
            <div className="flex items-start justify-between px-1">
              <div>
                <p className="text-white font-bold tracking-[0.15em] uppercase text-xs">Namorar Portugal </p>
                <p className="text-slate-500 text-xs mt-1 font-light">Sala de Ensaio A</p>
              </div>
              <ArrowRight size={16} className="text-slate-600 group-hover:text-white transform group-hover:translate-x-1 transition-all" />
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}