import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import AboutSection from './components/AboutSection';
import CoursesIndex from '../Courses/CoursesIndex';
import MediaIndex from '../Media/MediaIndex';
import ContactSection from './components/ContactSection'; 
import PartnersSection from './components/PartnersSection';
import SponsorsSection from './components/SponsorsSection';

export default function HomeIndex() {
  return (
    <div className="w-full bg-slate-50 min-h-screen">
      
      <div id="home">
        <Hero />
      </div>
      
      <TrustBanner />
      
      <div id="sobre">
        <AboutSection />
      </div>
      
      <div id="cursos">
        <CoursesIndex />
      </div>

      <div id="galeria">
        <MediaIndex />
      </div>

      {/* 2. Injetar os Contactos */}
      <div id="contactos">
        <ContactSection />
      </div>

      <div id="parceiros">
        <PartnersSection />
      </div>

      <div id="apoiadores">
        <SponsorsSection />
      </div>*/
      

    </div>
  );
}