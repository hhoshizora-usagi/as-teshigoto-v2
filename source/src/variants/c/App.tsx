import Nav from '@/sections/c/Nav';
import Hero from '@/sections/c/Hero';
import About from '@/sections/c/About';
import Works from '@/sections/c/Works';
import Services from '@/sections/c/Services';
import Studio from '@/sections/c/Studio';
import CTA from '@/sections/c/CTA';
import Footer from '@/sections/c/Footer';

export const VARIANT = 'c';

export default function App() {
  return (
    <div className="theme-c min-h-screen bg-canvas font-body text-ink">
      <Nav />
      <main>
        <Hero />
        <About />
        <Works />
        <Services />
        <Studio />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
