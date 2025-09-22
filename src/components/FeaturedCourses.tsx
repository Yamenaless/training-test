import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { featuredCourses, categories } from '@/data/placeholder';

const FeaturedCourses = () => {
  const getCategoryName = (categoryId: string) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.name || 'General';
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'in-class':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'online':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'hybrid':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatType = (type: string) => {
    switch (type) {
      case 'in-class':
        return 'In-Class';
      case 'online':
        return 'Online';
      case 'hybrid':
        return 'Hybrid';
      case 'self-paced':
        return 'Self-Paced';
      default:
        return type;
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Featured Courses
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our most popular and highly-rated courses, carefully selected to help you 
            advance your career and develop in-demand skills.
          </p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredCourses.map((course) => (
            <Card 
              key={course.id} 
              className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer border-border/40 overflow-hidden"
            >
              {/* Course Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-accent/20 to-accent/5 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTypeColor(course.type)}`}>
                    {formatType(course.type)}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <div className="bg-white/90 dark:bg-black/90 backdrop-blur-sm rounded-lg px-2 py-1">
                    <span className="text-sm font-semibold text-foreground">
                      {course.duration} days
                    </span>
                  </div>
                </div>
                {/* Decorative Pattern */}
                <div className="absolute bottom-0 right-0 w-32 h-32 opacity-10">
                  <svg viewBox="0 0 100 100" className="w-full h-full text-accent">
                    <circle cx="50" cy="50" r="40" fill="currentColor" />
                    <circle cx="70" cy="30" r="20" fill="currentColor" />
                    <circle cx="30" cy="70" r="15" fill="currentColor" />
                  </svg>
                </div>
              </div>

              <CardHeader className="pb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-accent font-medium">
                    {getCategoryName(course.categoryId)}
                  </span>
                  <div className="flex items-center">
                    <svg className="h-4 w-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm text-muted-foreground">4.8</span>
                  </div>
                </div>
                <CardTitle className="text-xl group-hover:text-accent transition-colors line-clamp-2">
                  {course.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="pt-0">
                <CardDescription className="mb-4 line-clamp-3 text-sm leading-relaxed">
                  {course.description}
                </CardDescription>

                {/* Learning Outcomes Preview */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-foreground mb-2">What you&apos;ll learn:</h4>
                  <ul className="space-y-1">
                    {course.learningOutcomes?.slice(0, 2).map((outcome, index) => (
                      <li key={index} className="flex items-start text-xs text-muted-foreground">
                        <svg className="h-3 w-3 text-green-500 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        <span className="line-clamp-1">{outcome}</span>
                      </li>
                    ))}
                    {(course.learningOutcomes?.length || 0) > 2 && (
                      <li className="text-xs text-accent ml-5">
                        +{(course.learningOutcomes?.length || 0) - 2} more outcomes
                      </li>
                    )}
                  </ul>
                </div>

                {/* Price and CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border/40">
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-foreground">
                      £{course.price?.toLocaleString()}
                    </span>
                    <span className="text-sm text-muted-foreground ml-1">
                      {course.currency}
                    </span>
                  </div>
                  <Button asChild size="sm" className="group-hover:bg-accent group-hover:text-accent-foreground">
                    <Link href={`/courses/${course.slug}`}>
                      View Details
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Button asChild variant="outline" size="lg" className="px-8">
            <Link href="/courses">
              View All Courses
              <svg className="ml-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedCourses;
