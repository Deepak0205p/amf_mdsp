'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, X, Clock, Monitor } from 'lucide-react';

export function CinematicVideo() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="py-24 md:py-32 bg-[#09090b] border-t border-[#27272a]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8">
        <div className="mb-12 text-center max-w-3xl mx-auto">
			
          <h2 className="heading-1 font-medium tracking-tight uppercase text-[#fafafa]">
            EXPERIENCE OUR REEL
          </h2>
        </div>

        {/* Video Stage */}
        <motion.div
          whileHover="hover"
          onClick={() => setIsVideoOpen(true)}
          className="group relative w-full aspect-video border border-[#27272a] hover:border-[#fafafa] transition-colors cursor-pointer overflow-hidden bg-[#18181b]"
        >
          {/* Thumbnail Image */}
          <Image
            src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1600&auto=format&fit=crop"
            alt="Agency Showreel"
            fill
            sizes="(max-width: 1400px) 100vw, 1400px"
            className="object-cover grayscale group-hover:scale-105 transition-transform duration-700 ease-out opacity-60"
            priority
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-[#09090b]/40" />

          {/* Center Play Button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 bg-[#fafafa] text-[#09090b] flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
              <Play className="w-6 h-6 ml-1 fill-current" />
            </div>
            <span className="metadata-label text-[#fafafa] font-bold tracking-widest">
              WATCH SHOWREEL (1:30)
            </span>
          </div>

          {/* Bottom Row */}
          <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] font-mono text-[#a1a1aa]">
            <span className="uppercase">R   E   E   L</span>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> 1:30</span>
              <span className="flex items-center gap-1"><Monitor className="w-3 h-3" /> 4K</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Video Modal */}
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] bg-[#09090b]/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-10"
            onClick={() => setIsVideoOpen(false)}
          >
            <div className="relative w-full max-w-5xl aspect-video bg-[#09090b] border border-[#27272a]">
              <iframe
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="Agency Showreel"
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 p-2 text-[#fafafa]"
              aria-label="Close video"
            >
              <X className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
