import Link from 'next/link';
import { Crown, Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin, Youtube } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  services: [
    { name: 'Event Styling & Decor', href: '/services/event-styling' },
    { name: 'Tents & Structures', href: '/services/tents' },
    { name: 'Chairs & Furniture', href: '/services/furniture' },
    { name: 'Lighting & Effects', href: '/services/lighting' },
    { name: 'Entertainment & Media', href: '/services/entertainment' },
    { name: 'Catering & Beverages', href: '/services/catering' },
  ],
  eventTypes: [
    { name: 'Weddings', href: '/events/weddings' },
    { name: 'Corporate Events', href: '/events/corporate' },
    { name: 'Birthdays', href: '/events/birthdays' },
    { name: 'Conferences', href: '/events/conferences' },
    { name: 'Product Launches', href: '/events/launches' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Team', href: '/team' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Testimonials', href: '/testimonials' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
};

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
  { name: 'YouTube', icon: Youtube, href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300">
      {/* Newsletter Section */}
      <div className="border-b border-neutral-800">
        <div className="container-padding mx-auto py-12">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-neutral-400">
                Get exclusive offers, event inspiration, and planning tips delivered to your inbox.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-neutral-800 border-neutral-700 text-white placeholder:text-neutral-500 w-full sm:w-80"
              />
              <Button className="font-semibold whitespace-nowrap">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container-padding mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="p-2 rounded-lg bg-primary/20">
                <Crown className="h-6 w-6 text-primary" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">Royalty</span>
                <span className="text-xs font-medium tracking-widest uppercase -mt-1 text-primary">Events</span>
              </div>
            </Link>
            <p className="text-neutral-400 mb-6 max-w-sm">
              Creating extraordinary events and unforgettable experiences. From intimate gatherings to grand celebrations, we bring your vision to life.
            </p>
            <div className="space-y-3">
              <a href="tel:+1234567890" className="flex items-center gap-3 text-neutral-300 hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                <span>+1 (234) 567-890</span>
              </a>
              <a href="mailto:info@royaltyevents.com" className="flex items-center gap-3 text-neutral-300 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                <span>info@royaltyevents.com</span>
              </a>
              <div className="flex items-start gap-3 text-neutral-300">
                <MapPin className="h-5 w-5 mt-0.5" />
                <span>123 Event Boulevard, Suite 100<br />New York, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-neutral-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Types */}
          <div>
            <h4 className="text-white font-semibold mb-4">Event Types</h4>
            <ul className="space-y-3">
              {footerLinks.eventTypes.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-neutral-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-neutral-400 hover:text-primary transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-neutral-800">
        <div className="container-padding mx-auto py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex flex-wrap gap-6 text-sm text-neutral-500">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
              <Link href="/cookies" className="hover:text-primary transition-colors">Cookie Policy</Link>
            </div>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-full bg-neutral-800 text-neutral-400 hover:bg-primary hover:text-white transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-neutral-800 text-center text-sm text-neutral-500">
            <p>&copy; {new Date().getFullYear()} Royalty Events. All rights reserved. Crafted with excellence.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
