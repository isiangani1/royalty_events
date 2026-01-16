'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const heroSlides = [
  {
    id: 1,
    title: 'Where Dreams Become Reality',
    subtitle: 'Premium Event Solutions',
    description: 'From intimate gatherings to grand celebrations, we craft unforgettable experiences with meticulous attention to every detail.',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920',
    cta: 'Plan Your Event',
    ctaLink: '/quote',
  },
  {
    id: 2,
    title: 'Weddings Beyond Imagination',
    subtitle: 'Your Perfect Day Awaits',
    description: 'Create the wedding of your dreams with our bespoke planning, stunning decor, and seamless coordination.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?w=1920',
    cta: 'Explore Weddings',
    ctaLink: '/events/weddings',
  },
  {
    id: 3,
    title: 'Corporate Excellence',
    subtitle: 'Elevate Your Brand',
    description: 'Conferences, launches, and galas that make lasting impressions and drive business success.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920',
    cta: 'Corporate Events',
    ctaLink: '/events/corporate',
  },
];

const stats = [
  { value: '500+', label: 'Events Delivered' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Client Satisfaction' },
];

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const slide = heroSlides[currentSlide];

  return (
    <section className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden">
      {/* Background Images */}
      {heroSlides.map((s, index) => (
        <div
          key={s.id}
          className={cn(
            'absolute inset-0 transition-opacity duration-1000',
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          )}
        >
          <div
            className="absolute inset-0 bg-cover bg-center scale-105 transition-transform duration-[8000ms]"
            style={{
              backgroundImage: `url(${s.image})`,
              transform: index === currentSlide ? 'scale(1)' : 'scale(1.05)',
            }}
          />
        </div>
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative h-full container-padding mx-auto flex items-center">
        <div className="max-w-3xl pt-20">
          {/* Subtitle badge */}
          <div
            className={cn(
              'inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6 transition-all duration-500',
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            )}
          >
            <Star className="h-4 w-4 text-primary fill-primary" />
            <span className="text-sm font-medium text-white">{slide.subtitle}</span>
          </div>

          {/* Title */}
          <h1
            className={cn(
              'heading-xl text-white mb-6 transition-all duration-500 delay-100',
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            )}
          >
            {slide.title.split(' ').map((word, i) => (
              <span key={i} className={word === 'Dreams' || word === 'Imagination' || word === 'Excellence' ? 'text-primary' : ''}>
                {word}{' '}
              </span>
            ))}
          </h1>

          {/* Description */}
          <p
            className={cn(
              'text-lg sm:text-xl text-neutral-300 mb-8 max-w-xl transition-all duration-500 delay-200',
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            )}
          >
            {slide.description}
          </p>

          {/* CTAs */}
          <div
            className={cn(
              'flex flex-wrap gap-4 transition-all duration-500 delay-300',
              isAnimating ? 'opacity-0 -translate-y-4' : 'opacity-100 translate-y-0'
            )}
          >
            <Link href={slide.ctaLink}>
              <Button size="lg" className="font-semibold text-base px-8 group">
                {slide.cta}
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/gallery">
              <Button
                size="lg"
                variant="outline"
                className="font-semibold text-base px-8 border-white/30 text-white hover:bg-white hover:text-foreground"
              >
                <Play className="mr-2 h-5 w-5" />
                View Portfolio
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent">
        <div className="container-padding mx-auto py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 md:gap-16">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center md:text-left">
                  <div className="text-2xl sm:text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-neutral-400">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-4">
              {/* Dots */}
              <div className="flex gap-2">
                {heroSlides.map((_, index) => (
                  <button
                    type="button"
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={cn(
                      'h-2 rounded-full transition-all duration-300',
                      index === currentSlide ? 'w-8 bg-primary' : 'w-2 bg-white/30 hover:bg-white/50'
                    )}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              {/* Arrows */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-foreground transition-colors"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="p-2 rounded-full border border-white/30 text-white hover:bg-white hover:text-foreground transition-colors"
                  aria-label="Next slide"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
