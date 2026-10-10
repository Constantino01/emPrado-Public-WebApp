import { ArrowRight, Music, BookOpen, Users } from 'lucide-react';

export default function CoursesIndex() {
  // Lista de instrumentos. Podes adicionar ou remover à vontade!
  const instrumentos = [
    "Piano", 
    "Guitarra Clássica", 
    "Violino", 
    "Violoncelo",
    "Flauta Transversal", 
    "Clarinete", 
    "Saxofone", 
    "Bateria e Percussão"
  ];

  return (
    <div className="w-full bg-white pb-24">
      
      {/* CABEÇALHO DA SECÇÃO */}
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            A Nossa Oferta Formativa
            <span className="w-8 h-[1px] bg-green-900"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Descubra o seu <br className="hidden sm:block" />
            <span className="font-serif italic text-green-900 font-medium">caminho musical.</span>
          </h3>
        </div>
      </section>

      {/* DISCIPLINAS / CURSOS (Substitui os antigos Regimes) */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-slate-50 p-10 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group cursor-pointer">
            <Music className="text-green-900 mb-6" size={32} strokeWidth={1.5} />
            <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">Iniciação Musical</h4>
            <p className="text-slate-600 font-light leading-relaxed mb-8">
              O primeiro contacto com o mundo da música para os mais novos. Exploramos o ritmo, a melodia e o som de forma lúdica.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900">
              Saber mais <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group cursor-pointer">
            <BookOpen className="text-green-900 mb-6" size={32} strokeWidth={1.5} />
            <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">Formação Musical</h4>
            <p className="text-slate-600 font-light leading-relaxed mb-8">
              A base essencial. Leitura de partituras, treino auditivo e teoria musical para estruturar a aprendizagem de qualquer instrumento.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900">
              Saber mais <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
            </div>
          </div>

          <div className="bg-slate-50 p-10 rounded-2xl border border-slate-100 hover:shadow-xl transition-all group cursor-pointer">
            <Users className="text-green-900 mb-6" size={32} strokeWidth={1.5} />
            <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">Classe de Conjunto</h4>
            <p className="text-slate-600 font-light leading-relaxed mb-8">
              A magia de tocar em grupo. Prática de banda, orquestra ou coro, desenvolvendo a audição mútua e o trabalho de equipa.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900">
              Saber mais <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
            </div>
          </div>

        </div>
      </section>

      {/* CATÁLOGO DE INSTRUMENTOS */}
      <section className="pt-24 max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-10">
          <h3 className="text-2xl font-extrabold text-slate-900">Catálogo de Instrumentos</h3>
           
        </div>
        
        {/* Grelha de Instrumentos: 2 colunas no mobile, 3 no tablet, 4 no desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {instrumentos.map((instrumento, index) => (
            <div 
              key={index} 
              className="group flex flex-col justify-between p-6 bg-white border border-slate-200 rounded-xl hover:border-green-900 hover:shadow-lg transition-all duration-300 cursor-pointer min-h-[140px]"
            >
              {/* Ponto decorativo superior */}
              <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-green-500 transition-colors"></div>
              
              {/* Nome do Instrumento */}
              <div className="mt-4">
                <h4 className="text-lg font-bold text-slate-800 group-hover:text-green-900 transition-colors leading-tight">
                  {instrumento}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}