import { useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import TrustedLogos from './sections/TrustedLogos';
import About from './sections/About';
import Services from './sections/Services';
import WhyUs from './sections/WhyUs';
import CaseStudies from './sections/CaseStudies';
import CTABanner from './sections/CTABanner';
import ContactForm from './sections/ContactForm';
import BlogPreview from './sections/BlogPreview';
import FAQ from './sections/FAQ';

function App() {
  useEffect(() => {
    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a[href^="#"]');
      if (link) {
        const href = link.getAttribute('href');
        if (href && href !== '#') {
          e.preventDefault();
          const element = document.querySelector(href);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }
    };
    
    document.addEventListener('click', handleAnchorClick);
    return () => document.removeEventListener('click', handleAnchorClick);
  }, []);

  return (
    <main className="min-h-screen w-full overflow-x-hidden">
      <Header />
      <Hero />
      <TrustedLogos />
      <About />
      <Services />
      <WhyUs />
      <CaseStudies />
      <CTABanner />
      <ContactForm />
      <BlogPreview />
      <FAQ />
      <Footer />
    </main>
  );
}

export default App;

