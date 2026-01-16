import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Services } from '@/components/sections/Services';
import { EventTypes } from '@/components/sections/EventTypes';
import { Packages } from '@/components/sections/Packages';
import { HowItWorks } from '@/components/sections/HowItWorks';
import { Gallery } from '@/components/sections/Gallery';
import { Testimonials } from '@/components/sections/Testimonials';
import { CTA } from '@/components/sections/CTA';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <EventTypes />
      <HowItWorks />
      <Packages />
      <Gallery />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
