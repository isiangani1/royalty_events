'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Palette, Tent, Armchair, Sparkles, Music, UtensilsCrossed, ClipboardList, Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const services = [
  {
    icon: Palette,
    name: 'Event Styling & Decor',
    description: 'Transform any space with stunning themes, elegant florals, bespoke backdrops, and artistic centerpieces.',
    href: '/services/event-styling',
    image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=800',
    color: 'from-rose-500 to-pink-500',
  },
  {
    icon: Tent,
    name: 'Tents & Structures',
    description: 'Premium tent solutions from intimate pagodas to grand clear-span marquees for any guest count.',
    href: '/services/tents',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Armchair,
    name: 'Chairs & Furniture',
    description: 'Elegant Chiavari chairs, VIP lounges, banquet tables, and sophisticated furniture rentals.',
    href: '/services/furniture',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800',
    color: 'from-teal-500 to-cyan-500',
  },
  {
    icon: Sparkles,
    name: 'Lighting & Effects',
    description: 'Create magic with LED installations, cold sparks, fog effects, and dramatic lighting designs.',
    href: '/services/lighting',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800',
    color: 'from-purple-500 to-violet-500',
  },
  {
    icon: Music,
    name: 'Entertainment & Media',
    description: 'Professional DJs, live bands, photography, videography, drone coverage, and photo booths.',
    href: '/services/entertainment',
    image: 'https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800',
    color: 'from-red-500 to-rose-500',
  },
  {
    icon: UtensilsCrossed,
    name: 'Catering & Beverages',
    description: 'Gourmet menus, custom wedding cakes, dessert tables, cocktail bars, and coffee stations.',
    href: '/services/catering',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=800',
    color: 'from-green-500 to-emerald-500',
  },
  {
    icon: ClipboardList,
    name: 'Event Planning',
    description: 'Full planning, partial planning, and day-of coordination by experienced professionals.',
    href: '/services/planning',
    image: 'https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800',
    color: 'from-blue-500 to-indigo-500',
  },
  {
    icon: Building2,
    name: 'Corporate & Branding',
    description: 'Branded stages, exhibition booths, product launches, and professional corporate events.',
    href: '/services/corporate',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800',
    color: 'from-slate-500 to-gray-500',
  },
];

export function Services() {
  return (
    <section className="section-padding bg-white">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Our Services
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Everything You Need for a<br />
            <span className="text-gradient">Perfect Event</span>
          </h2>
          <p className="subheading mx-auto">
            From concept to execution, we offer comprehensive event services tailored to your unique vision and requirements.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Link
              key={service.name}
              href={service.href}
              className="group relative overflow-hidden rounded-2xl aspect-[4/5] card-hover"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Image */}
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${service.image})` }}
              />

              {/* Gradient Overlay */}
              <div className={cn(
                'absolute inset-0 bg-gradient-to-t opacity-80 group-hover:opacity-90 transition-opacity',
                'from-black via-black/60 to-transparent'
              )} />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className={cn(
                  'w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-br',
                  service.color
                )}>
                  <service.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {service.name}
                </h3>
                <p className="text-sm text-neutral-300 line-clamp-2 mb-4">
                  {service.description}
                </p>
                <div className="flex items-center text-primary font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore</span>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/services">
            <Button variant="outline" size="lg" className="font-semibold group">
              View All Services
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
