import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { events } from '@/data/placeholder';

const UpcomingEvents = () => {
  // Sort events by date and take the first 6 for featured display
  const upcomingEvents = events
    .sort((a, b) => new Date(a.eventDates[0]).getTime() - new Date(b.eventDates[0]).getTime())
    .slice(0, 6);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDateRange = (dates: string[]) => {
    if (dates.length === 1) {
      return formatDate(dates[0]);
    }
    const startDate = new Date(dates[0]);
    const endDate = new Date(dates[dates.length - 1]);
    
    if (startDate.getMonth() === endDate.getMonth()) {
      return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${endDate.getDate()}, ${endDate.getFullYear()}`;
    }
    return `${formatDate(dates[0])} - ${formatDate(dates[dates.length - 1])}`;
  };

  const getCityFlag = (city: string) => {
    const flags: { [key: string]: string } = {
      'Dubai': '🇦🇪',
      'London': '🇬🇧',
      'Paris': '🇫🇷',
      'Istanbul': '🇹🇷',
      'Manchester': '🇬🇧',
      'Virtual': '🌐'
    };
    return flags[city] || '📍';
  };

  const getDaysUntilEvent = (dateString: string) => {
    const eventDate = new Date(dateString);
    const today = new Date();
    const diffTime = eventDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Past Event';
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    if (diffDays <= 7) return `In ${diffDays} days`;
    if (diffDays <= 30) return `In ${Math.ceil(diffDays / 7)} weeks`;
    return `In ${Math.ceil(diffDays / 30)} months`;
  };

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Upcoming Training Events
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our upcoming training sessions across the globe. Book your spot 
            in these expertly designed programs starting soon.
          </p>
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {upcomingEvents.map((event, index) => (
            <Card 
              key={index} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-border/40 overflow-hidden"
            >
              {/* Event Header */}
              <div className="h-32 bg-gradient-to-br from-accent/20 to-accent/5 relative overflow-hidden p-4">
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                
                {/* Event Status Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                    {getDaysUntilEvent(event.eventDates[0])}
                  </span>
                </div>

                {/* Price Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-sm font-bold text-foreground">
                      {event.eventPrice}
                    </span>
                  </div>
                </div>

                {/* City Info */}
                <div className="absolute bottom-4 left-4">
                  <div className="flex items-center text-sm font-medium text-accent">
                    <span className="mr-2 text-base">{getCityFlag(event.eventCity)}</span>
                    {event.eventCity}
                  </div>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="mb-2">
                  <div className="text-sm text-accent font-medium mb-1">
                    {formatDateRange(event.eventDates)}
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors line-clamp-2">
                  {event.courseName}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <p className="text-muted-foreground mb-6 line-clamp-3 text-sm leading-relaxed">
                  {event.courseOutline}
                </p>

                {/* Event Details */}
                <div className="space-y-2 mb-6">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <svg className="h-4 w-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span>{event.eventDates.length} day{event.eventDates.length > 1 ? 's' : ''} training</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-muted-foreground">
                    <svg className="h-4 w-4 mr-2 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{event.eventCity === 'Virtual' ? 'Online Training' : `${event.eventCity} Training Center`}</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex gap-2">
                  <Button 
                    asChild 
                    size="sm" 
                    className="flex-1 group-hover:bg-accent group-hover:text-accent-foreground"
                  >
                    <Link href={`/events/${event.id}`}>
                      Book Now
                    </Link>
                  </Button>
                  <Button 
                    asChild 
                    variant="outline" 
                    size="sm"
                    className="px-3"
                  >
                    <Link href={`/events/${event.id}`}>
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <div className="mb-6">
            <p className="text-muted-foreground">
              Looking for more training options?
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline" size="lg" className="px-8">
              <Link href="/events">
                View All Events
                <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </Link>
            </Button>
            <Button asChild size="lg" className="px-8">
              <Link href="/corporate">
                Corporate Training
                <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpcomingEvents;


