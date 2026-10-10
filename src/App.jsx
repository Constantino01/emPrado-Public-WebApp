import { BrowserRouter, Routes, Route } from 'react-router-dom';

// O Layout Base (Garante que a TopNav e futuro Footer aparecem em todo o lado)
import PublicLayout from './core/layout/PublicLayout';

// Os "Indexes" de cada secção da arquitetura
import HomeIndex from './features/Home/HomeIndex';
import CoursesIndex from './features/Courses/CoursesIndex';
import MediaIndex from './features/Media/MediaIndex';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* O PublicLayout é a "moldura". Tudo o que está cá dentro vai aparecer no <Outlet /> */}
        <Route path="/" element={<PublicLayout />}>
          
          {/* A rota 'index' indica que o HomeIndex carrega no caminho base (/) */}
          <Route index element={<HomeIndex />} />
          
          {/* As páginas dedicadas */}
          <Route path="cursos" element={<CoursesIndex />} />
          <Route path="galeria" element={<MediaIndex />} />
          
        </Route>
      </Routes>
    </BrowserRouter>
  );
}