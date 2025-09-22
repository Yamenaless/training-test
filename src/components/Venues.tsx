import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Venues = () => {
  const venues = [
    {
      id: "venue-1",
      city: "London",
      country: "United Kingdom",
      description: "World-class training in the heart of London's financial district.",
      coursesCount: "50+ courses",
      highlight: "Most Popular",
      gradient: "from-blue-500/20 to-indigo-600/20"
    },
    {
      id: "venue-2",
      city: "Dubai",
      country: "United Arab Emirates", 
      description: "Premium training facilities in Dubai's business hub.",
      coursesCount: "40+ courses",
      highlight: "New Location",
      gradient: "from-amber-500/20 to-orange-600/20"
    },
    {
      id: "venue-3",
      city: "Istanbul",
      country: "Turkey",
      description: "Strategic training location bridging Europe and Asia.",
      coursesCount: "35+ courses",
      highlight: "Growing Fast",
      gradient: "from-emerald-500/20 to-teal-600/20"
    },
    {
      id: "venue-4",
      city: "Paris",
      country: "France",
      description: "Elegant training spaces in the City of Light.",
      coursesCount: "45+ courses",
      highlight: "Premium Venue",
      gradient: "from-purple-500/20 to-pink-600/20"
    },
    {
      id: "venue-5",
      city: "Manchester",
      country: "United Kingdom",
      description: "Modern facilities in Manchester's thriving tech quarter.",
      coursesCount: "30+ courses",
      highlight: "Tech Hub",
      gradient: "from-red-500/20 to-rose-600/20"
    },
    {
      id: "venue-6",
      city: "Virtual",
      country: "Online Worldwide",
      description: "Join from anywhere with our interactive online platform.",
      coursesCount: "All courses",
      highlight: "24/7 Access",
      gradient: "from-cyan-500/20 to-blue-600/20"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Explore Our Training Venues
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            We offer training in major cities worldwide. Choose the location that fits you best, 
            or join us online from anywhere in the world.
          </p>
        </div>

        {/* Venues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {venues.map((venue) => (
            <Card 
              key={venue.id}
              className="group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-border/40 overflow-hidden"
            >
              {/* Card Background with Gradient */}
              <div className={`h-48 bg-gradient-to-br ${venue.gradient} relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 bg-grid-pattern opacity-10" />
                
                {/* Highlight Badge */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-accent text-accent-foreground">
                    {venue.highlight}
                  </span>
                </div>

                {/* Course Count Badge */}
                <div className="absolute top-4 right-4">
                  <div className="bg-background/90 backdrop-blur-sm rounded-lg px-3 py-1">
                    <span className="text-sm font-semibold text-foreground">
                      {venue.coursesCount}
                    </span>
                  </div>
                </div>

                {/* City Icon/Illustration Placeholder */}
                <div className="absolute bottom-4 right-4 w-16 h-16 opacity-20">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
                    <rect x="20" y="60" width="15" height="30" fill="currentColor" />
                    <rect x="40" y="45" width="15" height="45" fill="currentColor" />
                    <rect x="60" y="30" width="15" height="60" fill="currentColor" />
                    <rect x="25" y="55" width="5" height="5" fill="white" />
                    <rect x="45" y="40" width="5" height="5" fill="white" />
                    <rect x="65" y="25" width="5" height="5" fill="white" />
                  </svg>
                </div>
              </div>

              <CardContent className="p-6">
                {/* City Info */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-accent transition-colors mb-1">
                    {venue.city}
                  </h3>
                  <p className="text-sm text-muted-foreground font-medium">
                    {venue.country}
                  </p>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {venue.description}
                </p>

                {/* CTA Button */}
                <Button 
                  asChild 
                  className="w-full group-hover:bg-accent group-hover:text-accent-foreground"
                  variant="outline"
                >
                  <Link href={`/venues/${venue.city.toLowerCase()}`}>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    View Courses
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="text-center p-8 rounded-2xl bg-muted/30 border border-border/40">
          <h3 className="text-2xl font-bold text-foreground mb-4">
            Can&apos;t Find Your City?
          </h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            We&apos;re constantly expanding to new locations. Contact us about bringing 
            our training programs to your city, or explore our comprehensive online offerings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline" size="lg">
              <Link href="/venues">
                View All Locations
              </Link>
            </Button>
            <Button asChild size="lg">
              <Link href="/contact">
                Request New Location
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Venues;


