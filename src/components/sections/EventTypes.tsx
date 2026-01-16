'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { eventTypes } from '@/lib/data';
import { cn } from '@/lib/utils';

export function EventTypes() {
  return (
    <section className="section-padding bg-neutral-900">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-4">
            Event Types
          </span>
          <h2 className="heading-lg text-white mb-4">
            Expertly Crafted for<br />
            <span className="text-primary">Every Occasion</span>
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            From intimate celebrations to grand corporate gatherings, we bring expertise and creativity to every event type.
          </p>
        </div>

        {/* Event Types Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {eventTypes.map((event, index) => (
            <Link
              key={event.id}
              href={`/events/${event.id}`}
              className={cn(
                'group relative overflow-hidden rounded-2xl aspect-[4/3]',
                index === 0 && 'lg:col-span-2 lg:row-span-2 lg:aspect-auto'
              )}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                style={{ backgroundImage: `url(${event.image})` }}
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="transform transition-transform duration-300 group-hover:-translate-y-2">
                  <h3 className={cn(
                    'font-bold text-white mb-2 group-hover:text-primary transition-colors',
                    index === 0 ? 'text-3xl lg:text-4xl' : 'text-xl'
                  )}>
                    {event.name}
                  </h3>
                  <p className={cn(
                    'text-neutral-300 mb-4',
                    index === 0 ? 'text-base lg:text-lg max-w-md' : 'text-sm line-clamp-2'
                  )}>
                    {event.description}
                  </p>
                  <div className="flex items-center text-primary font-semibold text-sm">
                    <span>Explore {event.name}</span>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </div>

              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rotate-45 translate-x-16 -translate-y-16 group-hover:bg-primary/40 transition-colors" />
              </div>
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <Link href="/events">
            <Button
              variant="outline"
              size="lg"
              className="font-semibold border-white/30 text-white hover:bg-white hover:text-foreground group"
            >
              See All Event Types
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
