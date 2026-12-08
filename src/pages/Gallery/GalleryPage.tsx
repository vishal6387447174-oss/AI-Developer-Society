import React, { useState } from 'react';
import { X, Maximize2 } from 'lucide-react';
import { useEcosystem } from '@/context/EcosystemContext';
import { Badge } from '@/components/ui/Badge';
import { SmartImage } from '@/components/ui/SmartImage';
import { EmptyState } from '@/components/ui/StateViews';
import { cn, formatDate } from '@/utils/cn';
import type { GalleryItem } from '@/types';

const GALLERY_CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Workshops',
  'Hackathons',
  'Seminars',
  'Project Exhibitions',
  'Competitions',
  'Team Activities',
  'Celebrations',
];

export const GalleryPage: React.FC = () => {
  const { gallery } = useEcosystem();
  const [category, setCategory] = useState<'All' | GalleryItem['category']>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filtered = gallery.filter((g) => category === 'All' || g.category === category);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
      <div className="mb-8">
        <Badge tone="cyan" className="mb-3">
          Media & Moments (Demo Photography)
        </Badge>
        <h1 className="font-heading text-4xl font-bold text-slate-900 dark:text-white">
          Innovation Gallery
        </h1>
        <p className="mt-2 max-w-2xl text-base text-slate-600 dark:text-slate-400">
          Moments from hackathons, hands-on technical labs, project exhibitions, and team sprints.
        </p>
      </div>

      <div className="mb-8 flex flex-wrap gap-1.5">
        {GALLERY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={cn(
              'rounded-full border px-3.5 py-1.5 text-xs font-medium transition',
              category === cat
                ? 'border-electric-500 bg-accent-gradient text-white'
                : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No gallery images in this category"
          description="Admins can upload new media moments via Admin Dashboard -> Gallery Management."
          actionLabel="View All Categories"
          onAction={() => setCategory('All')}
        />
      ) : (
        <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
          {filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-slate-200 text-left dark:border-white/10"
            >
              <SmartImage
                src={item.imageUrl}
                alt={item.title}
                fallbackLabel={item.category}
                className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-navy-950/90 via-navy-950/15 to-transparent p-4 opacity-95 transition">
                <div className="flex justify-end">
                  <span className="rounded-lg bg-black/50 p-1.5 text-white opacity-0 transition group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neon-400">
                    {item.category} · {formatDate(item.date)}
                  </span>
                  <h2 className="mt-0.5 font-heading text-base font-bold text-white">
                    {item.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300 line-clamp-2">{item.caption}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-navy-950"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Close lightbox"
              className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>
            <SmartImage
              src={lightboxItem.imageUrl}
              alt={lightboxItem.title}
              className="max-h-[68vh] w-full object-contain bg-black"
            />
            <div className="p-6 text-white">
              <Badge tone="cyan" className="mb-2">
                {lightboxItem.category}
              </Badge>
              <h3 className="font-heading text-xl font-bold">{lightboxItem.title}</h3>
              <p className="mt-1 text-sm text-slate-300">{lightboxItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
