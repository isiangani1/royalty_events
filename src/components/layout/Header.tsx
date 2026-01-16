'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { cn } from '@/lib/utils';
import {
  Crown,
  Menu,
  Phone,
  Palette,
  Tent,
  Armchair,
  Sparkles,
  Music,
  UtensilsCrossed,
  ClipboardList,
  Building2,
  ChevronRight,
} from 'lucide-react';

const services = [
  { name: 'Event Styling & Decor', href: '/services/event-styling', icon: Palette, description: 'Stunning themes, florals, and backdrops' },
  { name: 'Tents & Structures', href: '/services/tents', icon: Tent, description: 'Premium tents for any event size' },
  { name: 'Chairs & Furniture', href: '/services/furniture', icon: Armchair, description: 'Elegant seating and furnishings' },
  { name: 'Lighting & Effects', href: '/services/lighting', icon: Sparkles, description: 'Transform your venue atmosphere' },
  { name: 'Entertainment & Media', href: '/services/entertainment', icon: Music, description: 'DJs, bands, photo & video' },
  { name: 'Catering & Beverages', href: '/services/catering', icon: UtensilsCrossed, description: 'Gourmet menus and bars' },
  { name: 'Event Planning', href: '/services/planning', icon: ClipboardList, description: 'Full planning & coordination' },
  { name: 'Corporate & Branding', href: '/services/corporate', icon: Building2, description: 'Professional event solutions' },
];

const eventTypes = [
  { name: 'Weddings', href: '/events/weddings' },
  { name: 'Corporate Events', href: '/events/corporate' },
  { name: 'Birthdays', href: '/events/birthdays' },
  { name: 'Conferences', href: '/events/conferences' },
  { name: 'Product Launches', href: '/events/launches' },
  { name: 'Graduations', href: '/events/graduations' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-border/50'
          : 'bg-transparent'
      )}
    >
      <div className="container-padding mx-auto">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className={cn(
              'p-2 rounded-lg transition-colors',
              isScrolled ? 'bg-primary/10' : 'bg-white/10'
            )}>
              <Crown className={cn(
                'h-6 w-6',
                isScrolled ? 'text-primary' : 'text-white'
              )} />
            </div>
            <div className="flex flex-col">
              <span className={cn(
                'text-xl font-bold tracking-tight transition-colors',
                isScrolled ? 'text-foreground' : 'text-white'
              )}>
                Royalty
              </span>
              <span className={cn(
                'text-xs font-medium tracking-widest uppercase -mt-1 transition-colors',
                isScrolled ? 'text-primary' : 'text-amber-300'
              )}>
                Events
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(
                  'bg-transparent',
                  isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
                )}>
                  Services
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="grid w-[600px] gap-3 p-6 lg:grid-cols-2">
                    {services.map((service) => (
                      <NavigationMenuLink key={service.name} asChild>
                        <Link
                          href={service.href}
                          className="group flex items-start gap-4 rounded-lg p-3 hover:bg-accent transition-colors"
                        >
                          <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                            <service.icon className="h-5 w-5" />
                          </div>
                          <div>
                            <div className="font-medium text-foreground group-hover:text-primary transition-colors">
                              {service.name}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {service.description}
                            </div>
                          </div>
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <NavigationMenuTrigger className={cn(
                  'bg-transparent',
                  isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
                )}>
                  Event Types
                </NavigationMenuTrigger>
                <NavigationMenuContent>
                  <div className="w-[300px] p-4">
                    {eventTypes.map((event) => (
                      <NavigationMenuLink key={event.name} asChild>
                        <Link
                          href={event.href}
                          className="flex items-center justify-between rounded-lg p-3 hover:bg-accent transition-colors group"
                        >
                          <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                            {event.name}
                          </span>
                          <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                        </Link>
                      </NavigationMenuLink>
                    ))}
                  </div>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/packages" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(
                    'px-4 py-2 text-sm font-medium transition-colors',
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
                  )}>
                    Packages
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/gallery" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(
                    'px-4 py-2 text-sm font-medium transition-colors',
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
                  )}>
                    Gallery
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <Link href="/about" legacyBehavior passHref>
                  <NavigationMenuLink className={cn(
                    'px-4 py-2 text-sm font-medium transition-colors',
                    isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
                  )}>
                    About
                  </NavigationMenuLink>
                </Link>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Right side actions */}
          <div className="flex items-center gap-4">
            <a
              href="tel:+1234567890"
              className={cn(
                'hidden md:flex items-center gap-2 text-sm font-medium transition-colors',
                isScrolled ? 'text-foreground hover:text-primary' : 'text-white hover:text-amber-300'
              )}
            >
              <Phone className="h-4 w-4" />
              <span>+1 (234) 567-890</span>
            </a>

            <Link href="/quote">
              <Button
                className={cn(
                  'hidden sm:flex font-semibold',
                  isScrolled
                    ? 'bg-primary text-white hover:bg-primary/90'
                    : 'bg-white text-foreground hover:bg-white/90'
                )}
              >
                Get a Quote
              </Button>
            </Link>

            <Link href="/dashboard">
              <Button
                variant="outline"
                className={cn(
                  'hidden md:flex font-semibold',
                  isScrolled
                    ? 'border-primary text-primary hover:bg-primary hover:text-white'
                    : 'border-white text-white hover:bg-white hover:text-foreground'
                )}
              >
                Client Portal
              </Button>
            </Link>

            {/* Mobile menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className={cn(
                    isScrolled ? 'text-foreground' : 'text-white'
                  )}
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[320px] sm:w-[400px] p-0">
                <div className="flex flex-col h-full">
                  <div className="p-6 border-b border-border">
                    <Link href="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
                      <div className="p-2 rounded-lg bg-primary/10">
                        <Crown className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-xl font-bold tracking-tight">Royalty</span>
                        <span className="text-xs font-medium tracking-widest uppercase -mt-1 text-primary">Events</span>
                      </div>
                    </Link>
                  </div>

                  <div className="flex-1 overflow-y-auto py-4">
                    <div className="px-6 mb-4">
                      <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">Services</h3>
                      <div className="space-y-1">
                        {services.map((service) => (
                          <Link
                            key={service.name}
                            href={service.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-accent transition-colors"
                          >
                            <service.icon className="h-5 w-5 text-primary" />
                            <span className="font-medium">{service.name}</span>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="px-6 mb-4">
                      <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3">Event Types</h3>
                      <div className="space-y-1">
                        {eventTypes.map((event) => (
                          <Link
                            key={event.name}
                            href={event.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block px-3 py-2 rounded-lg hover:bg-accent transition-colors font-medium"
                          >
                            {event.name}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="px-6 space-y-1">
                      <Link
                        href="/packages"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-lg hover:bg-accent transition-colors font-medium"
                      >
                        Packages
                      </Link>
                      <Link
                        href="/gallery"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-lg hover:bg-accent transition-colors font-medium"
                      >
                        Gallery
                      </Link>
                      <Link
                        href="/about"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 rounded-lg hover:bg-accent transition-colors font-medium"
                      >
                        About
                      </Link>
                    </div>
                  </div>

                  <div className="p-6 border-t border-border space-y-3">
                    <Link href="/quote" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button className="w-full font-semibold">Get a Quote</Button>
                    </Link>
                    <Link href="/dashboard" onClick={() => setIsMobileMenuOpen(false)}>
                      <Button variant="outline" className="w-full font-semibold">Client Portal</Button>
                    </Link>
                    <a
                      href="tel:+1234567890"
                      className="flex items-center justify-center gap-2 text-sm font-medium text-muted-foreground"
                    >
                      <Phone className="h-4 w-4" />
                      <span>+1 (234) 567-890</span>
                    </a>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
