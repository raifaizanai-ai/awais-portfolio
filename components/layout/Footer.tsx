import Link from 'next/link';
import { Mail, Zap, ArrowUpRight } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/Icons';

const footerLinks = {
  Pages: [
    { label: 'Home', href: '/' },
    { label: 'Ecosystem', href: '/ecosystem' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
  Services: [
    { label: 'SEO Strategy', href: '/ecosystem' },
    { label: 'Outreach Campaigns', href: '/ecosystem' },
    { label: 'Link Building', href: '/ecosystem' },
    { label: 'Guest Posting', href: '/ecosystem' },
    { label: 'Web Monetization', href: '/ecosystem' },
    { label: 'App Monetization', href: '/ecosystem' },
  ],
};

export function Footer() {
  return (
    <footer className="relative border-t border-white/8 bg-[#050810]">
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#10b981] to-[#06b6d4] flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <span
                className="text-xl font-bold gradient-text-static"
                style={{ fontFamily: 'var(--font-space-grotesk)' }}
              >
                Muhammad Awais Tanveer
              </span>
            </Link>
            <p className="text-[#6b7280] leading-relaxed max-w-xs mb-6">
              Outreach Manager & Head of SEO at Growth Roar. Building authority,
              rankings, and revenue through SEO-led growth systems.
            </p>
            <div className="flex gap-3">
              <a
                href="https://www.linkedin.com/in/awais-tanveer"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Muhammad Awais Tanveer on LinkedIn"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-[#10b981] hover:border-[#10b981]/30 transition-colors border border-white/8"
              >
                <LinkedInIcon size={18} />
              </a>
              <a
                href="mailto:hello@awais.com"
                aria-label="Email Muhammad Awais Tanveer"
                className="w-10 h-10 glass rounded-lg flex items-center justify-center text-[#9ca3af] hover:text-[#10b981] hover:border-[#10b981]/30 transition-colors border border-white/8"
              >
                <Mail size={18} />
              </a>
            </div>
          </div>

          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <h4
                className="text-xs font-semibold tracking-widest uppercase text-[#6b7280] mb-4"
                style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                {group}
              </h4>
              <ul className="space-y-2">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-sm text-[#9ca3af] hover:text-white transition-colors flex items-center gap-1 group"
                    >
                      {label}
                      <ArrowUpRight
                        size={12}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-[#6b7280]">
            © {new Date().getFullYear()} Muhammad Awais Tanveer. All rights reserved.
          </p>
          <p
            className="text-xs text-[#6b7280]"
            style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
          >
            Outreach Manager & Head of SEO · Growth Roar
          </p>
        </div>
      </div>
    </footer>
  );
}
