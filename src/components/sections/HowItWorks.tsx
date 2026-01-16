'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MessageSquare, CalendarCheck, Palette, PartyPopper, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = [
  {
    number: '01',
    icon: MessageSquare,
    title: 'Tell Us Your Vision',
    description: 'Share your event details, preferences, and budget. Our team will understand your unique requirements.',
  },
  {
    number: '02',
    icon: CalendarCheck,
    title: 'Get a Custom Proposal',
    description: 'Receive a tailored proposal with service recommendations, timeline, and transparent pricing.',
  },
  {
    number: '03',
    icon: Palette,
    title: 'We Plan & Design',
    description: 'Our experts handle all the details - from vendor coordination to design concepts and logistics.',
  },
  {
    number: '04',
    icon: PartyPopper,
    title: 'Celebrate & Enjoy',
    description: 'Relax and enjoy your perfectly executed event while we manage everything behind the scenes.',
  },
];

export function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            How It Works
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Your Journey to a<br />
            <span className="text-gradient">Perfect Event</span>
          </h2>
          <p className="subheading mx-auto">
            From initial consultation to the final celebration, we make the event planning process seamless and enjoyable.
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line - Desktop */}
          <div className="hidden lg:block absolute top-24 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div key={step.number} className="relative">
                {/* Step Card */}
                <div className="text-center group">
                  {/* Number Badge */}
                  <div className="relative inline-block mb-6">
                    <div className={cn(
                      'w-20 h-20 rounded-full border-2 flex items-center justify-center transition-all duration-300',
                      'bg-white border-primary/20 group-hover:border-primary group-hover:bg-primary group-hover:shadow-lg',
                    )}>
                      <step.icon className="h-8 w-8 text-primary group-hover:text-white transition-colors" />
                    </div>
                    {/* Step Number */}
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-white text-sm font-bold flex items-center justify-center shadow-lg">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - Desktop */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-24 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-6 w-6 text-primary/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <Link href="/quote">
            <Button size="lg" className="font-semibold group">
              Start Planning Your Event
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
