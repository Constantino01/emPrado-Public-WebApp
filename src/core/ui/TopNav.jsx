import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function TopNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'A Instituição', path: '#sobre' },
    { name: 'Cursos', path: '#cursos' },
    { name: 'Galeria', path: '#galeria' },
    { name: 'Contactos', path: '#contactos' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LADO ESQUERDO: O Novo Logótipo Horizontal Ampliado */}
        <div className="flex-shrink-0 cursor-pointer">
          <a href="#home" className="block">
            <img 
              src="/images/logo3.png" 
              alt="Escola de Música da Vila de Prado" 
              className={`transition-all duration-500 object-contain w-auto max-w-[420px] md:max-w-[520px] ${
                isScrolled ? 'h-20 md:h-24' : 'h-32 md:h-36'
              }`}
            />
          </a>
        </div>

        {/* LADO DIREITO: Navegação Desktop */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path} 
              className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                isScrolled 
                  ? 'text-slate-600 hover:text-green-900' 
                  : 'text-slate-800 hover:text-green-700'
              }`}
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contactos"
            className={`px-6 py-2.5 rounded-full text-xs font-bold tracking-widest uppercase transition-all shadow-sm ${
              isScrolled 
                ? 'bg-green-900 text-white hover:bg-slate-900' 
                : 'bg-slate-900 text-white hover:bg-green-900 hover:shadow-md'
            }`}
          >
            Inscrever
          </a>
        </nav>

        {/* MENU MOBILE: Botão Hambúrguer */}
        <button 
          className="lg:hidden text-slate-900 p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* MENU MOBILE: Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-6 px-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.path} 
              onClick={() => setMobileMenuOpen(false)}
              className="text-sm font-bold tracking-[0.2em] uppercase text-slate-800 hover:text-green-900"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contactos"
            onClick={() => setMobileMenuOpen(false)}
            className="text-center px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase bg-green-900 text-white hover:bg-slate-900 transition-colors mt-4"
          >
            Inscrever
          </a>
        </div>
      )}
    </header>
  );
}