import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Services from '@/components/sections/Services';
import Benefits from '@/components/sections/Benefits';
import Testimonials from '@/components/sections/Testimonials';
import Process from '@/components/sections/Process';
import CtaBanner from '@/components/sections/CtaBanner';

export const dynamic = 'force-static';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Benefits />
        <Testimonials />
        <Process />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
