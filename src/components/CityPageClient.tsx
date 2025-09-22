'use client';

import { useState, useMemo } from 'react';
import { Input } from '@/components/ui/input';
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
import { events, courses, categories } from '@/data/placeholder';
import type { Venue } from '@/types';

interface CityPageClientProps {
  venue: Venue;
}

const ITEMS_PER_PAGE = 8;

// Helper function to get category name from course name
const getCategoryFromCourseName = (courseName: string) => {
  // Find matching course by name similarity
  const matchingCourse = courses.find(course => 
    course.title.toLowerCase().includes(courseName.toLowerCase().split(' ')[0]) ||
    courseName.toLowerCase().includes(course.title.toLowerCase().split(' ')[0])
  );
  
  if (matchingCourse) {
    const category = categories.find(cat => cat.id === matchingCourse.categoryId);
    return category?.name || 'General';
  }
  
  // Fallback category mapping based on course name keywords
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

// Helper function to calculate duration from event dates
const calculateDuration = (eventDates: string[]) => {
  if (eventDates.length < 2) return '1 day';
  
  const startDate = new Date(eventDates[0]);
  const endDate = new Date(eventDates[eventDates.length - 1]);
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  return `${diffDays} day${diffDays !== 1 ? 's' : ''}`;
};

// Helper function to format date
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric', 
    year: 'numeric' 
  });
};

const CityPageClient = ({ venue }: CityPageClientProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  // Filter events by city and search term
  const filteredEvents = useMemo(() => {
    return events
      .filter(event => event.eventCity.toLowerCase() === venue.city.toLowerCase())
      .filter(event => 
        event.courseName.toLowerCase().includes(searchTerm.toLowerCase())
      );
  }, [venue.city, searchTerm]);

  // Calculate pagination
  const totalPages = Math.ceil(filteredEvents.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const paginatedEvents = filteredEvents.slice(startIndex, endIndex);

  // Reset to page 1 when search changes
  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleClearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar with Clear Button */}
        <div className="mb-8">
          <div className="flex gap-3 max-w-md">
            <div className="relative flex-1">
              <svg 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
                />
              </svg>
              <Input
                type="text"
                placeholder="Search courses..."
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="pl-10 shadow-sm"
              />
            </div>
            <Button
              onClick={handleClearSearch}
              variant="outline"
              className="px-4 bg-accent text-accent-foreground hover:bg-accent/90 border-accent"
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            {searchTerm ? (
              <>
                        Showing {paginatedEvents.length} of {filteredEvents.length} events matching &quot;{searchTerm}&quot;
              </>
            ) : (
              <>
                Showing {paginatedEvents.length} of {filteredEvents.length} events
              </>
            )}
          </p>
        </div>

        {/* Events Table */}
        <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary">
                <TableHead className="text-primary-foreground font-semibold">Course Name</TableHead>
                <TableHead className="text-primary-foreground font-semibold">Category</TableHead>
                <TableHead className="text-primary-foreground font-semibold">Start Date</TableHead>
                <TableHead className="text-primary-foreground font-semibold">Duration</TableHead>
                <TableHead className="text-primary-foreground font-semibold">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedEvents.length > 0 ? (
                paginatedEvents.map((event, index) => (
                  <TableRow key={`${event.courseName}-${index}`} className="hover:bg-muted/30">
                    <TableCell className="font-medium text-foreground">
                      <div className="max-w-xs">
                        <p className="font-medium">{event.courseName}</p>
                        <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                          {event.courseOutline}
                        </p>
                      </div>
                    </TableCell>
                    <TableCell className="text-foreground">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/10 text-accent">
                        {getCategoryFromCourseName(event.courseName)}
                      </span>
                    </TableCell>
                    <TableCell className="text-foreground">
                      {formatDate(event.eventDates[0])}
                    </TableCell>
                    <TableCell className="text-foreground">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary">
                        {calculateDuration(event.eventDates)}
                      </span>
                    </TableCell>
                    <TableCell className="text-foreground font-semibold">
                      {event.eventPrice}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-12 text-muted-foreground">
                    {searchTerm ? (
                      <>
                        <svg className="mx-auto h-12 w-12 mb-4 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                        <p className="text-lg font-medium mb-2">No events found</p>
                        <p>Try adjusting your search terms or browse all events.</p>
                      </>
                    ) : (
                      <>
                        <svg className="mx-auto h-12 w-12 mb-4 text-muted-foreground/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                        </svg>
                        <p className="text-lg font-medium mb-2">No events available</p>
                        <p>There are currently no events scheduled in this city.</p>
                      </>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-8 flex justify-center">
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
    </section>
  );
};

export default CityPageClient;
