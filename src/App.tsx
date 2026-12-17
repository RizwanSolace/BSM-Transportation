import { useScrollMotion } from '@/hooks/useScrollMotion';
import { Route, Routes } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Services from '@/pages/Services';
import About from '@/pages/About';
import Quote from '@/pages/Quote';
import ScrollToTop from '@/components/ScrollToTop';
import { useTheme } from '@/hooks/useTheme';

export default function App() {
  useScrollMotion();
  const { dark, toggle } = useTheme();

  return (
    <div className="flex min-h-screen flex-col">
      <ScrollToTop />
      <Header dark={dark} onToggleTheme={toggle} />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<Services />} />
          <Route path="/about" element={<About />} />
          <Route path="/quote" element={<Quote />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

