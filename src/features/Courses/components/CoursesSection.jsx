import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CoursesSection() {
  // Os 3 regimes de ensino baseados no teu texto original
  const courses = [
    {
      title: "Regime Articulado",
      description: "Ensino integrado com o currículo escolar, permitindo uma aprendizagem musical profunda sem sobrecarregar o aluno.",
      // Placeholder: Imagem de um violoncelo/cordas
      image: "https://images.unsplash.com/photo-1599839619722-39751411ea63?q=80&w=2070&auto=format&fit=crop",
      link: "/cursos/articulado"
    },
    {
      title: "Regime Supletivo",
      description: "Para alunos que frequentam o ensino regular e desejam uma formação musical certificada em horário pós-laboral.",
      // Placeholder: Imagem de piano
      image: "https://images.unsplash.com/photo-1460036521480-c4c508201123?q=80&w=2073&auto=format&fit=crop",
      link: "/cursos/supletivo"
    },
    {
      title: "Regime Livre",
      description: "Aprenda ao seu próprio ritmo. Ideal para quem procura desenvolver a sua paixão pela música sem a pressão da avaliação formal.",
      // Placeholder: Imagem de guitarra acústica / pauta
      image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?q=80&w=2069&auto=format&fit=crop",
      link: "/cursos/livre"
    }
  ];

  return (
    // Fundo branco para contrastar com a secção anterior
    <section className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Cabeçalho da Secção (Centrado) */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            A Nossa Oferta
            <span className="w-8 h-[1px] bg-green-900"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Descubra o seu <br className="hidden sm:block" />
            <span className="font-serif italic text-green-900 font-medium">caminho musical.</span>
          </h3>
        </div>

        {/* Grelha de Cartões (1 coluna no telemóvel, 3 no PC) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
          {courses.map((course, index) => (
            // O "group" permite-nos animar a imagem e a seta quando fazemos hover no cartão todo
            <Link 
              key={index} 
              to={course.link}
              className="group block"
            >
              {/* Contentor da Imagem (com overflow hidden para o zoom não sair da caixa) */}
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-6 shadow-md transition-shadow duration-300 group-hover:shadow-2xl">
                <img 
                  src={course.image} 
                  alt={course.title}
                  // scale-105 faz um zoom in muito elegante durante 500ms
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Conteúdo do Cartão */}
              <div>
                <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">
                  {course.title}
                </h4>
                <p className="text-slate-600 font-light leading-relaxed mb-6">
                  {course.description}
                </p>
                
                {/* Pseudo-botão de ação */}
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900">
                  Saber mais
                  {/* A seta move-se ligeiramente para a direita no hover */}
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Botão Secundário para ver todos os instrumentos */}
        <div className="mt-20 flex justify-center">
          <Link 
            to="/cursos" 
            className="px-8 py-4 bg-slate-50 text-slate-900 border border-slate-200 rounded-lg font-semibold text-sm tracking-widest uppercase hover:border-green-900 hover:text-green-900 transition-all"
          >
            Ver Catálogo de Instrumentos
          </Link>
        </div>

      </div>
    </section>
  );
}