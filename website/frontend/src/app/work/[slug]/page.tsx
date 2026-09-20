import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { projectsData } from '@/data/projects';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Quote,
  Layers,
  Cpu,
  Code2,
  Terminal,
  Zap,
  Sparkles,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface CaseStudyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = projectsData.find((p) => p.slug === slug);
  if (!project) return { title: 'Case Study Not Found | AMBER FLOW' };

  return {
    title: `${project.title} — Case Study | AMBER FLOW`,
    description: project.description,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const projectIndex = projectsData.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) {
    notFound();
  }

  const project = projectsData[projectIndex];
  const nextProject = projectsData[(projectIndex + 1) % projectsData.length];

  return (
    <div className="pt-28 pb-16 relative bg-background overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-blue-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Case Study Hero */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            {project.tagline}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-paper-400 border-t border-[#24262d]">
            <div><strong className="text-white">CLIENT:</strong> {project.client}</div>
            <div><strong className="text-white">YEAR:</strong> {project.year}</div>
            <div><strong className="text-white">TIMELINE:</strong> 6 Weeks</div>
            <div><strong className="text-white">SCOPE:</strong> Strategy, UI/UX & WebGL Dev</div>
          </div>
        </ScrollReveal>

        {/* Hero Image Banner */}
        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-2xl border border-[#24262d] group">
          <Image src={project.thumbnail} alt={project.title} fill className="object-cover group-hover:scale-102 transition-transform duration-700" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08090b]/80 via-transparent to-transparent" />
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {project.metrics.map((m, idx) => (
            <div key={idx} className="p-8 rounded-3xl bg-[#141519] border border-[#24262d] hover:border-white/40 transition-all duration-300 text-center shadow-xl">
              <p className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">{m.value}</p>
              <p className="text-xs font-bold text-[#a1a1aa] mt-2 uppercase tracking-wider">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Narrative (Left 8 Cols) */}
          <div className="lg:col-span-8 space-y-8">
            <div className="p-7 sm:p-8 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
                01 PROJECT OVERVIEW
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">The Brief & Vision</h2>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">{project.overview}</p>
            </div>

            <div className="p-7 sm:p-8 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
                02 THE CHALLENGE
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Obstacles to Overcome</h2>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">{project.challenge}</p>
            </div>

            <div className="p-7 sm:p-8 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
                03 STRATEGY & SOLUTION
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Engineering Success</h2>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">{project.strategy}</p>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">{project.solution}</p>
            </div>

            {/* Results Checklist */}
            <div className="p-7 sm:p-8 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                04 MEASURABLE RESULTS
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Business Impact</h2>
              <div className="space-y-3 pt-2">
                {project.results.map((res, idx) => (
                  <div key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-foreground/90 font-semibold p-4 rounded-2xl bg-white/[0.03] border border-[#24262d]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Tech & Testimonial (Right 4 Cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 rounded-3xl bg-[#141519] border border-[#24262d] space-y-4">
              <h3 className="text-base font-extrabold text-white tracking-tight">Technologies & Tools</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span key={tech} className="px-3 py-1.5 rounded-xl bg-white/[0.04] border border-[#24262d] text-xs font-mono font-semibold text-foreground/80">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.testimonial && (
              <div className="p-7 rounded-3xl bg-[#141519] border border-white/20 relative space-y-4 shadow-xl">
                <Quote className="w-8 h-8 text-white/40" />
                <p className="text-xs sm:text-sm italic text-white leading-relaxed">"{project.testimonial.quote}"</p>
                <div className="pt-3 border-t border-[#24262d]">
                  <p className="text-xs font-extrabold text-white">{project.testimonial.author}</p>
                  <p className="text-[11px] font-mono text-[#a1a1aa]">{project.testimonial.role}, {project.testimonial.company}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Media Gallery */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/20 bg-white/[0.05] text-white">
              INTERFACE GALLERY
            </span>
            <h2 className="text-3xl font-extrabold text-white tracking-tight uppercase">
              Visual Craft Showcase
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {project.gallery.map((g, idx) => (
              <div key={idx} className={`relative rounded-3xl p-8 bg-gradient-to-tr ${g.colorGrad} border border-[#24262d] flex items-end min-h-[340px] shadow-2xl overflow-hidden group`}>
                {g.image && (
                  <>
                    <Image
                      src={g.image}
                      alt={g.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-70 group-hover:opacity-85"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                  </>
                )}
                <div className="relative z-10 space-y-2">
                  <span className="text-[9px] font-mono font-bold px-2.5 py-1 rounded bg-black/70 backdrop-blur-md border border-white/20 text-white uppercase">{g.aspectRatio}</span>
                  <h4 className="text-xl font-bold text-white tracking-tight">{g.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next Case Study Bar */}
        <div className="p-8 sm:p-10 rounded-3xl bg-[#141519] border border-[#24262d] flex flex-col sm:flex-row items-center justify-between gap-6 shadow-2xl">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#a1a1aa] uppercase tracking-wider block">NEXT CASE STUDY</span>
            <h3 className="text-2xl font-black text-white">{nextProject.title}</h3>
          </div>
          <Button href={`/work/${nextProject.slug}`} variant="primary" size="lg">
            View Next Case Study <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        {/* Global Conversion Anchor */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

