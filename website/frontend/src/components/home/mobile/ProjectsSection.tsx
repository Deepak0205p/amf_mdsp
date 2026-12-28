'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { projectsData } from '@/data/projects';
import styles from '@/components/home/home.module.css';

function coverStyle(id: string) {
  const palettes: Record<string, string> = {
    apexflow: 'linear-gradient(155deg, #141414 0%, #2a1206 55%, #FF5400 160%)',
    'kuro-ai': 'linear-gradient(155deg, #0d0d0d 0%, #3d1503 60%, #ff7a33 150%)',
    'veloce-mobile': 'linear-gradient(155deg, #1a0f0a 0%, #241013 55%, #F0E3DA 190%)',
    'luxe-commerce': 'linear-gradient(155deg, #101010 0%, #33200f 65%, #FF5400 175%)',
  };
  return palettes[id] ?? 'linear-gradient(155deg, #141414 0%, #FF5400 160%)';
}

function monogram(title: string) {
  return title
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('');
}

export function ProjectsSection() {
  const displayProjects = projectsData.slice(0, 4);

  return (
    <section aria-label="Featured projects" className="w-full bg-[#F8EEE8] px-4 py-16">
      <div className="mx-auto w-full max-w-lg">
        <div className="text-center">
          <p className={`${styles.eyebrow} text-[#333333]/75`}>Featured Projects</p>
          <h2 className={`${styles.displaySection} mt-3 text-[#333333]`}>
            Built With Precision
          </h2>
        </div>

        <div className="mt-10 flex flex-col gap-6">
          {displayProjects.map((project) => (
            <article
              key={project.id}
              className="flex w-full flex-col overflow-hidden rounded-3xl border border-[#171717]/[0.12] bg-[#FFFFFF]"
              aria-label={project.title}
            >
              <div
                className="relative h-[220px] w-full overflow-hidden"
                style={{ backgroundColor: '#101010' }}
              >
                <div
                  className={styles.projectCover}
                  style={{ background: coverStyle(project.id) }}
                >
                  <div className={styles.coverGrid} aria-hidden="true" />
                  <span className={styles.coverMonogram} aria-hidden="true">
                    {monogram(project.title)}
                  </span>
                </div>

                <span className="absolute left-3.5 top-3.5 z-10 rounded-full bg-black/60 px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#F0E3DA] backdrop-blur-sm">
                  {project.year}
                </span>
              </div>

              <div className="flex items-center gap-3.5 p-4">
                <span className={`${styles.logoChip} !h-11 !w-11 shrink-0`} aria-hidden="true">
                  {monogram(project.title)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-bold text-[#333333]">{project.title}</h3>
                  <p className="mt-0.5 truncate text-xs font-medium uppercase tracking-wide text-[#C83E00]">
                    {project.category}
                  </p>
                </div>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#171717]/[0.24] text-[#333333]"
                  aria-hidden="true"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="text-3xl font-black uppercase leading-none tracking-tight text-[#C83E00]">
            Built with precision
          </p>
          <Link
            href="/work"
            className="flex min-h-[48px] w-full max-w-xs items-center justify-between rounded-full bg-black py-1.5 pl-6 pr-1.5 text-sm font-medium text-[#F0E3DA] active:scale-[0.98]"
          >
            <span>See all projects</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FF5400] text-[#FFFFFF]">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
