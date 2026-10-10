import { Outlet } from 'react-router-dom';
import TopNav from '../ui/TopNav';
import Footer from '../ui/Footer';

// O "export default" aqui é o que resolve o teu erro!
export default function PublicLayout() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <TopNav />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer /> {/* Injetas o Footer aqui no fundo */}
    </div>
  );
}