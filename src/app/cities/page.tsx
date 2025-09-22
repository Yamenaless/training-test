import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { venues } from '@/data/placeholder';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Training Venues - LearnPro',
  description: 'We deliver courses in leading cities worldwide and online. Explore our training venues and find the perfect location for your professional development.',
};

const CitiesPage = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Explore Training Venues
            </h1>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 leading-relaxed max-w-3xl">
              We deliver courses in leading cities worldwide and online.
            </p>
          </div>
        </div>
      </section>

      {/* Cities Grid */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8">
            {venues.map((venue) => (
              <Link key={venue.id} href={`/cities/${venue.city.toLowerCase().replace(/\s+/g, '-')}`}>
                <Card 
                  className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-2 cursor-pointer border-border/40 rounded-2xl overflow-hidden bg-card hover:border-accent/50"
                >
                {/* City Image */}
                <div className="relative h-48 w-full overflow-hidden bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <svg className="h-16 w-16 text-accent/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <CardHeader className="pb-4">
                  <CardTitle className="text-xl font-semibold text-foreground group-hover:text-accent transition-colors duration-300">
                    {venue.city}
                  </CardTitle>
                  {venue.country && venue.city !== venue.country && (
                    <p className="text-sm text-muted-foreground font-medium">
                      {venue.country}
                    </p>
                  )}
                </CardHeader>

                <CardContent className="space-y-4">
                  <CardDescription className="text-muted-foreground leading-relaxed">
                    {venue.city === 'Virtual' 
                      ? 'Join our interactive online training sessions from anywhere in the world with our virtual classroom technology.'
                      : `Professional training programs available in ${venue.city}. Experience world-class education in this dynamic location.`
                    }
                  </CardDescription>
                  
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center space-x-2">
                      <svg 
                        className="h-4 w-4 text-accent" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" 
                        />
                      </svg>
                      <span className="text-sm font-medium text-foreground">
                        {venue.name}
                      </span>
                    </div>
                    
                    <div className="flex items-center text-accent group-hover:translate-x-1 transition-transform duration-300">
                      <span className="text-sm font-medium mr-1">View</span>
                      <svg 
                        className="h-4 w-4" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path 
                          strokeLinecap="round" 
                          strokeLinejoin="round" 
                          strokeWidth={2} 
                          d="M17 8l4 4m0 0l-4 4m4-4H3" 
                        />
                      </svg>
                    </div>
                  </div>
                  
                  {venue.address && (
                    <div className="pt-2 border-t border-border/50">
                      <div className="flex items-start space-x-2">
                        <svg 
                          className="h-3 w-3 text-muted-foreground mt-0.5 flex-shrink-0" 
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" 
                          />
                          <path 
                            strokeLinecap="round" 
                            strokeLinejoin="round" 
                            strokeWidth={2} 
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" 
                          />
                        </svg>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {venue.address}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default CitiesPage;
