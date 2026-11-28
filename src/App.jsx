import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';

// O Layout Base (Garante que a TopNav e Footer aparecem em todo o lado)
import PublicLayout from './core/layout/PublicLayout';

// Os "Indexes" e Páginas de cada secção da arquitetura
import HomeIndex from './features/Home/HomeIndex';
import CoursesPage from './features/Courses/CoursesPage'; // <-- A nova página detalhada!
import MediaIndex from './features/Media/MediaIndex';

// Pequeno componente para garantir que ao mudar de página o ecrã sobe para o topo
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Se não houver um #hash (ex: #contactos), sobe para o topo da página
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* O PublicLayout é a "moldura". Tudo o que está cá dentro vai aparecer no <Outlet /> */}
        <Route path="/" element={<PublicLayout />}>
          
          {/* A rota 'index' indica que o HomeIndex carrega no caminho base (/) */}
          <Route index element={<HomeIndex />} />
          
          {/* As páginas dedicadas */}
          <Route path="cursos" element={<CoursesPage />} />
          <Route path="galeria" element={<MediaIndex />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}