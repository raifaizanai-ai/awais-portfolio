import type { Metadata } from 'next';
import { EcosystemPage } from '@/components/pages/EcosystemPage';

export const metadata: Metadata = {
  title: 'SEO & Outreach Services | Muhammad Awais Tanveer',
  description: 'Explore SEO strategy, outreach, link building services, guest posting services, and web or app monetization by Muhammad Awais Tanveer — Head of SEO at Growth Roar.',
  openGraph: {
    title: 'SEO & Outreach Services | Muhammad Awais Tanveer',
    description: 'Full-service SEO, outreach, link building, guest posting, and monetization — all under one roof.',
    url: 'https://awais.com/ecosystem',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO & Outreach Services | Muhammad Awais Tanveer',
    description: 'Full-service SEO, outreach, link building, guest posting, and monetization — all under one roof.',
  },
};

export default function Ecosystem() {
  return <EcosystemPage />;
}
