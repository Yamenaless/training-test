import { notFound } from 'next/navigation';
import { categories, courses } from '@/data/placeholder';
import CategoryPageClient from '@/components/CategoryPageClient';
import type { Metadata } from 'next';

interface CategoryPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find(cat => cat.slug === slug);
  
  if (!category) {
    return {
      title: 'Category Not Found - LearnPro',
    };
  }

  return {
    title: `${category.name} Courses - LearnPro`,
    description: `${category.description} Browse our ${category.name} training courses and enhance your professional skills.`,
  };
}

const CategoryPage = async ({ params }: CategoryPageProps) => {
  const { slug } = await params;
  
  // Find the category by slug
  const category = categories.find(cat => cat.slug === slug);
  
  if (!category) {
    notFound();
  }

  const totalCourses = courses.filter(course => course.categoryId === category.id).length;

  return (
    <div className="min-h-screen bg-background">
      {/* Header Section */}
      <section className="py-16 sm:py-20 bg-gradient-to-r from-primary to-primary/90">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6">
              {category.name}
            </h1>
            <p className="text-xl sm:text-2xl text-primary-foreground/90 leading-relaxed">
              {category.description}
            </p>
            <div className="mt-6 flex items-center space-x-2 text-primary-foreground/80">
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <span className="font-medium">
                {totalCourses} Course{totalCourses !== 1 ? 's' : ''} Available
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Courses Section - Client Component */}
      <CategoryPageClient category={category} />
    </div>
  );
};

export default CategoryPage;