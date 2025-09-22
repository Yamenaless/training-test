export interface Category {
  id: string;
  name: string;
  description: string;
  slug: string;
  imageUrl?: string;
  courseCount?: number;
}

export interface Venue {
  id: string;
  name: string;
  city: string;
  country: string;
  address?: string;
  timezone?: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: number; // in days
  type: 'in-class' | 'online' | 'hybrid' | 'self-paced';
  categoryId: string;
  category?: Category;
  price?: number;
  currency?: string;
  imageUrl?: string;
  slug: string;
  prerequisites?: string[];
  learningOutcomes?: string[];
  featured?: boolean;
  content?: string; // Detailed course content with HTML formatting
}

export interface Event {
  id: string;
  courseId: string;
  course?: Course;
  venueId: string;
  venue?: Venue;
  startDate: Date;
  endDate: Date;
  price: number;
  currency: string;
  maxParticipants?: number;
  currentParticipants?: number;
  status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
  instructorName?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  isActive?: boolean;
}

export interface FeaturedSection {
  title: string;
  subtitle?: string;
  items: Category[] | Course[];
}

export interface EventData {
  id: string;
  courseName: string;
  courseOutline: string;
  eventCity: string;
  eventDates: string[];
  eventPrice: string;
}
