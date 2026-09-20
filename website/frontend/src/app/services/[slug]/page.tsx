import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { servicesData } from '@/data/services';
import { projectsData } from '@/data/projects';
import { ScrollReveal } from '@/components/scrollytelling/ScrollReveal';
import { Button } from '@/components/ui/Button';
import { FinalCTA } from '@/components/home/FinalCTA';
// Animated tech stack showcase
import { TechStackShowcase } from '@/components/services/TechStackShowcase';
import { ServiceFAQ } from '@/components/services/ServiceFAQ';
import {
  CheckCircle2,
  ArrowRight,
  HelpCircle,
  Code2,
  Layers,
  Cpu,
  Palette,
  Terminal,
  Zap,
  Sparkles,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';

interface ServicePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);
  if (!service) return { title: 'Service Not Found | AMBER FLOW' };

  return {
    title: `${service.title} | AMBER FLOW`,
    description: service.tagline,
  };
}

export default async function IndividualServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Related projects
  const relatedProjects = projectsData.filter(
    (p) =>
      (service.category === 'BUILD' && (p.category === 'Websites' || p.category === 'Apps')) ||
      (service.category === 'AI' && p.category === 'AI Solutions') ||
      (service.category === 'CREATE' && (p.category === 'Branding' || p.category === 'UI/UX' || p.category === 'Video'))
  ).slice(0, 2);

  const categoryColor =
    service.category === 'BUILD'
      ? '#FF4D2E'
      : service.category === 'AI'
      ? '#06B6D4'
      : '#10B981';

  return (
    <div className="pt-28 pb-16 relative bg-[#08090b] ambient-glow-top overflow-hidden min-h-screen">
      {/* Blueprint Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />

      {/* Ambient Spotlight */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[850px] h-[450px] pointer-events-none rounded-full blur-[160px] opacity-25 bg-blue-900/10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Service Hero Header */}
        <ScrollReveal className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-tight text-foreground leading-[1.05] uppercase">
            {service.title}
          </h1>

          <p className="text-lg sm:text-2xl text-paper-400 max-w-3xl mx-auto leading-relaxed font-normal">
            {service.tagline}
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Button href="/start-project" variant="primary" size="lg">
              Book {service.title} <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button href="/work" variant="secondary" size="lg">
              Projects
            </Button>
          </div>
        </ScrollReveal>

        {/* Overview & Core Deliverables Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Strategic Overview (Vertically Centered) */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
            <div className="space-y-3">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Why Visionary Brands Partner With Us for {service.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#a1a1aa] leading-relaxed font-normal">
                {service.overview}
              </p>
            </div>
            
            <div className="relative overflow-hidden rounded-2xl bg-[#141519] border border-[#24262d] p-6 sm:p-7 transition-all duration-300 hover:border-white/20">
              {/* Subtle top specular border highlight */}
              <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              <div className="space-y-1.5 relative z-10">
                <span className="text-4xl sm:text-5xl font-mono font-bold tracking-tight text-white tabular-nums block">
                  {service.statsHighlight.metric}
                </span>
                <p className="text-[11px] font-mono tracking-widest text-[#a1a1aa] uppercase">
                  {service.statsHighlight.label}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Key Deliverables Grid */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-2xl bg-[#141519] border border-[#24262d] p-5 sm:p-6 space-y-4">
            {/* Top specular border highlight */}
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

            <div className="flex items-center justify-between pb-3 border-b border-[#24262d]">
              <h3 className="text-base sm:text-lg font-bold text-white tracking-wider uppercase">
                Expertise
              </h3>
             
            </div>

            <div className="divide-y divide-[#24262d]/60">
              {service.whatWeOffer.map((item, idx) => (
                <div 
                  key={idx} 
                  className="group py-3 first:pt-0 last:pb-0 transition-colors"
                >
                  <div className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#a1a1aa] group-hover:text-white transition-colors pt-0.5 tabular-nums">
                      0{idx + 1}
                    </span>
                    <div className="space-y-0.5 flex-1">
                      <h4 className="text-sm font-semibold text-white tracking-tight group-hover:text-white transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#a1a1aa] leading-relaxed font-normal">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Execution Step-by-Step */}
        <div className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
              W o r k f l o w
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {service.processSteps.map((step, idx) => (
              <div
                key={step.step}
                className="group p-5 rounded-2xl bg-[#141519] border border-[#24262d] hover:border-white/40 transition-all duration-300 space-y-3 relative overflow-hidden"
              >
                
                <h3 className="text-sm font-bold text-white group-hover:text-white/80 transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed font-normal">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Technologies & Tools Showcase */}
        <TechStackShowcase technologies={service.technologies} />

        {/* Related Case Studies */}
        {relatedProjects.length > 0 && (
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
                  Related Case Studies
                </h2>
              </div>
              <Button href="/work" variant="secondary" size="sm">
                All Case Studies <ArrowRight className="w-3.5 h-3.5 ml-1" />
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedProjects.map((p) => (
                <div key={p.slug} className="group p-6 rounded-2xl bg-[#141519] border border-[#24262d] hover:border-white/40 transition-all duration-300 space-y-4 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-bold text-white">{p.client}</span>
                      <span className="text-[10px] font-mono text-foreground/40">{p.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white group-hover:text-white/80 transition-colors">{p.title}</h3>
                    <p className="text-xs text-[#a1a1aa] leading-relaxed line-clamp-2">{p.description}</p>
                  </div>

                  <div className="pt-4 border-t border-[#24262d] flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-emerald-400">{p.metrics[0]?.value}</span>
                    <Link href={`/work/${p.slug}`} className="inline-flex items-center gap-1 text-xs font-bold text-white hover:text-[#a1a1aa] transition-colors">
                      View Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* FAQs */}
        <ServiceFAQ faqs={service.faqs} />

        {/* Final Conversion CTA */}
        <div className="pt-6">
          <FinalCTA />
        </div>

      </div>
    </div>
  );
}

