import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center">
      
      {/* 1. Background image with boosted color vibrancy */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-100 saturate-150 contrast-105"
        style={{ 
          backgroundImage: 'url("/images/Hero/Ponte_de_Prado_(4).JPG")' 
        }}
      ></div>
      
      {/* 2. Lighter gradient overlay to let the boosted colors show through */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-white/55 via-white/25 to-slate-50/85"></div>

      {/* 3. Centered main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 w-full pt-24 flex flex-col items-center text-center">
        
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 border-b border-green-800/30 text-green-900 text-xs font-bold tracking-[0.2em] uppercase">
          <span className="flex h-1.5 w-1.5 rounded-full bg-green-700 animate-pulse"></span>
          Inscrições Abertas  
        </div>

        {/* Main Slogan - Mixed typography (Sans + Serif) */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight tracking-tight mb-6">
          Escola de Música <br className="hidden md:block" />
          <span className="font-serif font-medium italic text-green-900">
            Da Vila Do Prado
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-slate-800 leading-relaxed max-w-2xl font-normal mb-12">
          Deixa que a música faça parte da tua vida e realiza o teu sonho…
        </p>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
          <Link 
            to="/#contactos"
            onClick={(e) => handleSectionClick(e, 'contactos')}
            className="group flex justify-center items-center gap-3 px-8 py-4 bg-green-950 text-white rounded-lg font-semibold text-sm tracking-widest uppercase hover:bg-green-900 transition-all shadow-xl"
          >
            Quero Inscrever-me
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
          
          <Link 
            to="/cursos" 
            className="flex justify-center items-center px-8 py-4 bg-white/60 backdrop-blur-sm text-slate-900 border border-slate-400 rounded-lg font-semibold text-sm tracking-widest uppercase hover:bg-white/90 hover:border-slate-900 transition-all"
          >
            Explorar Cursos
          </Link>
        </div>
        
      </div>
    </section>
  );
}