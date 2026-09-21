import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { NavSection } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Directory } from './components/Directory';
import { LatestWriting } from './components/LatestWriting';
import { QuotesSection } from './components/QuotesSection';
import { ContactBand } from './components/ContactBand';
import { AboutSection } from './components/AboutSection';
import { BookSection } from './components/BookSection';
import { ArticlesSection } from './components/ArticlesSection';
import { VideosSection } from './components/VideosSection';
import { MarketplaceSection } from './components/MarketplaceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const pathBySection: Record<NavSection, string> = {
  home: '/',
  about: '/about',
  book: '/book',
  articles: '/articles',
  videos: '/videos',
  marketplace: '/marketplace',
  contact: '/contact',
};

const sectionByPath: Record<string, NavSection> = Object.fromEntries(
  Object.entries(pathBySection).map(([section, path]) => [path, section as NavSection])
);

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('home');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    setActiveSection(sectionByPath[location.pathname] ?? 'home');
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  const handleNavigate = (section: NavSection) => {
    setActiveSection(section);
    navigate(pathBySection[section]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero
                  onExploreBook={() => handleNavigate('book')}
                  onReadArticles={() => handleNavigate('articles')}
                />
                <Directory onNavigate={handleNavigate} />
                <LatestWriting onNavigate={handleNavigate} />
                <QuotesSection />
                <ContactBand onNavigate={handleNavigate} />
              </>
            }
          />
          <Route path="/about" element={<AboutSection />} />
          <Route path="/book" element={<BookSection onNavigate={handleNavigate} />} />
          <Route path="/articles" element={<ArticlesSection />} />
          <Route path="/videos" element={<VideosSection />} />
          <Route path="/marketplace" element={<MarketplaceSection />} />
          <Route path="/contact" element={<ContactSection />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
