'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Quote, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { testimonials } from '@/lib/data';

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const featuredTestimonials = testimonials.filter(t => t.featured);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % featuredTestimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + featuredTestimonials.length) % featuredTestimonials.length);
  };

  return (
    <section className="section-padding bg-white overflow-hidden">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Loved by Our Clients<br />
            <span className="text-gradient">Trusted by Many</span>
          </h2>
          <p className="subheading mx-auto">
            Dont just take our word for it. See what our clients have to say about their experience with Royalty Events.
          </p>
        </div>

        {/* Featured Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <div className="relative bg-gradient-to-br from-neutral-50 to-white rounded-3xl p-8 md:p-12 border border-border shadow-lg">
            {/* Quote Icon */}
            <div className="absolute -top-6 left-8 md:left-12">
              <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shadow-lg">
                <Quote className="h-6 w-6 text-white" />
              </div>
            </div>

            {/* Content */}
            <div className="pt-4">
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-5 w-5',
                      i < featuredTestimonials[activeIndex]?.rating
                        ? 'text-amber-400 fill-amber-400'
                        : 'text-neutral-200'
                    )}
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
                &ldquo;{featuredTestimonials[activeIndex]?.content}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar className="h-14 w-14 border-2 border-primary/20">
                    <AvatarImage src={featuredTestimonials[activeIndex]?.clientAvatar} />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                      {featuredTestimonials[activeIndex]?.clientName.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-bold text-foreground">
                      {featuredTestimonials[activeIndex]?.clientName}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {featuredTestimonials[activeIndex]?.clientTitle}
                    </div>
                  </div>
                </div>

                {/* Navigation */}
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="p-2 rounded-full border border-border text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="p-2 rounded-full border border-border text-muted-foreground hover:bg-primary hover:text-white hover:border-primary transition-colors"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-primary/5 rounded-tl-full" />
          </div>
        </div>

        {/* All Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={cn(
                'bg-neutral-50 rounded-2xl p-6 border border-border transition-all duration-300 hover:shadow-lg hover:-translate-y-1',
                index === activeIndex && 'ring-2 ring-primary'
              )}
            >
              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'h-4 w-4',
                      i < testimonial.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'
                    )}
                  />
                ))}
              </div>

              {/* Quote */}
              <p className="text-muted-foreground mb-6 line-clamp-4">
                &ldquo;{testimonial.content}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 border border-border">
                  <AvatarImage src={testimonial.clientAvatar} />
                  <AvatarFallback className="bg-primary/10 text-primary text-xs font-semibold">
                    {testimonial.clientName.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-foreground text-sm">
                    {testimonial.clientName}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {testimonial.clientTitle}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-12">
          <Button variant="outline" className="font-semibold">
            Read All Reviews
          </Button>
        </div>
      </div>
    </section>
  );
}
