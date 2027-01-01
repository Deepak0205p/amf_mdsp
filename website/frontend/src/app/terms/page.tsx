import React from 'react';
import type { Metadata } from 'next';
import { Footer } from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'Terms of Service — Amber Flow',
  description:
    'Commercial terms, IP ownership, confidentiality, and post-launch support guarantees for Amber Flow Studio engagements.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F8EEE8] text-[#333333] pt-24 sm:pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <span className="two26-tag mb-4 inline-block">Commercial Terms</span>
          <h1 className="font-nichrome text-4xl sm:text-6xl font-bold uppercase tracking-tight text-[#171717]">
            Terms of Service
          </h1>
          <p className="text-sm text-[#5C524B] mt-3 leading-relaxed">
            Last updated: October 2026. By engaging Amber Flow Studio for design, digital engineering, or custom software automations, you agree to the following commercial and legal stipulations.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-6 sm:p-10 space-y-6">
          <section className="space-y-2 pb-6 border-b border-[#171717]/[0.12]">
            <h2 className="font-nichrome text-xl font-bold uppercase text-[#171717]">1. Scope of Work &amp; Intellectual Property</h2>
            <p className="text-[15px] text-[#333333] leading-relaxed">
              All deliverable code, customized design layouts, and assets produced under a signed Master Services Agreement (MSA) or Statement of Work (SOW) become 100% client property upon final milestone settlement.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#171717]/[0.12]">
            <h2 className="font-nichrome text-xl font-bold uppercase text-[#171717]">2. Confidentiality &amp; Non-Disclosure</h2>
            <p className="text-[15px] text-[#333333] leading-relaxed">
              Both parties agree to treat proprietary business data, APIs, repository access keys, and customer information with strict enterprise confidentiality.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-nichrome text-xl font-bold uppercase text-[#171717]">3. Warranty &amp; Post-Launch Support</h2>
            <p className="text-[15px] text-[#333333] leading-relaxed">
              Every custom web and software build includes 30 days of post-deployment support to guarantee stability, SLA compliance, and bug-free production operations.
            </p>
          </section>
        </div>
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </div>
  );
}
