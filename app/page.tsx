'use client';
import { useReveal } from '@/hooks/useReveal';
import Navbar         from '@/components/Navbar';
import Hero           from '@/components/Hero';
import Intro          from '@/components/Intro';
import Services       from '@/components/Services';
import WhyUs          from '@/components/WhyUs';
import Methodology    from '@/components/Methodology';
import Portfolio      from '@/components/Portfolio';
import Quotes         from '@/components/Quotes';
import CTA            from '@/components/CTA';
import Contact        from '@/components/Contact';
import Footer         from '@/components/Footer';
import WhatsAppFloat  from '@/components/WhatsAppFloat';
import { asset }      from '@/lib/asset';

export default function Home() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Intro />
        <Services />
        <WhyUs />
        <Methodology />
        <Portfolio />
        <Quotes />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />

      {/* Decoraciones laterales fijas */}
      <img src={asset('/assets/img/decorativo_izquierdo.png')} alt="" aria-hidden="true" className="deco-left" />
      <img src={asset('/assets/img/decorativo_derecho.png')}   alt="" aria-hidden="true" className="deco-right" />
    </>
  );
}
