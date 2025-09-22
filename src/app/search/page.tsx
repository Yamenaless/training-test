'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState, Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { 
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination';
import { events, categories } from '@/data/placeholder';
import type { EventData } from '@/types';

const ITEMS_PER_PAGE = 8;

const SearchPageContent = () => {
  const searchParams = useSearchParams();
  const [currentPage, setCurrentPage] = useState(1);
  
  // Get search parameters
  const category = searchParams.get('category');
  const course = searchParams.get('course');
  const city = searchParams.get('city');
  const month = searchParams.get('month');

  // Helper function to format date range for table
  const formatDateRange = (dates: string[]) => {
    if (dates.length === 1) {
      const date = new Date(dates[0]);
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric',
        year: 'numeric'
      });
    }
    
    const startDate = new Date(dates[0]);
    const endDate = new Date(dates[dates.length - 1]);
    
    if (startDate.getMonth() === endDate.getMonth() && startDate.getFullYear() === endDate.getFullYear()) {
      return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${endDate.getDate()}, ${endDate.getFullYear()}`;
    }
    
    return `${startDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${endDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  // Get category name from course name
  const getCategoryFromCourseName = (courseName: string) => {
    const courseLower = courseName.toLowerCase();
    if (courseLower.includes('project') || courseLower.includes('agile')) return 'Project Management';
    if (courseLower.includes('leadership') || courseLower.includes('management')) return 'Leadership & Management';
    if (courseLower.includes('marketing') || courseLower.includes('digital')) return 'Digital Marketing';
    if (courseLower.includes('data') || courseLower.includes('analytics') || courseLower.includes('python')) return 'Data Analytics';
    if (courseLower.includes('development') || courseLower.includes('web') || courseLower.includes('cloud') || courseLower.includes('aws')) return 'Software Development';
    if (courseLower.includes('business') || courseLower.includes('analysis') || courseLower.includes('excel')) return 'Business Analysis';
    if (courseLower.includes('cyber') || courseLower.includes('security')) return 'Cybersecurity';
    if (courseLower.includes('machine') || courseLower.includes('ai')) return 'Data Analytics';
    return 'General';
  };

  // Filter events based on search parameters
  const filteredEvents = useMemo(() => {
    return events.filter((event: EventData) => {
      // Filter by category
      if (category) {
        const eventCategory = getCategoryFromCourseName(event.courseName);
        const selectedCategory = categories.find(cat => cat.slug === category)?.name;
        if (selectedCategory && eventCategory !== selectedCategory) {
          return false;
        }
      }

      // Filter by course (partial match)
      if (course) {
        const courseMatch = event.courseName.toLowerCase().includes(course.toLowerCase().replace('-', ' '));
        if (!courseMatch) return false;
      }

      // Filter by city
      if (city && event.eventCity.toLowerCase() !== city.toLowerCase()) {
        return false;
      }

      // Filter by month
      if (month) {
        const eventMonth = new Date(event.eventDates[0]).toISOString().slice(0, 7); // YYYY-MM
        if (eventMonth !== month) return false;
      }

      return true;
    });
  }, [category, course, city, month]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  // Build filter display text
  const getFilterText = () => {
    const filters = [];
    
    if (category) {
      const categoryName = categories.find(cat => cat.slug === category)?.name;
      if (categoryName) filters.push(`Category: ${categoryName}`);
    }
    
    if (course) {
      filters.push(`Course: ${course.replace('-', ' ')}`);
    }
    
    if (city) {
      filters.push(`City: ${city}`);
    }
    
    if (month) {
      const monthDate = new Date(month + '-01');
      const monthName = monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      filters.push(`Month: ${monthName}`);
    }
    
    return filters.length > 0 ? filters.join(' | ') : 'All Events';
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              Search Results
            </h1>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 leading-relaxed max-w-3xl mb-4">
              {filteredEvents.length} event{filteredEvents.length !== 1 ? 's' : ''} found
            </p>
            <div className="text-lg text-primary-foreground/70">
              <span className="font-medium">Filters: </span>
              {getFilterText()}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="py-16 sm:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length > 0 ? (
            <div className="space-y-8">
              {/* Results Table */}
              <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-primary hover:bg-primary">
                      <TableHead className="text-primary-foreground font-semibold">Course Name</TableHead>
                      <TableHead className="text-primary-foreground font-semibold">Category</TableHead>
                      <TableHead className="text-primary-foreground font-semibold">City</TableHead>
                      <TableHead className="text-primary-foreground font-semibold">Dates</TableHead>
                      <TableHead className="text-primary-foreground font-semibold">Price</TableHead>
                      <TableHead className="text-primary-foreground font-semibold">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {paginatedEvents.map((event) => (
                      <TableRow key={event.id} className="hover:bg-muted/30">
                        <TableCell className="font-medium text-foreground">
                          <div className="max-w-xs">
                            <p className="font-medium line-clamp-2">{event.courseName}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                            {getCategoryFromCourseName(event.courseName)}
                          </span>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <div className="flex items-center">
                            <span className="mr-2">{event.eventCity === 'Virtual' ? '🌐' : '📍'}</span>
                            {event.eventCity}
                          </div>
                        </TableCell>
                        <TableCell className="text-foreground">
                          <span className="text-sm">
                            {formatDateRange(event.eventDates)}
                          </span>
                        </TableCell>
                        <TableCell className="text-foreground font-semibold">
                          {event.eventPrice}
                        </TableCell>
                        <TableCell>
                          <Button 
                            asChild 
                            size="sm"
                            className="bg-accent hover:bg-accent/90 text-accent-foreground"
                          >
                            <Link href={`/events/${event.id}`}>
                              View Details
                            </Link>
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center">
                  <Pagination>
                    <PaginationContent>
                      <PaginationItem>
                        <PaginationPrevious 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage > 1) {
                              handlePageChange(currentPage - 1);
                            }
                          }}
                          className={currentPage <= 1 ? "pointer-events-none opacity-50" : "hover:bg-accent hover:text-accent-foreground"}
                          size="default"
                        />
                      </PaginationItem>
                      
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <PaginationItem key={page}>
                          <PaginationLink
                            href="#"
                            onClick={(e) => {
                              e.preventDefault();
                              handlePageChange(page);
                            }}
                            isActive={currentPage === page}
                            className="hover:bg-accent hover:text-accent-foreground"
                            size="default"
                          >
                            {page}
                          </PaginationLink>
                        </PaginationItem>
                      ))}
                      
                      <PaginationItem>
                        <PaginationNext 
                          href="#"
                          onClick={(e) => {
                            e.preventDefault();
                            if (currentPage < totalPages) {
                              handlePageChange(currentPage + 1);
                            }
                          }}
                          className={currentPage >= totalPages ? "pointer-events-none opacity-50" : "hover:bg-accent hover:text-accent-foreground"}
                          size="default"
                        />
                      </PaginationItem>
                    </PaginationContent>
                  </Pagination>
                </div>
              )}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-16">
              <div className="max-w-md mx-auto">
                <svg className="mx-auto h-24 w-24 text-muted-foreground/50 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="text-2xl font-bold text-foreground mb-4">No events found</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  No events match your search criteria. Please adjust your filters and try again.
                </p>
                <div className="space-y-3">
                  <Button asChild variant="default">
                    <Link href="/">
                      <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      Try New Search
                    </Link>
                  </Button>
                  <div className="text-sm text-muted-foreground">
                    or <Link href="/categories" className="text-accent hover:underline">browse all categories</Link>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

const SearchPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchPageContent />
    </Suspense>
  );
};

export default SearchPage;
