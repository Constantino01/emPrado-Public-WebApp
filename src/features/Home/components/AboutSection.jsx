 
export default function AboutSection() {
  return (
    <section className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* LADO ESQUERDO: Texto e Tipografia */}
          <div>
            <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-900"></span>
              A Nossa Instituição
            </h2>
            
            <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight mb-8">
              Formamos talentos com <br className="hidden md:block" />
              <span className="font-serif italic text-green-900 font-medium">
                paixão e excelência.
              </span>
            </h3>
            
            <div className="text-lg text-slate-600 leading-relaxed space-y-6 font-light">
              <p>
                A Escola de Música da Vila do Prado é uma instituição de referência dedicada ao ensino artístico especializado, 
                assumindo-se como um verdadeiro pilar cultural e educativo na nossa comunidade. 
                O nosso compromisso é oferecer um ensino de excelência, respeitando e elevando a tradição musical da região.
              </p>
              <p>
                Temos por missão o desenvolvimento integral de cada aluno através da Música. 
                Fomentamos uma aprendizagem sólida em formação teórica, a riqueza da prática em classe de conjunto 
                e a especialização de instrumentistas, num ambiente onde a técnica rigorosa e a expressão artística se encontram diariamente.
              </p>
            </div>
            
            <div className="mt-12 grid grid-cols-2 gap-8 pt-8 border-t border-slate-200">
              <div>
                <p className="text-3xl font-serif text-green-900">Ensinamos-te</p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">Com Rigor e Qualidade</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-green-900">Cursos Disponiveis</p>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-2">10 Cursos (Descobre mais em Baixo!)</p>
              </div>
            </div>
          </div>    

          {/* LADO DIREITO: Fotografia Atualizada */}
          <div className="relative">
            <div className="absolute -inset-4 bg-green-900/5 rounded-3xl transform rotate-2 transition-transform hover:rotate-3 duration-500 hidden md:block"></div>


            <img 
              src="/images/About/a.jpg" 
              alt="Concerto" 
              className="relative rounded-2xl shadow-2xl object-cover w-full h-[500px] lg:h-[600px] border border-white"
            />
          </div>

        </div>
      </div>
    </section>
  );
}