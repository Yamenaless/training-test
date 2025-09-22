import { notFound } from 'next/navigation';
import { venues, events } from '@/data/placeholder';
import CityPageClient from '@/components/CityPageClient';
import type { Metadata } from 'next';

interface CityPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const venue = venues.find(v => 
    v.city.toLowerCase().replace(/\s+/g, '-') === slug.toLowerCase() ||
    v.city.toLowerCase() === slug.toLowerCase()
  );
  
  if (!venue) {
    return {
      title: 'City Not Found - LearnPro',
    };
  }

  const eventsCount = events.filter(event => 
    event.eventCity.toLowerCase() === venue.city.toLowerCase()
  ).length;

  return {
    title: `${venue.city} Training Events - LearnPro`,
    description: `Discover ${eventsCount} professional training events in ${venue.city}. Join our expert-led courses and advance your career with hands-on learning experiences.`,
  };
}

const CityPage = async ({ params }: CityPageProps) => {
  const { slug } = await params;
  
  // Find the venue by slug (city name)
  const venue = venues.find(v => 
    v.city.toLowerCase().replace(/\s+/g, '-') === slug.toLowerCase() ||
    v.city.toLowerCase() === slug.toLowerCase()
  );
  
  if (!venue) {
    notFound();
  }

  const totalEvents = events.filter(event => 
    event.eventCity.toLowerCase() === venue.city.toLowerCase()
  ).length;

  const cityDescription = venue.city === 'Virtual' 
    ? 'Join our interactive online training sessions from anywhere in the world. Experience cutting-edge virtual classroom technology with expert instructors and hands-on learning.'
    : `Discover professional training opportunities in ${venue.city}. Our ${venue.name} offers world-class facilities and expert instruction in a dynamic learning environment.`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-primary/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex items-center space-x-3 mb-4">
              <svg className="h-8 w-8 text-primary-foreground/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground">
                {venue.city}
              </h1>
              {venue.country && venue.city !== venue.country && (
                <span className="text-2xl sm:text-3xl text-primary-foreground/70 font-medium">
                  {venue.country}
                </span>
              )}
            </div>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 leading-relaxed mb-6">
              {cityDescription}
            </p>
            <div className="flex flex-wrap items-center gap-6 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                </svg>
                <span className="font-medium">
                  {totalEvents} Event{totalEvents !== 1 ? 's' : ''} Available
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="font-medium">{venue.name}</span>
              </div>
              {venue.address && (
                <div className="flex items-start space-x-2">
                  <svg className="h-5 w-5 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="font-medium">{venue.address}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Events Section - Client Component */}
      <CityPageClient venue={venue} />
    </div>
  );
};

export default CityPage;
