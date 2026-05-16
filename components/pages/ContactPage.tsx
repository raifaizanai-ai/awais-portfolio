'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2, ChevronDown } from 'lucide-react';
import { LinkedInIcon } from '@/components/ui/Icons';
import { FadeIn } from '@/components/ui/AnimatedText';
import { SparklesCore } from '@/components/ui/sparkles';

const services = [
  'SEO Strategy & Audit',
  'Outreach Campaign',
  'Link Building',
  'Guest Posting',
  'Web Monetization',
  'App Monetization',
  'Full Growth Package',
  'Other',
];

type FormData = {
  name: string;
  email: string;
  service: string;
  message: string;
};

export function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', service: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="min-h-screen pt-28 pb-20 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      {/* Sparkles background */}
      <div className="absolute inset-0 pointer-events-none opacity-40">
        <SparklesCore
          id="contact-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1.0}
          particleDensity={40}
          particleColor="#06b6d4"
          speed={0.3}
        />
      </div>
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-[#10b981]/8 blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-[#06b6d4]/8 blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <FadeIn>
            <span
              className="text-sm font-medium tracking-widest uppercase text-[#10b981]"
              style={{ fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              Let&apos;s Work Together
            </span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h1
              className="text-4xl sm:text-5xl font-bold mt-4 mb-4"
              style={{ fontFamily: 'var(--font-space-grotesk)' }}
            >
              Tell Me About <span className="gradient-text">Your Goals</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#9ca3af] max-w-lg mx-auto">
              Whether you need SEO strategy, link building, outreach campaigns, or monetization —
              describe your situation and Awais will tell you exactly how he can help.
            </p>
          </FadeIn>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left — Contact info */}
          <div className="lg:col-span-2 space-y-6">
            <FadeIn>
              <div className="glass rounded-2xl p-6 border border-white/8">
                <h3
                  className="text-base font-semibold text-white mb-5"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  Contact Details
                </h3>
                <div className="space-y-4">
                  <a
                    href="mailto:hello@awais.com"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#10b981]/10 flex items-center justify-center group-hover:bg-[#10b981]/20 transition-colors">
                      <Mail size={18} className="text-[#10b981]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#6b7280]">Email</p>
                      <p className="text-sm text-white group-hover:text-[#10b981] transition-colors">
                        hello@awais.com
                      </p>
                    </div>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/awais-tanveer"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Connect on LinkedIn"
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#06b6d4]/10 flex items-center justify-center group-hover:bg-[#06b6d4]/20 transition-colors">
                      <LinkedInIcon size={18} className="text-[#06b6d4]" />
                    </div>
                    <div>
                      <p className="text-xs text-[#6b7280]">LinkedIn</p>
                      <p className="text-sm text-white group-hover:text-[#06b6d4] transition-colors">
                        linkedin.com/in/awais-tanveer
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <div className="glass rounded-2xl p-6 border border-white/8">
                <h3
                  className="text-base font-semibold text-white mb-4"
                  style={{ fontFamily: 'var(--font-space-grotesk)' }}
                >
                  What to Expect
                </h3>
                <div className="space-y-3">
                  {[
                    { label: 'Response time', value: '< 4 hours weekdays' },
                    { label: 'Free strategy call', value: '30 min, no obligation' },
                    { label: 'Proposal delivery', value: '2–3 business days' },
                    { label: 'Project kickoff', value: 'Within 5 business days' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex items-center justify-between">
                      <span className="text-xs text-[#6b7280]">{label}</span>
                      <span className="text-xs text-[#10b981]" style={{ fontFamily: 'var(--font-jetbrains-mono)' }}>
                        {value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right — Form */}
          <FadeIn delay={0.15} className="lg:col-span-3">
            <div className="glass rounded-3xl p-8 border border-white/8 relative overflow-hidden">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center text-center py-12 gap-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, delay: 0.1 }}
                      className="w-20 h-20 rounded-full bg-[#10b981]/15 flex items-center justify-center"
                    >
                      <CheckCircle2 size={40} className="text-[#10b981]" />
                    </motion.div>
                    <div>
                      <h3
                        className="text-2xl font-bold text-white mb-2"
                        style={{ fontFamily: 'var(--font-space-grotesk)' }}
                      >
                        Message Sent!
                      </h3>
                      <p className="text-[#9ca3af]">
                        Awais will get back to you within 24 hours.
                      </p>
                    </div>
                    <button
                      onClick={() => { setSent(false); setForm({ name: '', email: '', service: '', message: '' }); }}
                      className="text-sm text-[#10b981] hover:underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="space-y-5"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <h3
                      className="text-lg font-semibold text-white mb-6"
                      style={{ fontFamily: 'var(--font-space-grotesk)' }}
                    >
                      Start the Conversation
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs text-[#6b7280] mb-1.5">Your Name</label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          required
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-[#4b5563] focus:outline-none focus:border-[#10b981]/50 text-sm transition-colors"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs text-[#6b7280] mb-1.5">Email Address</label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          required
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-[#4b5563] focus:outline-none focus:border-[#10b981]/50 text-sm transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className="block text-xs text-[#6b7280] mb-1.5">Service Inquiry</label>
                      <div className="relative">
                        <select
                          id="contact-service"
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white focus:outline-none focus:border-[#10b981]/50 text-sm transition-colors appearance-none bg-transparent"
                        >
                          <option value="" style={{ background: '#0d1117' }}>Select a service...</option>
                          {services.map((s) => (
                            <option key={s} value={s} style={{ background: '#0d1117' }}>{s}</option>
                          ))}
                        </select>
                        <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-[#6b7280] pointer-events-none" />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs text-[#6b7280] mb-1.5">Your Message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell Awais about your project, goals, and timeline..."
                        className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder-[#4b5563] focus:outline-none focus:border-[#10b981]/50 text-sm transition-colors resize-none"
                      />
                    </div>

                    <motion.button
                      type="submit"
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-[#10b981] to-[#06b6d4] text-white hover:shadow-xl hover:shadow-[#10b981]/25 transition-all flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                      {loading ? (
                        <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={16} />
                          Send Message
                        </>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
