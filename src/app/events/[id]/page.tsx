import { notFound } from 'next/navigation';
import { events, courses, categories } from '@/data/placeholder';
import CoursePageClient from '@/components/CoursePageClient';
import type { Metadata } from 'next';

interface EventPageProps {
  params: Promise<{
    id: string;
  }>;
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = events.find(e => e.id === id);
  
  if (!event) {
    return {
      title: 'Event Not Found - LearnPro',
    };
  }

  const startDate = new Date(event.eventDates[0]).toLocaleDateString('en-US', { 
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return {
    title: `${event.courseName} - ${event.eventCity} - LearnPro`,
    description: `${event.courseOutline} Join us in ${event.eventCity} starting ${startDate}. Professional training with expert instructors.`,
  };
}

// Helper function to get category from course name
const getCategoryFromCourseName = (courseName: string) => {
  const courseLower = courseName.toLowerCase();
  if (courseLower.includes('project') || courseLower.includes('agile')) return categories.find(c => c.slug === 'project-management');
  if (courseLower.includes('leadership') || courseLower.includes('management')) return categories.find(c => c.slug === 'leadership-management');
  if (courseLower.includes('marketing') || courseLower.includes('digital')) return categories.find(c => c.slug === 'digital-marketing');
  if (courseLower.includes('data') || courseLower.includes('analytics') || courseLower.includes('python')) return categories.find(c => c.slug === 'data-analytics');
  if (courseLower.includes('development') || courseLower.includes('web') || courseLower.includes('cloud') || courseLower.includes('aws')) return categories.find(c => c.slug === 'software-development');
  if (courseLower.includes('business') || courseLower.includes('analysis') || courseLower.includes('excel')) return categories.find(c => c.slug === 'business-analysis');
  return categories[0]; // Default fallback
};

// Helper function to calculate duration from event dates
const calculateDuration = (eventDates: string[]) => {
  if (eventDates.length < 2) return 1;
  
  const startDate = new Date(eventDates[0]);
  const endDate = new Date(eventDates[eventDates.length - 1]);
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  
  return diffDays;
};

// Helper function to find related course for content
const getRelatedCourse = (courseName: string) => {
  // Try to find a course that matches the event course name
  const relatedCourse = courses.find(course => 
    course.title.toLowerCase().includes(courseName.toLowerCase().split(' ')[0]) ||
    courseName.toLowerCase().includes(course.title.toLowerCase().split(' ')[0])
  );
  
  if (relatedCourse) return relatedCourse;
  
  // If no direct match, find by category
  const category = getCategoryFromCourseName(courseName);
  return courses.find(course => course.categoryId === category?.id) || courses[0];
};

const EventPage = async ({ params }: EventPageProps) => {
  const { id } = await params;
  
  // Find the event by ID
  const event = events.find(e => e.id === id);
  
  if (!event) {
    notFound();
  }

  const category = getCategoryFromCourseName(event.courseName);
  const relatedCourse = getRelatedCourse(event.courseName);
  const duration = calculateDuration(event.eventDates);
  
  // Format start date
  const startDate = new Date(event.eventDates[0]);
  const formattedStartDate = startDate.toLocaleDateString('en-US', { 
    weekday: 'long',
    month: 'long', 
    day: 'numeric', 
    year: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Event Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6">
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
              </svg>
              <span className="font-medium">Live Event</span>
            </div>

            {/* Course Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              {event.courseName}
            </h1>

            {/* Course Description */}
            <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              {event.courseOutline}
            </p>

            {/* Event Metadata */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/80">
              {category && (
                <div className="flex items-center space-x-2">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                  </svg>
                  <span className="font-medium">{category.name}</span>
                </div>
              )}

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">
                  {duration} Day{duration !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="font-medium">Event ID: {event.id}</span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3a2 2 0 012-2h4a2 2 0 012 2v4m-6 0h6M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
                </svg>
                <span className="font-medium">{formattedStartDate}</span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="font-medium">{event.eventCity}</span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                </svg>
                <span className="font-medium text-accent">{event.eventPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Content Section - Client Component */}
      <CoursePageClient course={relatedCourse} />
    </div>
  );
};

export default EventPage;
