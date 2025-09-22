import { notFound } from 'next/navigation';
import { courses, categories } from '@/data/placeholder';
import CoursePageClient from '@/components/CoursePageClient';
import type { Metadata } from 'next';

interface CoursePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find(c => c.slug === slug);
  
  if (!course) {
    return {
      title: 'Course Not Found - LearnPro',
    };
  }

  const category = categories.find(cat => cat.id === course.categoryId);

  return {
    title: `${course.title} - LearnPro`,
    description: `${course.description} Learn from industry experts in our comprehensive ${course.duration}-day ${category?.name || 'training'} course.`,
  };
}

const CoursePage = async ({ params }: CoursePageProps) => {
  const { slug } = await params;
  
  // Find the course by slug
  const course = courses.find(c => c.slug === slug);
  
  if (!course) {
    notFound();
  }

  const category = categories.find(cat => cat.id === course.categoryId);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 sm:py-28 bg-gradient-to-r from-primary to-primary/90 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            {/* Course Category Badge */}
            {category && (
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6">
                <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span className="font-medium">{category.name}</span>
              </div>
            )}

            {/* Course Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 leading-tight">
              {course.title}
            </h1>

            {/* Course Description */}
            <p className="text-xl sm:text-2xl text-primary-foreground/90 mb-8 leading-relaxed max-w-3xl mx-auto">
              {course.description}
            </p>

            {/* Course Metadata */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/80">
              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">
                  {course.duration} Day{course.duration !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span className="font-medium">Course ID: {course.id}</span>
              </div>

              <div className="flex items-center space-x-2">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="font-medium capitalize">{course.type.replace('-', ' ')}</span>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* Dynamic Content Section - Client Component */}
      <CoursePageClient course={course} />
    </div>
  );
};

export default CoursePage;
