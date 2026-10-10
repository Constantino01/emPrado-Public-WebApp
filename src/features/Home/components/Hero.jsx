import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      
      {/* 1. Imagem de Fundo (Sem a "Neblina" global) */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{ 
          backgroundImage: 'url("images/Hero/Ponte_de_Prado_(4).JPG")' 
        }}
      ></div>
      
      {/* 2. Gradiente Profissional (Apenas para garantir leitura, sem lavar a imagem) */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/90 via-white/70 to-slate-50/90"></div>

      {/* 3. Conteúdo Principal Centrado */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full pt-24 flex flex-col items-center text-center">
        
        {/* Badge mais elegante, menos "botão" */}
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border-b border-green-800/30 text-green-900 text-xs font-bold tracking-[0.2em] uppercase">
          <span className="flex h-1.5 w-1.5 rounded-full bg-green-700 animate-pulse"></span>
          Inscrições Abertas  
        </div>

        {/* Slogan Principal - Tipografia Mista (Sans + Serif) para aspeto editorial */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
          Escola de Música  <br className="hidden md:block" />
          {/* font-serif dá o toque clássico musical, text-green-900 é um verde profundo e rico */}
          <span className="font-serif font-medium italic text-green-900">
            Da Vila Do Prado
          </span>
        </h1>

        {/* Subtítulo mais leve e refinado */}
        <p className="text-lg md:text-xl text-slate-700 leading-relaxed max-w-2xl font-light mb-12">
          Deixa que a música faça parte da tua vida e realiza o teu sonho…
        </p>

        {/* Botões de Ação - Mais finos, elegantes e modernos */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link 
            to="/inscricoes" 
            // Verde muito escuro (quase preto), cantos menos arredondados para seriedade
            className="group flex justify-center items-center gap-3 px-8 py-4 bg-green-950 text-white rounded-lg font-semibold text-sm tracking-widest uppercase hover:bg-green-900 transition-all shadow-xl"
          >
            Quero Inscrever-me
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            to="/cursos" 
            // Botão transparente minimalista
            className="flex justify-center items-center px-8 py-4 bg-transparent text-slate-900 border border-slate-300 rounded-lg font-semibold text-sm tracking-widest uppercase hover:border-slate-900 transition-all"
          >
            Explorar Cursos
          </Link>
        </div>
        
      </div>
    </section>
  );
}