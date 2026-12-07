import { FloatingDock } from '@/components/layout/FloatingDock';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { Booking } from '@/components/sections/Booking';
import { Hero } from '@/components/sections/Hero';
import { Packages } from '@/components/sections/Packages';
import { InstagramFeed } from '@/components/sections/InstagramFeed';
import { Manifesto } from '@/components/sections/Manifesto';
import { Portfolio } from '@/components/sections/Portfolio';
import { Services } from '@/components/sections/Services';
import { Testimonials } from '@/components/sections/Testimonials';
import { Traditions } from '@/components/sections/Traditions';
import { getInstagramFeed } from '@/lib/instagram';

export default async function HomePage() {
  const instagram = await getInstagramFeed();

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Manifesto />
        <Portfolio />
        <Traditions />
        <Services />
        <Packages />
        <InstagramFeed feed={instagram} />
        <Testimonials />
        <Booking />
      </main>
      <Footer />
      <FloatingDock />
    </>
  );
}
