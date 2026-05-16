import { Hero } from '@/components/sections/Hero';
import { ClientMarquee } from '@/components/sections/ClientMarquee';
import { BigTextMarquee } from '@/components/sections/BigTextMarquee';
import { About } from '@/components/sections/About';
import { Expertise } from '@/components/sections/Expertise';
import { SEOSystem } from '@/components/sections/SEOSystem';
import { SEODashboard } from '@/components/sections/SEODashboard';
import { OutreachProcess } from '@/components/sections/OutreachProcess';
import { LinkNetwork } from '@/components/sections/LinkNetwork';
import { Monetization } from '@/components/sections/Monetization';
import { GrowthRoar } from '@/components/sections/GrowthRoar';
import { Results } from '@/components/sections/Results';
import { Testimonials } from '@/components/sections/Testimonials';
import { FAQSection } from '@/components/sections/FAQSection';
import { EcosystemPreview } from '@/components/sections/EcosystemPreview';
import { BlogPreview } from '@/components/sections/BlogPreview';
import { LampCTA } from '@/components/sections/LampCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <ClientMarquee />
      <BigTextMarquee />
      <About />
      <Expertise />
      <SEOSystem />
      <SEODashboard />
      <OutreachProcess />
      <LinkNetwork />
      <Monetization />
      <GrowthRoar />
      <Results />
      <Testimonials />
      <FAQSection />
      <EcosystemPreview />
      <BlogPreview />
      <LampCTA />
    </>
  );
}
