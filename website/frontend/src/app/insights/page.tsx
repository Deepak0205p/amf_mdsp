'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { articlesData } from '@/data/articles';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import { ArrowUpRight, Clock, User, Tag, Sparkles, Terminal, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Articles');

  const categories = [
    'All Articles',
    'AI',
    'Design',
    'Development',
    'Marketing',
    'Business',
    'Industry',
  ];

  const filteredArticles =
    selectedCategory === 'All Articles'
      ? articlesData
      : articlesData.filter((a) => a.category === selectedCategory);

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlights */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Header */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            LEADING THE DIALOGUE on <br />
            <span className="text-white underline decoration-white/30 underline-offset-8">
              AI & Motion
            </span>
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            Where emerging technology meets disciplined creative craft
          </p>
        </ScrollReveal>

        {/* Category Filters */}
        <ScrollReveal delay={0.15}>
          <div className="flex flex-wrap justify-center gap-2.5">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count = cat === 'All Articles' 
                ? articlesData.length 
                : articlesData.filter((a) => a.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="px-4 py-2.5 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 select-none flex items-center gap-2"
                  style={{
                    background: isActive ? '#141519' : 'rgba(255,255,255,0.03)',
                    border: isActive ? '1px solid rgba(255,255,255,0.4)' : '1px solid rgba(255,255,255,0.08)',
                    color: isActive ? '#FFFFFF' : 'rgba(255,255,255,0.6)',
                  }}
                >
                  <span>{cat}</span>
                  
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Articles Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            {filteredArticles.map((article) => (
              <motion.div
                key={article.slug}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="group relative rounded-3xl bg-[#141519] border border-[#24262d] hover:border-white/40 transition-all duration-500 shadow-2xl overflow-hidden flex flex-col justify-between"
                data-cursor="READ"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-[#24262d]">
                    <Image
                      src={article.thumbnail}
                      alt={article.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                    />
                    
                  </div>

                  <div className="p-6 space-y-4">
                    <div className="flex items-center gap-3 text-[11px] text-[#a1a1aa] font-mono">
                      <span>{article.publishDate}</span>                                         
                    </div>

                    <h3 className="text-xl font-extrabold text-white group-hover:text-white/80 transition-colors leading-snug tracking-tight">
                      {article.title}
                    </h3>

                    <p className="text-xs text-[#a1a1aa] leading-relaxed font-normal line-clamp-3">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-4 border-t border-[#24262d] flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-7 h-7 rounded-full overflow-hidden border border-white/20">
                      <Image src={article.author.avatar} alt={article.author.name} fill className="object-cover" sizes="28px" />
                    </div>
                    <span className="text-xs font-semibold text-white">{article.author.name}</span>
                  </div>

                  <Link href={`/insights/${article.slug}`} className="text-xs font-bold text-white hover:text-[#a1a1aa] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Final Conversion Anchor */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

