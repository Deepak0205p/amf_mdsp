import React from 'react';
import { Footer } from '@/components/layout/Navbar';

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#F8EEE8] text-[#333333] pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
        <div>
          <span className="two26-tag mb-4 inline-block">Legal &amp; Governance</span>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#333333]">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#333333]/75 mt-3 leading-relaxed">
            Last updated: October 2026. Amber Flow Studio (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting your technical and commercial data.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#171717]/[0.12] rounded-3xl p-6 sm:p-10 space-y-6">
          <section className="space-y-2 pb-6 border-b border-[#171717]/[0.12]">
            <h2 className="text-xl font-bold uppercase text-[#333333]">1. Information We Collect</h2>
            <p className="text-sm text-[#333333]/80 leading-relaxed">
              We collect client contact information, project scope specifications, onboarding requirements, and account authentication credentials strictly necessary for communication, legal contracting, and project portal delivery.
            </p>
          </section>

          <section className="space-y-2 pb-6 border-b border-[#171717]/[0.12]">
            <h2 className="text-xl font-bold uppercase text-[#333333]">2. Security &amp; Encryption</h2>
            <p className="text-sm text-[#333333]/80 leading-relaxed">
              All client and team sessions use encrypted HttpOnly JWT tokens, SHA-256 contract integrity digests, and password hashing via bcrypt. We never sell, lease, or monetize client project information.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-xl font-bold uppercase text-[#333333]">3. Contact &amp; Data Requests</h2>
            <p className="text-sm text-[#333333]/80 leading-relaxed">
              For privacy inquiries, audit exports, or data removal requests, contact our studio operations desk at{' '}
              <a href="mailto:hello@amberflow.space" className="text-[#C83E00] font-semibold underline">
                hello@amberflow.space
              </a>
              .
            </p>
          </section>
        </div>
      </div>
      <div className="mt-20">
        <Footer />
      </div>
    </main>
  );
}
