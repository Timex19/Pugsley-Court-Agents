// React default import not required with the new JSX transform
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { LocationsPage } from './pages/LocationsPage';
import { LocationDetailPage } from './pages/LocationDetailPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { TermsPage } from './pages/TermsPage';
import { PrivacyPage } from './pages/PrivacyPage';
export function App() {
  return (
      <div className="min-h-screen bg-navy text-ivory font-sans selection:bg-gold selection:text-navy flex flex-col">
        <Header />
        <main className="flex-grow">
          {/* This file is legacy (Vite entry). Routing is handled by Next.js pages now. */}
          <HomePage />
        </main>
        <Footer />
      </div>);

}