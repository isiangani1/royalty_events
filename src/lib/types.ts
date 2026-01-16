// ============================================
// ROYALTY EVENTS - TYPE DEFINITIONS
// ============================================

// ---------- User & Authentication ----------
export type UserRole = 'client' | 'admin' | 'staff' | 'vendor';

export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  company?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  logo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  createdAt: Date;
}

// ---------- Service Categories ----------
export type ServiceCategory =
  | 'event-styling'
  | 'tents-structures'
  | 'chairs-furniture'
  | 'lighting-effects'
  | 'entertainment-media'
  | 'catering-beverages'
  | 'event-planning'
  | 'corporate-branding'
  | 'digital-services'
  | 'logistics-transport'
  | 'wedding-premium'
  | 'post-event';

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
  category: ServiceCategory;
  basePrice: number;
  priceUnit: 'per_item' | 'per_hour' | 'per_day' | 'per_event' | 'per_guest';
  images: string[];
  variants?: ServiceVariant[];
  addons?: ServiceAddon[];
  isAvailable: boolean;
  minQuantity?: number;
  maxQuantity?: number;
}

export interface ServiceVariant {
  id: string;
  name: string;
  priceModifier: number;
  description?: string;
  color?: string;
  size?: string;
}

export interface ServiceAddon {
  id: string;
  name: string;
  price: number;
  description?: string;
}

// ---------- Furniture & Equipment ----------
export type ChairType =
  | 'plastic'
  | 'chiavari-gold'
  | 'chiavari-silver'
  | 'chiavari-white'
  | 'chiavari-clear'
  | 'banquet'
  | 'king-queen'
  | 'lounge'
  | 'kids'
  | 'bar-stool';

export type TableType =
  | 'round-banquet'
  | 'rectangular'
  | 'cocktail'
  | 'kids'
  | 'cake'
  | 'head-table'
  | 'bridal';

export type TentType =
  | 'frame'
  | 'pagoda'
  | 'clear'
  | 'high-peak'
  | 'dome'
  | 'canopy'
  | 'traditional';

export interface FurnitureItem extends ServiceItem {
  itemType: 'chair' | 'table' | 'lounge' | 'accessory';
  chairType?: ChairType;
  tableType?: TableType;
  colorOptions?: string[];
  capacity?: number;
}

export interface TentItem extends ServiceItem {
  tentType: TentType;
  sizeOptions: TentSize[];
  addOns: TentAddOn[];
}

export interface TentSize {
  id: string;
  dimensions: string;
  sqm: number;
  capacity: number;
  price: number;
}

export interface TentAddOn {
  id: string;
  name: string;
  price: number;
  category: 'wall' | 'flooring' | 'lighting' | 'branding' | 'weather';
}

// ---------- Event Types ----------
export type EventType =
  | 'wedding'
  | 'corporate'
  | 'birthday'
  | 'ngo'
  | 'religious'
  | 'graduation'
  | 'anniversary'
  | 'conference'
  | 'exhibition'
  | 'product-launch'
  | 'private-party';

export interface Event {
  id: string;
  clientId: string;
  tenantId: string;
  name: string;
  eventType: EventType;
  date: Date;
  endDate?: Date;
  venue: Venue;
  guestCount: number;
  status: EventStatus;
  budget?: number;
  notes?: string;
  services: BookedService[];
  timeline?: TimelineItem[];
  createdAt: Date;
  updatedAt: Date;
}

export type EventStatus =
  | 'inquiry'
  | 'quoted'
  | 'confirmed'
  | 'planning'
  | 'in-progress'
  | 'completed'
  | 'cancelled';

export interface Venue {
  name: string;
  address: string;
  city: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
  indoor: boolean;
  outdoor: boolean;
}

// ---------- Booking & Quotation ----------
export interface BookedService {
  id: string;
  serviceId: string;
  serviceName: string;
  category: ServiceCategory;
  quantity: number;
  variant?: ServiceVariant;
  addons: ServiceAddon[];
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface Quotation {
  id: string;
  eventId: string;
  clientId: string;
  services: BookedService[];
  subtotal: number;
  discount?: number;
  discountType?: 'percentage' | 'fixed';
  tax?: number;
  total: number;
  validUntil: Date;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  notes?: string;
  createdAt: Date;
}

export interface Booking {
  id: string;
  eventId: string;
  quotationId: string;
  clientId: string;
  status: 'pending' | 'confirmed' | 'in-progress' | 'completed' | 'cancelled';
  paymentStatus: 'pending' | 'partial' | 'paid' | 'refunded';
  payments: Payment[];
  assignedStaff?: string[];
  assignedVendors?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Payment {
  id: string;
  bookingId: string;
  amount: number;
  method: 'card' | 'bank' | 'cash' | 'mobile-money';
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  reference?: string;
  date: Date;
}

// ---------- Timeline & Coordination ----------
export interface TimelineItem {
  id: string;
  eventId: string;
  time: string;
  title: string;
  description?: string;
  responsible?: string;
  status: 'pending' | 'in-progress' | 'completed';
}

// ---------- Packages ----------
export type PackageTier = 'basic' | 'standard' | 'premium' | 'royal';

export interface Package {
  id: string;
  name: string;
  tier: PackageTier;
  eventTypes: EventType[];
  description: string;
  features: string[];
  includedServices: string[];
  basePrice: number;
  guestCapacity: {
    min: number;
    max: number;
  };
  images: string[];
  popular?: boolean;
}

// ---------- Gallery & Testimonials ----------
export interface GalleryItem {
  id: string;
  title: string;
  description?: string;
  eventType: EventType;
  images: string[];
  date: Date;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientTitle?: string;
  clientAvatar?: string;
  eventType: EventType;
  rating: number;
  content: string;
  date: Date;
  featured?: boolean;
}

// ---------- Contact & Inquiry ----------
export interface Inquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  eventType?: EventType;
  eventDate?: Date;
  guestCount?: number;
  message: string;
  status: 'new' | 'contacted' | 'converted' | 'closed';
  createdAt: Date;
}

// ---------- Digital Services ----------
export interface EventMicrosite {
  id: string;
  eventId: string;
  slug: string;
  theme: string;
  sections: MicrositeSection[];
  rsvpEnabled: boolean;
  guestList?: Guest[];
  seatingPlan?: SeatingPlan;
  published: boolean;
}

export interface MicrositeSection {
  id: string;
  type: 'hero' | 'details' | 'timeline' | 'gallery' | 'rsvp' | 'custom';
  content: Record<string, unknown>;
  order: number;
}

export interface Guest {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  rsvpStatus: 'pending' | 'confirmed' | 'declined';
  tableAssignment?: string;
  dietaryRestrictions?: string;
  plusOne?: boolean;
  checkedIn?: boolean;
  checkInTime?: Date;
}

export interface SeatingPlan {
  id: string;
  tables: SeatingTable[];
}

export interface SeatingTable {
  id: string;
  name: string;
  capacity: number;
  guests: string[];
  position: { x: number; y: number };
}

// ---------- Inventory Management ----------
export interface InventoryItem {
  id: string;
  serviceId: string;
  name: string;
  totalQuantity: number;
  availableQuantity: number;
  reservedQuantity: number;
  condition: 'excellent' | 'good' | 'fair' | 'needs-repair';
  location: string;
  lastMaintenance?: Date;
}

export interface InventoryReservation {
  id: string;
  itemId: string;
  bookingId: string;
  quantity: number;
  startDate: Date;
  endDate: Date;
  status: 'reserved' | 'dispatched' | 'returned';
}

// ---------- Analytics ----------
export interface DashboardStats {
  totalEvents: number;
  upcomingEvents: number;
  totalRevenue: number;
  pendingPayments: number;
  popularServices: { name: string; count: number }[];
  eventsByType: { type: EventType; count: number }[];
  revenueByMonth: { month: string; revenue: number }[];
}
