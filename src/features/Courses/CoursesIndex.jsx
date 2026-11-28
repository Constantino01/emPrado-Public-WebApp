import { ArrowRight, GraduationCap, Music, BookOpen, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CoursesIndex() {
  // Main educational regimes/pillars aligned with the school's official curriculum
  const coursePillars = [
    {
      id: 'curricular',
      title: 'Cursos Curriculares',
      badge: 'Introdutório & Geral',
      description:
        'Percurso estruturado por anos e graus, com avaliação contínua, audições trimestrais e certificação digital gratuita.',
      icon: GraduationCap,
      to: '/cursos?regime=curricular#catalogo',
    },
    {
      id: 'livre',
      title: 'Cursos Livres',
      badge: 'Sem limite de anos',
      description:
        'Aprendizagem flexível e sem graus, com foco em instrumentos tradicionais portugueses, modernos e repertório ao gosto do aluno.',
      icon: Music,
      to: '/cursos?regime=livre#catalogo',
    },
    {
      id: 'teoria-conjunto',
      title: 'Iniciação, Teoria & Conjunto',
      badge: 'Base Pedagógica',
      description:
        'Desde a Aptidão Musical (a partir dos 3 anos) até Formação Musical, Composição e prática em Orquestra Orff.',
      icon: BookOpen,
      to: '/cursos?familia=teoria-conjunto#catalogo',
    },
  ];

  // Ordered column-by-column (Curricular, Livre, Iniciação/Teoria) so each column aligns vertically with the 3 pillars above on desktop
  const featuredCourses = [
    // Row 1
    {
      id: 'piano',
      title: 'Piano',
      category: 'Curso Curricular',
      description:
        'Estudos e peças em repertório erudito e atual (2 e 4 mãos), leitura nas claves de Sol e Fá e técnica pianística.',
      level: 'Intr. 3 anos · Geral 8 anos',
    },
    {
      id: 'concertina',
      title: 'Concertina',
      category: 'Curso Livre',
      description:
        'Repertório tradicional minhoto, popular e moderno ao ritmo do aluno, trabalhando técnica, harmonia e interpretação.',
      level: 'Sem limite de anos',
    },
    {
      id: 'aptidao-musical',
      title: 'Aptidão Musical',
      category: 'Iniciação & Teoria',
      description:
        'Primeiro contacto musical com Instrumental Orff, jogos rítmicos e melódicos, educação vocal e expressão corporal.',
      level: 'A partir dos 3 anos',
    },

    // Row 2
    {
      id: 'canto',
      title: 'Canto',
      category: 'Curso Curricular',
      description:
        'Aulas para crianças e adultos focadas na técnica vocal, afinação, respiração e interpretação em vários estilos.',
      level: 'Intr. 3 anos · Geral 5 anos',
    },
    {
      id: 'guitarra-portuguesa',
      title: 'Guitarra Portuguesa',
      category: 'Curso Livre',
      description:
        'Técnica de dedilhação, escalas, acordes e repertório tradicional ou contemporâneo sem pressão de exames.',
      level: 'Sem limite de anos',
    },
    {
      id: 'formacao-musical',
      title: 'Formação Musical',
      category: 'Iniciação & Teoria',
      description:
        'Leitura musical, solfejo, treino auditivo, compassos e harmonia para dar base sólida a qualquer instrumento.',
      level: 'Geral · 5 anos',
    },
  ];

  return (
    <div className="w-full bg-white pb-24">
      
      {/* SECTION HEADER */}
      <section className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-6 flex items-center justify-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            A Nossa Oferta Formativa
            <span className="w-8 h-[1px] bg-green-900"></span>
          </h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            Descobre o teu <br className="hidden sm:block" />
            <span className="font-serif italic text-green-900 font-medium">caminho musical.</span>
          </h3>
        </div>
      </section>

      {/* CORE CURRICULUM PILLARS */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coursePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <Link
                key={pillar.id}
                to={pillar.to}
                className="bg-slate-50 p-10 rounded-2xl border border-slate-100 hover:shadow-xl hover:border-green-900/20 transition-all group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-6">
                    <Icon className="text-green-900" size={32} strokeWidth={1.5} />
                    <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-green-900 bg-green-900/5 px-3 py-1 rounded-full">
                      {pillar.badge}
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-slate-600 font-light leading-relaxed mb-8">
                    {pillar.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900">
                  Explorar oferta <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* FEATURED COURSES (2 ROWS x 3 COLUMNS) */}
      <section className="max-w-7xl mx-auto px-6 mt-24 pt-20 border-t border-slate-100">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-3">
              <Sparkles size={14} />
              Cursos em Destaque
            </div>
            <h4 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Da iniciação à <span className="font-serif italic text-green-900 font-medium">prática instrumental.</span>
            </h4>
          </div>
          <Link
            to="/cursos"
            className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-slate-700 hover:text-green-900 transition-colors group"
          >
            Ver todos os cursos
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.map((course) => (
            <Link
              key={course.id}
              to="/#contactos"
              className="group flex flex-col justify-between p-8 bg-white rounded-2xl border border-slate-200/80 hover:border-green-900/40 hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-5">
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-green-900 bg-green-50 px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                  <span className="text-xs text-slate-400 font-medium text-right">
                    {course.level}
                  </span>
                </div>

                <h5 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-green-900 transition-colors">
                  {course.title}
                </h5>

                <p className="text-sm text-slate-600 font-light leading-relaxed mb-8">
                  {course.description}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-950 pt-4 border-t border-slate-100">
                Inscrever neste curso
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

    </div>
  );
}