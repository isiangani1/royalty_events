'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, ZoomIn } from 'lucide-react';
import { galleryItems } from '@/lib/data';
import { cn } from '@/lib/utils';

export function Gallery() {
  const featuredItems = galleryItems.filter(item => item.featured);

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Our Portfolio
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Events That Inspire<br />
            <span className="text-gradient">Moments That Last</span>
          </h2>
          <p className="subheading mx-auto">
            Browse through our collection of beautifully executed events and get inspired for your own celebration.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredItems.map((item, index) => (
            <Link
              key={item.id}
              href={`/gallery/${item.id}`}
              className={cn(
                'group relative overflow-hidden rounded-2xl',
                index === 0 && 'md:col-span-2 md:row-span-2'
              )}
            >
              {/* Image */}
              <div
                className={cn(
                  'w-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110',
                  index === 0 ? 'aspect-square md:aspect-auto md:h-full' : 'aspect-[4/3]'
                )}
                style={{ backgroundImage: `url(${item.images[0]})` }}
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Zoom Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white" />
                </div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <Badge className="mb-2 bg-primary/80 hover:bg-primary">
                  {item.eventType.charAt(0).toUpperCase() + item.eventType.slice(1)}
                </Badge>
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
                <p className="text-neutral-300 text-sm">{item.description}</p>
              </div>

              {/* Always visible badge on mobile */}
              <div className="absolute top-4 left-4 md:hidden">
                <Badge className="bg-primary/80">
                  {item.eventType.charAt(0).toUpperCase() + item.eventType.slice(1)}
                </Badge>
              </div>
            </Link>
          ))}

          {/* Additional gallery items preview */}
          {galleryItems.slice(2, 4).map((item) => (
            <Link
              key={item.id}
              href={`/gallery/${item.id}`}
              className="group relative overflow-hidden rounded-2xl aspect-[4/3]"
            >
              <div
                className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${item.images[0]})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <ZoomIn className="h-8 w-8 text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <Badge className="mb-2 bg-primary/80 hover:bg-primary">
                  {item.eventType.charAt(0).toUpperCase() + item.eventType.slice(1)}
                </Badge>
                <h3 className="text-xl font-bold text-white mb-1">{item.title}</h3>
              </div>
              <div className="absolute top-4 left-4 md:hidden">
                <Badge className="bg-primary/80">
                  {item.eventType.charAt(0).toUpperCase() + item.eventType.slice(1)}
                </Badge>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/gallery">
            <Button size="lg" className="font-semibold group">
              View Full Gallery
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
