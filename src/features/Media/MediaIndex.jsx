export default function MediaIndex() {
  return (
    <section
      id="galeria"
      className="relative w-full bg-slate-950 py-32 border-t border-slate-900 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-500 mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-slate-700"></span>
              Arquivo Multimédia
            </h2>
            <h3 className="text-4xl md:text-5xl font-extrabold text-white leading-tight tracking-tight">
              A nossa arte em <br className="hidden sm:block" />
              <span className="font-serif italic font-medium text-slate-400">movimento.</span>
            </h3>
          </div>
        </div>

        {/* FEATURED SHOWCASE IMAGE */}
        <div className="group mb-14">
          <div className="relative w-full aspect-video lg:aspect-[21/9] rounded-lg overflow-hidden bg-slate-900 mb-4 shadow-2xl">
            <img
              src="/images/Galery/e.jpg"
              alt="Concerto de Primavera 2026"
              className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-1000 ease-out"
            />
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-2">
            <div>
              <p className="text-white font-bold tracking-[0.15em] uppercase text-sm">
                Concerto de Primavera 2026
              </p>
              <p className="text-slate-400 text-xs mt-1.5 font-light tracking-wide">
                Grande Auditório, Vila Verde
              </p>
            </div>
          </div>
        </div>

        {/* SECONDARY PHOTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10">
          
          {/* Item 1 */}
          <div className="group">
            <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 mb-3.5">
              <img
                src="/images/Galery/a.jpg"
                alt="Concerto dos Corações"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
              />
            </div>
            <div className="px-1">
              <p className="text-white font-bold tracking-[0.15em] uppercase text-xs">
                Concerto dos Corações
              </p>
              <p className="text-slate-500 text-xs mt-1 font-light">Auditório Principal</p>
            </div>
          </div>

          {/* Item 2 */}
          <div className="group">
            <div className="relative aspect-[4/3] md:aspect-[16/9] rounded-lg overflow-hidden bg-slate-900 mb-3.5">
              <img
                src="/images/Galery/c.jpg"
                alt="Namorar Portugal"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 ease-out"
              />
            </div>
            <div className="px-1">
              <p className="text-white font-bold tracking-[0.15em] uppercase text-xs">
                Namorar Portugal
              </p>
              <p className="text-slate-500 text-xs mt-1 font-light">Sala de Ensaio A</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}