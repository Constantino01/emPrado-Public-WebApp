import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function TopNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'A Instituição', path: '/#sobre' },
    { name: 'Cursos', path: '/#cursos' },
    { name: 'Galeria', path: '/#galeria' },
    { name: 'Contactos', path: '/#contactos' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled || mobileMenuOpen
          ? 'bg-white/95 backdrop-blur-md shadow-sm py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
        
        {/* LEFT: Zoomed horizontal logo without inflating navbar height */}
        <div className="flex-shrink-0">
          <Link to="/" onClick={closeMobileMenu} className="block">
            <img
              src="/images/logo.png"
              alt="Escola de Música da Vila de Prado"
              className={`origin-left transition-all duration-500 object-contain w-auto max-w-[200px] sm:max-w-[260px] md:max-w-[320px] ${
                isScrolled
                  ? 'h-12 md:h-14 scale-125 md:scale-[1.35]'
                  : 'h-16 md:h-20 scale-125 sm:scale-[1.4] md:scale-[1.6] drop-shadow-sm'
              }`}
            />
          </Link>
        </div>

        {/* RIGHT: Desktop Navigation (kept above scaled logo bounding box) */}
        <nav className="relative z-10 hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-[11px] font-bold tracking-[0.2em] uppercase transition-colors ${
                isScrolled
                  ? 'text-slate-600 hover:text-green-900'
                  : 'text-slate-900 hover:text-green-900 drop-shadow-sm'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/#contactos"
            className="px-6 py-2.5 rounded-lg text-xs font-semibold tracking-widest uppercase transition-all shadow-md bg-green-950 text-white hover:bg-green-900"
          >
            Inscrever
          </Link>
        </nav>

        {/* MOBILE MENU: Hamburger Button */}
        <button
          type="button"
          className={`relative z-10 lg:hidden p-2 rounded-lg transition-colors ${
            isScrolled || mobileMenuOpen
              ? 'text-slate-900'
              : 'text-slate-900 bg-white/80 backdrop-blur-md shadow-sm'
          }`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? (
            <X size={26} strokeWidth={1.5} />
          ) : (
            <Menu size={26} strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* MOBILE MENU: Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-slate-100 py-6 px-6 flex flex-col gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={closeMobileMenu}
              className="text-sm font-bold tracking-[0.2em] uppercase text-slate-800 hover:text-green-900"
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/#contactos"
            onClick={closeMobileMenu}
            className="text-center px-6 py-3 rounded-lg text-xs font-semibold tracking-widest uppercase bg-green-950 text-white hover:bg-green-900 transition-colors mt-2"
          >
            Inscrever
          </Link>
        </div>
      )}
    </header>
  );
}