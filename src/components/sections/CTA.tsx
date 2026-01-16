'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Phone, Mail, Calendar } from 'lucide-react';

export function CTA() {
  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1920)',
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-900/95 via-neutral-900/85 to-neutral-900/75" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />

      {/* Content */}
      <div className="relative container-padding mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-4 py-1.5 bg-primary/20 text-primary text-sm font-semibold rounded-full mb-6">
              Ready to Get Started?
            </span>
            <h2 className="heading-lg text-white mb-6">
              Let&apos;s Create Something<br />
              <span className="text-primary">Extraordinary Together</span>
            </h2>
            <p className="text-lg text-neutral-300 mb-8 max-w-lg">
              Whether you&apos;re planning an intimate gathering or a grand celebration, our team is ready to bring your vision to life. Get in touch today for a free consultation.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/quote">
                <Button size="lg" className="font-semibold group">
                  Get Free Quote
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="font-semibold border-white/30 text-white hover:bg-white hover:text-foreground"
                >
                  Contact Us
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Content - Contact Cards */}
          <div className="space-y-4">
            {/* Phone Card */}
            <a
              href="tel:+1234567890"
              className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/20 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Phone className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="text-sm text-neutral-400">Call Us Anytime</div>
                <div className="text-xl font-bold text-white">+1 (234) 567-890</div>
              </div>
            </a>

            {/* Email Card */}
            <a
              href="mailto:hello@royaltyevents.com"
              className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/20 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Mail className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="text-sm text-neutral-400">Email Us</div>
                <div className="text-xl font-bold text-white">hello@royaltyevents.com</div>
              </div>
            </a>

            {/* Schedule Card */}
            <Link
              href="/schedule"
              className="flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 hover:bg-white/20 transition-colors group"
            >
              <div className="w-14 h-14 rounded-full bg-primary/20 flex items-center justify-center group-hover:bg-primary transition-colors">
                <Calendar className="h-6 w-6 text-primary group-hover:text-white transition-colors" />
              </div>
              <div>
                <div className="text-sm text-neutral-400">Book a Consultation</div>
                <div className="text-xl font-bold text-white">Schedule a Meeting</div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
