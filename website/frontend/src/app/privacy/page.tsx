import React from 'react';

export default function PrivacyPage() {
  return (
    <div className="pt-20 pb-16 max-w-4xl mx-auto px-5 sm:px-8 text-[#fafafa] font-mono text-xs space-y-6">
      <h1 className="text-2xl sm:text-3xl font-bold uppercase tracking-tight font-sans text-white mb-6">
        PRIVACY POLICY
      </h1>
      <p className="text-[#a1a1aa] leading-relaxed">
        Last updated: October 2026. Amber Flow Studio (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy and is committed to protecting your technical and commercial data.
      </p>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">1. Information We Collect</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          We collect client contact information, project scope specifications, and account authentication credentials strictly necessary for communication and project portal delivery.
        </p>
      </section>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">2. Security &amp; Encryption</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          All client sessions use encrypted HttpOnly JWT tokens and password hashing via bcrypt. We never sell, lease, or monetize client project information.
        </p>
      </section>

      <section className="space-y-2 border-t border-[#24262d] pt-4">
        <h2 className="text-sm font-bold uppercase text-white">3. Contact</h2>
        <p className="text-[#a1a1aa] leading-relaxed">
          For privacy inquiries or data removal, contact us at amberflow2026@gmail.com.
        </p>
      </section>
    </div>
  );
}
