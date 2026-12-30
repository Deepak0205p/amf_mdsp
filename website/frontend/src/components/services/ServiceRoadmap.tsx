import React from 'react';
import fs from 'node:fs';
import path from 'node:path';

interface ServiceRoadmapProps {
  slug: string;
}

function readDiagramSvg(variant: 'desktop' | 'mobile', slug: string): string | null {
  const safeSlug = slug.replace(/[^a-z0-9-]/gi, '');
  const filePath = path.join(
    process.cwd(),
    'src',
    'data',
    'diagrams',
    variant,
    `${safeSlug}.svg`
  );
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return null;
  }
}

export function ServiceRoadmap({ slug }: ServiceRoadmapProps) {
  const desktopSvg = readDiagramSvg('desktop', slug);
  const mobileSvg = readDiagramSvg('mobile', slug);

  if (!desktopSvg && !mobileSvg) return null;

  return (
    <div className="w-full font-montreal">
      {desktopSvg && (
        <div
          className="hidden md:block w-full max-w-[800px] mx-auto font-montreal [&>svg]:w-full [&>svg]:h-auto [&>svg]:block [&>svg_text]:font-montreal"
          dangerouslySetInnerHTML={{ __html: desktopSvg }}
        />
      )}
      {mobileSvg && (
        <div
          className="md:hidden w-full max-w-[420px] mx-auto font-montreal [&>svg]:w-full [&>svg]:h-auto [&>svg]:block [&>svg_text]:font-montreal"
          dangerouslySetInnerHTML={{ __html: mobileSvg }}
        />
      )}
    </div>
  );
}
