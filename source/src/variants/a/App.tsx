import Nav from '@/sections/a/Nav';
import Hero from '@/sections/a/Hero';
import About from '@/sections/a/About';
import Works from '@/sections/a/Works';
import Services from '@/sections/a/Services';
import Studio from '@/sections/a/Studio';
import CTA from '@/sections/a/CTA';
import Footer from '@/sections/a/Footer';

export const VARIANT = 'a';

export default function App() {
  return (
    <div className="theme-a min-h-screen bg-canvas font-body text-ink">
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
