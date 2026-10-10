export default function Footer() {
  const footerLinks = [
    { name: 'HOME', path: '#home' },
    { name: 'ACADEMIA', path: '#sobre' },
    { name: 'CURSOS', path: '#cursos' },
    { name: 'GALERIA', path: '#galeria' },
    { name: 'CONTACTOS', path: '#contactos' },
  ];

  return (
    <footer className="bg-slate-950 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* SECÇÃO PRINCIPAL DO RODAPÉ */}
        <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-12">
          
          {/* Lado Esquerdo: Logótipo Premium (Versão Escura) */}
          <div className="flex-shrink-0 text-center md:text-left cursor-pointer group">
            <a href="#home" className="block">
              <div className="text-2xl md:text-3xl font-bold leading-none tracking-widest text-white">
                SCHOOL
                <span className="font-serif italic text-green-500">API</span>
                
                <span className="block text-[9px] md:text-[10px] font-sans font-medium tracking-[0.3em] uppercase mt-1.5 text-slate-500 group-hover:text-green-400 transition-colors">
                  Academia de Música
                </span>
              </div>
            </a>
          </div>

          {/* Lado Direito: Navegação */}
          <nav className="flex flex-wrap justify-center md:justify-end gap-6 md:gap-10">
            {footerLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.path} 
                className="text-[11px] font-bold tracking-[0.2em] uppercase text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

        </div>

        {/* SECÇÃO INFERIOR: Direitos de Autor e Créditos */}
        <div className="mt-20 pt-8 border-t border-slate-800/50 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <p className="text-[10px] font-medium tracking-widest text-slate-500 uppercase">
            &copy; 2026 Escola de Música da Vila do Prado.
          </p>
          <p className="text-[10px] font-medium tracking-widest text-slate-600 uppercase">
            Todos os direitos reservados.
          </p>
        </div>

      </div>
    </footer>
  );
}