import React from 'react';

export default function TermsPage() {
  return (
    <div className="pt-20 pb-16 max-w-4xl mx-auto px-5 sm:px-8 text-[#fafafa] font-mono text-xs space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight font-sans text-white mb-6">
        TERMS OF SERVICE
      </h1>
      <p className="text-[#a1a1aa] leading-relaxed">
        Last updated: October 2026. By engaging Amber Flow Studio for design, digital engineering, or custom software automations, you agree to the following terms and commercial stipulations.
      </p>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">1. Scope of Work &amp; Ownership</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          All deliverable code, customized design layouts, and assets produced under client agreement become 100% client property upon final milestone settlement.
        </p>
      </section>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">2. Confidentiality</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          Both parties agree to treat business data, APIs, access keys, and customer information with strict enterprise confidentiality.
        </p>
      </section>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">3. Warranty &amp; Deployment</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          Every custom web build includes 30 days of post-deployment support to guarantee stability and bug-free production operations.
        </p>
      </section>
    </div>
  );
}
