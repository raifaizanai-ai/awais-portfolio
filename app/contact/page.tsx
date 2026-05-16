import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';

export const metadata: Metadata = {
  title: 'Work With Awais | SEO, Outreach & Monetization Consulting',
  description: 'Ready to grow? Get in touch with Muhammad Awais Tanveer for SEO strategy, link building, outreach campaigns, guest posting, and web or app monetization.',
  openGraph: {
    title: 'Work With Muhammad Awais Tanveer | SEO & Outreach Expert',
    description: 'Ready to grow? Get in touch for SEO strategy, link building, outreach campaigns, and monetization consulting.',
    url: 'https://awais.com/contact',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Work With Muhammad Awais Tanveer | SEO & Outreach Expert',
    description: 'Ready to grow? Get in touch for SEO strategy, link building, outreach campaigns, and monetization consulting.',
  },
};

export default function Contact() {
  return <ContactPage />;
}
