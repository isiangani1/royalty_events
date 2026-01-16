'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check, Crown, Sparkles, Star, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { packages } from '@/lib/data';

const tierIcons = {
  basic: Star,
  standard: Sparkles,
  premium: Crown,
  royal: Crown,
};

const tierColors = {
  basic: 'bg-neutral-100 text-neutral-600 border-neutral-200',
  standard: 'bg-blue-50 text-blue-600 border-blue-200',
  premium: 'bg-primary/10 text-primary border-primary/30',
  royal: 'bg-gradient-to-br from-amber-400 via-amber-500 to-amber-600 text-white border-amber-400',
};

export function Packages() {
  return (
    <section className="section-padding bg-gradient-to-b from-neutral-50 to-white">
      <div className="container-padding mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary text-sm font-semibold rounded-full mb-4">
            Packages
          </span>
          <h2 className="heading-lg text-foreground mb-4">
            Curated Event Packages for<br />
            <span className="text-gradient">Every Budget</span>
          </h2>
          <p className="subheading mx-auto">
            Choose from our thoughtfully designed packages or customize your own perfect combination of services.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {packages.map((pkg, index) => {
            const TierIcon = tierIcons[pkg.tier];
            const isRoyal = pkg.tier === 'royal';
            const isPremium = pkg.tier === 'premium';

            return (
              <div
                key={pkg.id}
                className={cn(
                  'relative rounded-2xl border bg-white overflow-hidden transition-all duration-300',
                  isRoyal && 'border-primary shadow-xl scale-105 z-10',
                  isPremium && 'border-primary/30 shadow-lg',
                  !isRoyal && !isPremium && 'border-border hover:border-primary/30 hover:shadow-lg',
                  'card-hover'
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                    <Badge className="bg-primary text-white font-semibold px-4 py-1">
                      Most Popular
                    </Badge>
                  </div>
                )}

                {/* Header */}
                <div className={cn(
                  'p-6 text-center border-b',
                  isRoyal ? 'bg-gradient-to-br from-neutral-900 to-neutral-800 border-neutral-700' : 'border-border'
                )}>
                  <div className={cn(
                    'inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 border',
                    tierColors[pkg.tier]
                  )}>
                    <TierIcon className="h-7 w-7" />
                  </div>
                  <h3 className={cn(
                    'text-xl font-bold mb-1',
                    isRoyal ? 'text-white' : 'text-foreground'
                  )}>
                    {pkg.name}
                  </h3>
                  <p className={cn(
                    'text-sm mb-4',
                    isRoyal ? 'text-neutral-400' : 'text-muted-foreground'
                  )}>
                    {pkg.guestCapacity.min}-{pkg.guestCapacity.max} guests
                  </p>
                  <div className={cn(
                    'text-3xl font-bold',
                    isRoyal ? 'text-primary' : 'text-foreground'
                  )}>
                    ${pkg.basePrice.toLocaleString()}
                    <span className={cn(
                      'text-sm font-normal ml-1',
                      isRoyal ? 'text-neutral-400' : 'text-muted-foreground'
                    )}>
                      starting
                    </span>
                  </div>
                </div>

                {/* Features */}
                <div className="p-6">
                  <ul className="space-y-3 mb-6">
                    {pkg.features.slice(0, 6).map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className={cn(
                          'flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5',
                          isRoyal ? 'bg-primary/20' : 'bg-primary/10'
                        )}>
                          <Check className="h-3 w-3 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">{feature}</span>
                      </li>
                    ))}
                    {pkg.features.length > 6 && (
                      <li className="text-sm text-primary font-medium pl-8">
                        +{pkg.features.length - 6} more included
                      </li>
                    )}
                  </ul>

                  <Link href={`/packages/${pkg.id}`}>
                    <Button
                      className={cn(
                        'w-full font-semibold',
                        isRoyal && 'bg-gradient-gold hover:opacity-90',
                        isPremium && 'bg-primary hover:bg-primary/90'
                      )}
                      variant={isRoyal || isPremium ? 'default' : 'outline'}
                    >
                      {isRoyal ? 'Book Royal Experience' : 'Learn More'}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Custom Package CTA */}
        <div className="mt-16 text-center">
          <div className="inline-block p-8 bg-neutral-50 rounded-2xl border border-border">
            <h3 className="text-xl font-bold text-foreground mb-2">
              Need Something Custom?
            </h3>
            <p className="text-muted-foreground mb-4 max-w-md mx-auto">
              We can create a bespoke package tailored to your unique requirements and budget.
            </p>
            <Link href="/quote">
              <Button size="lg" className="font-semibold group">
                Request Custom Quote
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
