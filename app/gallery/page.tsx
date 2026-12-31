'use client';

import { useState } from 'react';
import Image from 'next/image';
import Container from '../../components/Container';
import SectionHeader from '../../components/SectionHeader';
import { galleryEvents, categories, type GalleryEvent, type GalleryPhoto } from '../../content/gallery';

// An event takes as many columns as it has photos (up to three), so events with
// one or two photos sit side by side instead of leaving most of a row empty.
const eventSpan = ['', '', 'sm:col-span-2', 'sm:col-span-2 lg:col-span-3'];
const photoColumns = ['', '', 'sm:grid-cols-2', 'sm:grid-cols-2 lg:grid-cols-3'];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedImage, setSelectedImage] = useState<{ event: GalleryEvent; photo: GalleryPhoto } | null>(null);

  const filteredEvents = selectedCategory === 'all'
    ? galleryEvents
    : galleryEvents.filter(event => event.category === selectedCategory);

  return (
    <div className="bg-background">
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeader
            eyebrow="Visuals"
            title="Gallery"
            description="Lab photos and moments from our scientific community."
          />

          {/* Category Filter */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`rounded px-4 py-2 text-sm font-medium font-button transition shadow-md ${
                  selectedCategory === cat.value
                    ? 'bg-secondary text-white dark:text-slate-950'
                    : 'bg-white dark:bg-slate-800 text-muted hover:bg-slate-100 dark:hover:bg-slate-700 border-2 border-slate-300 dark:border-slate-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photos, grouped by event */}
          <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => {
              const columns = Math.min(event.photos.length, 3);
              return (
              <section
                key={event.id}
                aria-labelledby={`event-${event.id}`}
                className={eventSpan[columns]}
              >
                <div className="border-b-2 border-slate-300 dark:border-slate-700 pb-3">
                  <h2 id={`event-${event.id}`} className="text-xl font-semibold text-secondary">
                    {event.title}
                  </h2>
                  {event.date && <p className="mt-1 text-sm text-muted">{event.date}</p>}
                </div>
                {event.description && (
                  <p className="mt-3 text-sm text-text/70">{event.description}</p>
                )}
                <div className={`mt-5 grid items-start gap-6 ${photoColumns[columns]}`}>
                  {event.photos.map((photo) => (
                    <button
                      key={photo.image}
                      onClick={() => setSelectedImage({ event, photo })}
                      className="group overflow-hidden rounded-2xl border-2 border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl"
                    >
                      <div className="relative aspect-[3/2] overflow-hidden bg-black/5">
                        <Image
                          src={photo.image}
                          alt={photo.caption ?? event.title}
                          fill
                          className="object-cover transition duration-300 group-hover:scale-105"
                          style={{ objectPosition: photo.position }}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      </div>
                      {photo.caption && (
                        <p className="px-4 py-3 text-sm text-text/80">{photo.caption}</p>
                      )}
                    </button>
                  ))}
                </div>
              </section>
              );
            })}
          </div>

          {filteredEvents.length === 0 && (
            <div className="mt-12 text-center">
              <p className="text-text/70">No images in this category yet.</p>
            </div>
          )}
        </Container>
      </section>

      {/* Modal for full-size image */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-2xl bg-white dark:bg-slate-900 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-slate-800/90 text-2xl text-secondary shadow-lg transition hover:bg-white dark:hover:bg-slate-800 hover:scale-110"
              aria-label="Close"
            >
              ×
            </button>

            {/* Image */}
            <div className="relative aspect-[16/10] bg-black/5">
              <Image
                src={selectedImage.photo.image}
                alt={selectedImage.photo.caption ?? selectedImage.event.title}
                fill
                className="object-contain"
                sizes="90vw"
                priority
              />
            </div>

            {/* Caption */}
            <div className="p-6">
              <h3 className="text-xl font-semibold text-secondary">{selectedImage.event.title}</h3>
              {selectedImage.photo.caption && (
                <p className="mt-2 text-sm text-muted">{selectedImage.photo.caption}</p>
              )}
              <div className="mt-3 flex items-center gap-3 text-xs text-muted/80">
                {selectedImage.event.date && <span>{selectedImage.event.date}</span>}
                <span className="rounded-full bg-secondary/10 px-2 py-1 text-secondary">
                  {categories.find(c => c.value === selectedImage.event.category)?.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
