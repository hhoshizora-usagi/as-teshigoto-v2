import Nav from '@/sections/b/Nav';
import Hero from '@/sections/b/Hero';
import Marquee from '@/sections/b/Marquee';
import About from '@/sections/b/About';
import Works from '@/sections/b/Works';
import Services from '@/sections/b/Services';
import Studio from '@/sections/b/Studio';
import CTA from '@/sections/b/CTA';
import Footer from '@/sections/b/Footer';

export const VARIANT = 'b';

export default function App() {
  return (
    <div className="theme-b min-h-screen bg-canvas font-body text-ink">
      <Nav />
      <main>
        <Hero />
        <Marquee />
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
