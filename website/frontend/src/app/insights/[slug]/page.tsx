import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { articlesData } from '@/data/articles';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { ArrowLeft, Clock, Share2, Twitter, Linkedin, Terminal, Zap, Sparkles } from 'lucide-react';

interface ArticlePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return articlesData.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) return { title: 'Article Not Found | AMBER FLOW' };

  return {
    title: `${article.title} | AMBER FLOW`,
    description: article.summary,
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articlesData.find((a) => a.slug === slug);
  if (!article) {
    notFound();
  }

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Back Link */}
        <div>
          <Link href="/insights" className="inline-flex items-center gap-2 text-xs font-mono font-bold text-white hover:text-[#a1a1aa] transition-colors">
            <ArrowLeft className="w-4 h-4" /> BACK
          </Link>
        </div>

        {/* Article Header */}
        <ScrollReveal className="space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-foreground leading-[1.08] uppercase">
            {article.title}
          </h1>

          <p className="text-base sm:text-xl text-paper-400 leading-relaxed font-normal">
            {article.summary}
          </p>

          {/* Author & Meta bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#24262d]">
            <div className="flex items-center gap-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border border-white/20">
                <Image src={article.author.avatar} alt={article.author.name} fill className="object-cover" sizes="44px" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white tracking-tight">{article.author.name}</h4>
                <p className="text-xs font-mono text-[#a1a1aa]">{article.author.role}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-[#a1a1aa]">
              <span>{article.publishDate}</span>
            </div>
          </div>
        </ScrollReveal>

        {/* Hero Thumbnail Banner */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-[#24262d]">
          <Image src={article.thumbnail} alt={article.title} fill className="object-cover" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090b]/80 via-transparent to-transparent opacity-60" />
        </div>

        {/* Content Body */}
        <div className="p-8 sm:p-12 rounded-3xl bg-[#141519] border border-[#24262d] shadow-2xl space-y-6 text-foreground/80 text-base sm:text-lg leading-relaxed font-normal">
          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap items-center gap-2 pt-6 border-t border-[#24262d]">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-white mr-2">TAGS:</span>
          {article.tags.map((tag) => (
            <span key={tag} className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-[#24262d] text-xs font-mono font-semibold text-foreground/70">
              #{tag}
            </span>
          ))}
        </div>

        {/* Final Conversion Anchor */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

