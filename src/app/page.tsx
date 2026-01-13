import Header from '@/components/layout/header';
import HeroSection from '@/components/sections/hero-section';
import ServicesSection from '@/components/sections/services-section';
import AboutSection from '@/components/sections/about-section';
import TeamSection from '@/components/sections/team-section';
import TestimonialsSection from '@/components/sections/testimonials-section';
import MapSection from '@/components/sections/map-section';
import Footer from '@/components/layout/footer';
import FaqSection from '@/components/sections/faq-section';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <TeamSection />
        <TestimonialsSection />
        <FaqSection />
        <MapSection />
      </main>
      <Footer />
    </div>
  );
}
