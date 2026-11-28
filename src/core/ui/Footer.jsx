import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: 'Início', path: '/' },
    { name: 'A Instituição', path: '/#sobre' },
    { name: 'Cursos', path: '/#cursos' },
    { name: 'Galeria', path: '/#galeria' },
    { name: 'Contactos', path: '/#contactos' },
  ];

  return (
    <footer className="bg-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* MAIN FOOTER SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          
          {/* Left: Dark Editorial Brand Lockup */}
          <div className="flex-shrink-0 text-center md:text-left group">
            <Link to="/" className="block">
              <div className="text-xl md:text-2xl font-bold leading-none tracking-widest text-white uppercase">
                Escola de{' '}
                <span className="font-serif italic font-medium normal-case text-green-500">
                  Música
                </span>
                <span className="block text-[9px] md:text-[10px] font-sans font-medium tracking-[0.3em] uppercase mt-2 text-slate-400 group-hover:text-green-400 transition-colors">
                  Vila do Prado
                </span>
              </div>
            </Link>
          </div>

          {/* Right: Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-10"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

        </div>

        {/* BOTTOM SECTION: Copyright */}
        <div className="mt-20 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[10px] font-medium tracking-widest text-slate-500 uppercase">
            © {currentYear} Escola de Música da Vila do Prado.
          </p>
          <p className="text-[10px] font-medium tracking-widest text-slate-600 uppercase">
            Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}