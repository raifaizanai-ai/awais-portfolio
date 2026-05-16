import type { Metadata } from 'next';
import { BlogPage } from '@/components/pages/BlogPage';

export const metadata: Metadata = {
  title: 'SEO, Outreach & Monetization Blog | Muhammad Awais Tanveer',
  description: 'Actionable SEO strategies, outreach playbooks, link building guides, and monetization insights from Muhammad Awais Tanveer — Head of SEO at Growth Roar.',
  openGraph: {
    title: 'SEO, Outreach & Monetization Blog | Muhammad Awais Tanveer',
    description: 'Actionable SEO strategies, outreach playbooks, link building guides, and monetization insights from Muhammad Awais Tanveer.',
    url: 'https://awais.com/blog',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SEO, Outreach & Monetization Blog | Muhammad Awais Tanveer',
    description: 'Actionable SEO strategies, outreach playbooks, link building guides, and monetization insights from Muhammad Awais Tanveer.',
  },
};

export default function Blog() {
  return <BlogPage />;
}
