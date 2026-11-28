import { Link, useSearchParams } from 'react-router-dom';
import {
  GraduationCap,
  Music,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Award,
  BadgeCheck,
  Compass,
} from 'lucide-react';

// Static catalog structured to mirror a future Laravel /api/courses JSON payload
const COURSE_FAMILIES = [
  {
    id: 'teclas',
    category: 'Teclas',
    description:
      'A base harmónica e melódica por excelência, trabalhando independência motora, leitura nas claves de Sol e Fá e versatilidade estilística.',
    courses: [
      {
        id: 'piano',
        name: 'Piano',
        regime: 'curricular',
        duration: 'Intr. 3 anos · Geral 8 anos',
        certified: true,
        detail: 'Estudos e peças em repertório erudito e atual (2 e 4 mãos), escalas, dedilhação e interpretação.',
      },
      {
        id: 'teclados',
        name: 'Teclados (Piano e Órgão)',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Exploração tímbrica, acordes, cifras e repertório popular ou moderno ao ritmo do aluno.',
      },
    ],
  },
  {
    id: 'cordas-friccionadas',
    category: 'Cordas Friccionadas',
    description:
      'Instrumentos de grande expressividade acústica focados na postura, afinação precisa, técnica de arco e prática em ensemble.',
    courses: [
      {
        id: 'violino',
        name: 'Violino',
        regime: 'curricular',
        duration: 'Intr. 5 anos · Geral 3 anos',
        certified: true,
        detail: 'Afinação, técnica de arco, leitura musical e repertório solista ou de conjunto.',
      },
      {
        id: 'viola-arco',
        name: "Viola d'Arco",
        regime: 'curricular',
        duration: 'Intr. 5 anos · Geral 3 anos',
        certified: true,
        detail: 'Sonoridade quente e encorpada, com foco na articulação, leitura e música de câmara.',
      },
      {
        id: 'violoncelo',
        name: 'Violoncelo',
        regime: 'curricular',
        duration: 'Intr. 5 anos · Geral 3 anos',
        certified: true,
        detail: 'Postura ergonómica, expressividade melódica, escalas e repertório clássico e atual.',
      },
      {
        id: 'contrabaixo',
        name: 'Contrabaixo',
        regime: 'curricular',
        duration: 'Intr. 5 anos · Geral 3 anos',
        certified: true,
        detail: 'Sustentação harmónica e rítmica, digitação específica e prática em conjuntos.',
      },
    ],
  },
  {
    id: 'cordas-dedilhadas',
    category: 'Cordas Dedilhadas & Modernas',
    description:
      'Do dedilhado clássico e do groove elétrico às raízes tradicionais portuguesas, combinando técnica rigorosa com repertório vivo.',
    courses: [
      {
        id: 'guitarra-classica',
        name: 'Guitarra Clássica e Acompanhamento',
        regime: 'curricular',
        duration: 'Geral · 8 anos',
        certified: true,
        detail: 'Percurso completo de técnica clássica, leitura, harmonia, acordes e interpretação.',
      },
      {
        id: 'guitarra-acompanhamento',
        name: 'Guitarra de Acompanhamento',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Foco em acordes, inversões, ritmos, play alongs e acompanhamento de canções.',
      },
      {
        id: 'guitarra-eletrica',
        name: 'Guitarra Elétrica',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Escalas, improvisação, variações rítmicas e repertório em vários géneros modernos.',
      },
      {
        id: 'viola-baixo',
        name: 'Viola Baixo',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Fundação rítmico-harmónica, leitura, digitação específica e prática em grupo.',
      },
      {
        id: 'bandolim',
        name: 'Bandolim',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Técnica de palheta, melodias, arranjos e repertório tradicional e popular.',
      },
      {
        id: 'viola-beiroa',
        name: 'Viola Beiroa',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Exploração deste cordofone tradicional português, cifras e repertório de raiz.',
      },
      {
        id: 'viola-braguesa',
        name: 'Viola Braguesa',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Tradição minhota, rasgueados, ponteadas, acordes e repertório popular.',
      },
      {
        id: 'cavaquinho',
        name: 'Cavaquinho',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Ritmo, acordes, cifras e interpretação de música tradicional e moderna.',
      },
      {
        id: 'guitarra-portuguesa',
        name: 'Guitarra Portuguesa',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Dedilhação específica, expressividade melódica e repertório tradicional e contemporâneo.',
      },
    ],
  },
  {
    id: 'sopros-foles',
    category: 'Sopros & Foles',
    description:
      'Controlo respiratório, projeção sonora e articulação — unindo instrumentos de orquestra e banda aos foles da tradição popular.',
    courses: [
      {
        id: 'flauta-transversal',
        name: 'Flauta Transversal',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Controlo de sopro, agilidade técnica, leitura e repertório erudito e atual.',
      },
      {
        id: 'flauta-bisel',
        name: 'Flauta de Bisel',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Digitação, articulação, solfejo e prática de ensembles (duetos, trios e quartetos).',
      },
      {
        id: 'trompete',
        name: 'Trompete',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Embocadura, resistência, projeção sonora e interpretação em vários estilos.',
      },
      {
        id: 'saxofone',
        name: 'Saxofone',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Versatilidade entre o clássico, jazz e moderno, com foco na expressividade e escalas.',
      },
      {
        id: 'clarinete',
        name: 'Clarinete',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail: 'Amplitude de registo, controlo tímbrico, leitura e repertório solista ou em grupo.',
      },
      {
        id: 'gaita-foles',
        name: 'Gaita de Foles',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Técnica de fole, digitação tradicional e repertório popular e folk.',
      },
      {
        id: 'concertina',
        name: 'Concertina',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Repertório minhoto, popular e moderno adaptado aos objetivos de cada aluno.',
      },
      {
        id: 'acordeao',
        name: 'Acordeão',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail: 'Independência de mãos, controlo de fole, harmonia e repertório variado.',
      },
    ],
  },
  {
    id: 'voz',
    category: 'Voz',
    description:
      'O instrumento mais natural do ser humano, trabalhado com saúde vocal, afinação e confiança em palco.',
    courses: [
      {
        id: 'canto',
        name: 'Canto (Infantil e Adultos)',
        regime: 'curricular',
        duration: 'Intr. 3 anos · Geral 5 anos',
        certified: true,
        detail: 'Técnica vocal, respiração, solfejo entoado e interpretação de canções em vários géneros.',
      },
    ],
  },
  {
    id: 'teoria-conjunto',
    category: 'Iniciação, Teoria & Conjunto',
    description:
      'Os alicerces pedagógicos e criativos que estruturam o ouvido, a escrita musical e a prática coletiva desde os 3 anos.',
    courses: [
      {
        id: 'aptidao-musical',
        name: 'Aptidão Musical (a partir dos 3 anos)',
        regime: 'curricular',
        duration: 'Geral · 8 anos',
        certified: false,
        detail:
          'Tempo e divisão rítmica, Instrumental Orff, ostinatos rítmicos e melódicos, educação vocal e expressão corporal.',
      },
      {
        id: 'formacao-musical',
        name: 'Formação Musical',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail:
          'Leitura e solfejo (claves de Sol e Fá), escalas, compassos simples, mistos e compostos, acordes e análise musical.',
      },
      {
        id: 'composicao',
        name: 'Composição',
        regime: 'curricular',
        duration: 'Geral · 5 anos',
        certified: true,
        detail:
          'Intervalos, harmonia a 2, 3 e 4 vozes, improvisação, direção coral e escrita em software musical (Encore, Sibelius e Finale).',
      },
      {
        id: 'orquestra-orff',
        name: 'Orquestra Orff',
        regime: 'livre',
        duration: 'Sem limite de anos',
        certified: false,
        detail:
          'Prática coletiva com instrumentos melódicos, harmónicos e de percussão, arranjos e trabalho em equipa.',
      },
    ],
  },
];

const COURSE_REGIMES = [
  {
    id: 'curricular',
    filterKey: 'curricular',
    icon: GraduationCap,
    title: 'Cursos Curriculares',
    subtitle: 'Introdutório & Geral',
    badge: 'Certificação Digital Gratuita',
    description:
      'Um percurso estruturado por anos e graus para alunos que procuram uma progressão sólida e acompanhada. Combina técnica instrumental ou teórica com avaliação contínua e metas claras de evolução.',
    highlights: [
      'Avaliação contínua ao longo do ano letivo',
      'Audições trimestrais e participação em eventos',
      'Prova técnica e teórica para avanço de grau',
      'Certificado digital gratuito dos graus concluídos',
    ],
  },
  {
    id: 'livre',
    filterKey: 'livre',
    icon: Music,
    title: 'Cursos Livres',
    subtitle: 'Sem graus nem limite de anos',
    badge: 'Aprendizagem Flexível',
    description:
      'Pensados para quem quer aprender música ao seu ritmo, sem a pressão de exames ou limites de frequência. Mantém o rigor técnico — leitura, escalas, acordes e cifras — aplicado ao repertório popular, tradicional e moderno de agrado do aluno.',
    highlights: [
      'Sem graus obrigatórios nem limite de frequência',
      'Forte oferta em instrumentos tradicionais portugueses',
      'Repertório popular, moderno e ao gosto do aluno',
      'Prática de acordes, cifras, play alongs e ensembles',
    ],
  },
  {
    id: 'teoria-conjunto',
    filterKey: 'teoria-conjunto',
    icon: BookOpen,
    title: 'Iniciação, Teoria & Conjunto',
    subtitle: 'Dos 3 anos à Composição',
    badge: 'Base Pedagógica',
    description:
      'O núcleo formativo que complementa qualquer instrumento. Desde o primeiro contacto lúdico com o Instrumental Orff na Aptidão Musical até ao domínio de harmonia a 4 vozes, direção coral e software de escrita musical em Composição.',
    highlights: [
      'Aptidão Musical a partir dos 3 anos (Instrumental Orff)',
      'Formação Musical: solfejo, ritmo e análise musical',
      'Composição: harmonia, direção coral e Sibelius/Finale',
      'Orquestra Orff para prática coletiva e arranjos',
    ],
  },
];

const GENERAL_SKILLS = {
  technical: [
    'Escalas e arpejos (maiores, menores, pentatónicas, blues e jazz)',
    'Leitura musical, solfejo, pulsação, ritmo, melodia e harmonia',
    'Interpretação, harmonização, improvisação, acordes e cifras',
    'Agilidade, digitação específica, articulações, dinâmicas e timbres',
    'Prática em ensembles (duetos, trios, quartetos) e coordenação motora',
  ],
  personal: [
    'Autonomia',
    'Autoestima',
    'Tolerância',
    'Responsabilidade',
    'Sensibilidade',
    'Cooperação',
    'Concentração',
    'Motivação',
    'Criatividade',
  ],
};

export default function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  // Derive active filter directly from URL query params (single source of truth)
  const regimeParam = searchParams.get('regime');
  const familyParam = searchParams.get('familia');
  const activeFilter =
    regimeParam === 'curricular' || regimeParam === 'livre'
      ? regimeParam
      : familyParam === 'teoria-conjunto'
        ? 'teoria-conjunto'
        : 'all';

  // Update query params without polluting browser history or triggering PublicLayout scroll-to-top
  const handleFilterChange = (filterKey) => {
    const options = { replace: true, state: { preserveScroll: true } };

    if (filterKey === 'all') {
      setSearchParams({}, options);
    } else if (filterKey === 'teoria-conjunto') {
      setSearchParams({ familia: 'teoria-conjunto' }, options);
    } else {
      setSearchParams({ regime: filterKey }, options);
    }
  };

  // Apply filter and smoothly scroll down to the catalog when clicking a pillar CTA
  const handleJumpToCatalog = (filterKey) => {
    handleFilterChange(filterKey);
    const catalogEl = document.getElementById('catalogo');
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter families and courses based on active tab
  const filteredFamilies = COURSE_FAMILIES.map((family) => {
    if (activeFilter === 'teoria-conjunto') {
      return family.id === 'teoria-conjunto' ? family : null;
    }

    const matchingCourses =
      activeFilter === 'all'
        ? family.courses
        : family.courses.filter((course) => course.regime === activeFilter);

    if (matchingCourses.length === 0) return null;
    return { ...family, courses: matchingCourses };
  }).filter(Boolean);

  const totalVisibleCourses = filteredFamilies.reduce(
    (sum, fam) => sum + fam.courses.length,
    0
  );

  return (
    <div className="w-full bg-white min-h-screen">
      
      {/* 1. PAGE HEADER (Top padding compensates for fixed TopNav) */}
      <section className="pt-40 pb-20 md:pt-48 md:pb-28 bg-slate-50 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl">
            <h1 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-6 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-green-900"></span>
              Oferta Formativa Completa
            </h1>

            <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-8">
              Um ensino rigoroso, próximo e <br className="hidden md:block" />
              <span className="font-serif italic text-green-900 font-medium">
                à medida de cada aluno.
              </span>
            </h2>

            <p className="text-lg md:text-xl text-slate-600 font-light leading-relaxed">
              Na Escola de Música da Vila de Prado podes seguir um percurso curricular certificado por graus
              ou explorar a música num curso livre ao teu próprio ritmo — desde os 3 anos até à idade adulta.
            </p>
          </div>

          {/* Key Highlights aligned with official curriculum */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-start gap-4">
              <Sparkles className="text-green-900 flex-shrink-0 mt-1" size={22} strokeWidth={1.5} />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">A partir dos 3 Anos</h3>
                <p className="text-sm text-slate-500 font-light mt-1">
                  Aptidão Musical para os mais novos e instrumentos para crianças, jovens e adultos.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Award className="text-green-900 flex-shrink-0 mt-1" size={22} strokeWidth={1.5} />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Certificação Digital Gratuita</h3>
                <p className="text-sm text-slate-500 font-light mt-1">
                  Avaliação contínua, audições trimestrais e certificação interna nos cursos curriculares.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <Compass className="text-green-900 flex-shrink-0 mt-1" size={22} strokeWidth={1.5} />
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900">Curricular ou Livre</h3>
                <p className="text-sm text-slate-500 font-light mt-1">
                  Do repertório erudito e jazz aos instrumentos tradicionais portugueses, sem rigidez.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDUCATIONAL REGIMES / PILLARS */}
      <section className="py-24 md:py-28 max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-[1px] bg-green-900"></span>
            Regimes de Ensino
          </h2>
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900">
            Os pilares da nossa <span className="font-serif italic text-green-900 font-medium">aprendizagem.</span>
          </h3>
        </div>

        <div className="space-y-10">
          {COURSE_REGIMES.map((regime) => {
            const IconComponent = regime.icon;
            return (
              <div
                key={regime.id}
                className="bg-slate-50 rounded-2xl p-8 md:p-12 border border-slate-100 hover:border-green-900/20 transition-all shadow-sm"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* Left Column: Title & Meta */}
                  <div className="lg:col-span-5">
                    <div className="w-12 h-12 rounded-xl bg-green-900/10 flex items-center justify-center text-green-900 mb-6">
                      <IconComponent size={26} strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-bold tracking-widest uppercase text-green-900 block mb-2">
                      {regime.subtitle}
                    </span>
                    <h4 className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-4">
                      {regime.title}
                    </h4>
                    <div className="inline-block px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-medium text-slate-600 mb-6">
                      {regime.badge}
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => handleJumpToCatalog(regime.filterKey)}
                        className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-green-900 hover:text-green-700 transition-colors group"
                      >
                        Ver cursos desta área
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Description & Highlights */}
                  <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-10">
                    <p className="text-slate-600 font-light leading-relaxed text-base md:text-lg mb-8">
                      {regime.description}
                    </p>

                    <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">
                      O que distingue este percurso:
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {regime.highlights.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2.5">
                          <CheckCircle2 size={18} className="text-green-800 flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. COMPLETE INTERACTIVE COURSE CATALOG */}
      <section id="catalogo" className="py-24 bg-slate-50 border-t border-slate-200/80 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
            <div className="max-w-2xl">
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-green-900"></span>
                Catálogo Completo ({totalVisibleCourses} cursos)
              </h2>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
                Todos os <span className="font-serif italic text-green-900 font-medium">Instrumentos e Disciplinas.</span>
              </h3>
              <p className="text-slate-600 font-light leading-relaxed">
                Filtra por regime de ensino para explorares os cursos curriculares com certificação interna
                ou os cursos livres sem limite de anos.
              </p>
            </div>

            {/* Interactive Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'Todos' },
                { key: 'curricular', label: 'Curriculares' },
                { key: 'livre', label: 'Cursos Livres' },
                { key: 'teoria-conjunto', label: 'Iniciação, Teoria & Conjunto' },
              ].map((tab) => {
                const isActive = activeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleFilterChange(tab.key)}
                    className={`px-4 py-2.5 rounded-lg text-xs font-bold tracking-wider uppercase transition-all ${
                      isActive
                        ? 'bg-green-950 text-white shadow-md'
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-green-900/40 hover:text-green-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Families & Course Cards */}
          <div className="space-y-12">
            {filteredFamilies.map((family) => (
              <div
                key={family.id}
                className="bg-white p-8 md:p-12 rounded-2xl border border-slate-200/80 shadow-sm"
              >
                <div className="border-b border-slate-100 pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
                  <div>
                    <h4 className="text-2xl font-extrabold text-slate-900">{family.category}</h4>
                    <p className="text-sm text-slate-500 font-light mt-1 max-w-2xl">
                      {family.description}
                    </p>
                  </div>
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-green-900 bg-green-900/5 px-3 py-1.5 rounded-full self-start md:self-auto">
                    {family.courses.length} {family.courses.length === 1 ? 'curso' : 'cursos'}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {family.courses.map((course) => (
                    <Link
                      key={course.id}
                      to={`/?curso=${course.id}#contactos`}
                      className="group flex flex-col justify-between p-6 rounded-xl bg-slate-50 border border-slate-100 hover:border-green-900/50 hover:bg-white hover:shadow-md transition-all duration-300"
                    >
                      <div>
                        {/* Regime Badge & Duration */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className={`text-[10px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full ${
                              course.regime === 'curricular'
                                ? 'bg-green-900/10 text-green-950'
                                : 'bg-slate-200/80 text-slate-700'
                            }`}
                          >
                            {course.regime === 'curricular' ? 'Curricular' : 'Curso Livre'}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500 text-right">
                            {course.duration}
                          </span>
                        </div>

                        <h5 className="text-lg font-bold text-slate-900 group-hover:text-green-900 transition-colors mb-2">
                          {course.name}
                        </h5>

                        <p className="text-sm text-slate-600 font-light leading-relaxed mb-6">
                          {course.detail}
                        </p>
                      </div>

                      {/* Card Footer */}
                      <div className="flex items-center justify-between pt-4 border-t border-slate-200/60">
                        {course.certified ? (
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-green-800">
                            <BadgeCheck size={14} />
                            Certificação interna
                          </span>
                        ) : (
                          <span className="text-[11px] font-medium text-slate-400">
                            Frequência livre
                          </span>
                        )}

                        <span className="inline-flex items-center gap-1 text-[11px] font-bold tracking-widest uppercase text-green-950">
                          Inscrever
                          <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GENERAL SKILLS & PERSONAL DEVELOPMENT */}
      <section className="py-24 bg-white border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-7">
              <h2 className="text-xs font-bold tracking-[0.2em] uppercase text-green-900 mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-green-900"></span>
                Competências Gerais
              </h2>
              <h3 className="text-3xl font-extrabold text-slate-900 mb-6">
                O que desenvolves em <span className="font-serif italic text-green-900 font-medium">cada aula.</span>
              </h3>
              <div className="space-y-4">
                {GENERAL_SKILLS.technical.map((skill, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={18} className="text-green-800 flex-shrink-0 mt-0.5" />
                    <span className="text-sm md:text-base text-slate-700 font-light leading-relaxed">
                      {skill}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 bg-slate-50 p-8 md:p-10 rounded-2xl border border-slate-100">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-green-900 block mb-3">
                Domínio Pessoal
              </span>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                Muito mais do que tocar um instrumento.
              </h4>
              <p className="text-sm text-slate-600 font-light leading-relaxed mb-6">
                A prática musical regular fortalece competências essenciais para o crescimento académico,
                profissional e pessoal de cada aluno.
              </p>
              <div className="flex flex-wrap gap-2">
                {GENERAL_SKILLS.personal.map((trait) => (
                  <span
                    key={trait}
                    className="px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-slate-700"
                  >
                    {trait}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="bg-slate-950 py-24 text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-green-400 block mb-4">
            Pronto para começar?
          </span>
          <h3 className="text-3xl md:text-5xl font-extrabold leading-tight mb-6">
            Dá o primeiro passo e descobre <br className="hidden sm:block" />
            <span className="font-serif italic font-medium text-slate-300">o instrumento certo para ti.</span>
          </h3>
          <p className="text-slate-400 font-light max-w-2xl mx-auto mb-10 text-base md:text-lg leading-relaxed">
            Se tens dúvidas entre o regime curricular e o curso livre, fala connosco ou faz já a tua pré-inscrição.
            Ajudamos-te a encontrar o percurso ideal para a tua idade e objetivos.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/#contactos"
              className="px-8 py-4 rounded-lg bg-green-900 hover:bg-green-800 text-white text-xs font-bold tracking-[0.2em] uppercase transition-all flex items-center gap-3 shadow-lg"
            >
              Fazer Inscrição
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/"
              className="px-8 py-4 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-xs font-bold tracking-[0.2em] uppercase transition-all"
            >
              Voltar à Página Inicial
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
}