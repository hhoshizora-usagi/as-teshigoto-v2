import Nav from '@/sections/Nav';
import Hero from '@/sections/Hero';
import About from '@/sections/About';
import Works from '@/sections/Works';
import Services from '@/sections/Services';
import Process from '@/sections/Process';
import Studio from '@/sections/Studio';
import CTA from '@/sections/CTA';
import Footer from '@/sections/Footer';

export const VARIANT = 'orig';

export default function App() {
  return (
    <div className="grain min-h-screen bg-canvas font-body">
      <Nav />
      <main>
        <Hero />
        <About />
        <Works />
        <Services />
        <Process />
        <Studio />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
