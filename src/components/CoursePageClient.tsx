'use client';

import { useState, useEffect, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Course } from '@/types';

interface CoursePageClientProps {
  course: Course;
}

interface CourseSection {
  id: string;
  title: string;
  content: string;
}

const CoursePageClient = ({ course }: CoursePageClientProps) => {
  const [sections, setSections] = useState<CourseSection[]>([]);
  const [activeSection, setActiveSection] = useState<string>('');
  const contentRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    if (course.content) {
      // Parse the HTML content to extract sections
      const parser = new DOMParser();
      const doc = parser.parseFromString(course.content, 'text/html');
      const h2Elements = doc.querySelectorAll('h2');
      
      const parsedSections: CourseSection[] = [];
      
      h2Elements.forEach((h2, index) => {
        const title = h2.textContent || '';
        const id = title.toLowerCase().replace(/[^a-z0-9]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
        
        // Get content between this h2 and the next h2 (or end of document)
        let content = '';
        let currentElement = h2.nextSibling;
        const nextH2 = h2Elements[index + 1];
        
        while (currentElement && currentElement !== nextH2) {
          if (currentElement.nodeType === Node.ELEMENT_NODE) {
            content += (currentElement as Element).outerHTML;
          } else if (currentElement.nodeType === Node.TEXT_NODE && currentElement.textContent?.trim()) {
            content += currentElement.textContent;
          }
          currentElement = currentElement.nextSibling;
        }
        
        parsedSections.push({ id, title, content: content.trim() });
      });
      
      setSections(parsedSections);
      if (parsedSections.length > 0) {
        setActiveSection(parsedSections[0].id);
      }
    }
  }, [course.content]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = contentRefs.current[sectionId];
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'start',
        inline: 'nearest' 
      });
    }
  };

  const renderContent = (htmlContent: string) => {
    return (
      <div 
        className="prose prose-lg max-w-none"
        dangerouslySetInnerHTML={{ __html: htmlContent }}
      />
    );
  };

  if (!course.content || sections.length === 0) {
    return (
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center py-12">
              <h3 className="text-2xl font-bold text-foreground mb-4">Course Content</h3>
              <p className="text-muted-foreground">
                Detailed course content is currently being prepared. Please check back soon for the complete curriculum.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <Tabs value={activeSection} onValueChange={setActiveSection} className="w-full">
            {/* Navigation Tabs */}
            <div className="sticky top-20 z-40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/40 mb-8 pb-4">
              <TabsList className="grid w-full grid-cols-1 md:grid-cols-3 gap-2 h-auto p-1 bg-muted/50">
                {sections.map((section) => (
                  <TabsTrigger
                    key={section.id}
                    value={section.id}
                    onClick={() => scrollToSection(section.id)}
                    className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-4 py-3 text-sm font-medium rounded-md transition-all hover:bg-accent hover:text-accent-foreground"
                  >
                    {section.title}
                  </TabsTrigger>
                ))}
              </TabsList>
            </div>

            {/* Content Sections */}
            <div className="space-y-16">
              {sections.map((section) => (
                <TabsContent 
                  key={section.id} 
                  value={section.id}
                  className="mt-0"
                >
                  <div 
                    ref={(el) => { contentRefs.current[section.id] = el; }}
                    className="scroll-mt-32"
                  >
                    <div className="mb-8">
                      <h2 className="text-3xl font-bold text-foreground mb-6 pb-3 border-b border-accent/20">
                        {section.title}
                      </h2>
                    </div>
                    
                    <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground">
                      <style jsx global>{`
                        .prose h3 {
                          color: rgb(var(--foreground));
                          font-size: 1.5rem;
                          font-weight: 600;
                          margin-top: 2rem;
                          margin-bottom: 1rem;
                          padding-bottom: 0.5rem;
                          border-bottom: 2px solid rgb(28, 186, 165, 0.2);
                        }
                        
                        .prose p {
                          color: rgb(var(--foreground));
                          line-height: 1.7;
                          margin-bottom: 1.25rem;
                        }
                        
                        .prose ul {
                          margin: 1.5rem 0;
                          padding-left: 1.5rem;
                        }
                        
                        .prose li {
                          color: rgb(var(--foreground));
                          margin-bottom: 0.5rem;
                          line-height: 1.6;
                        }
                        
                        .prose li::marker {
                          color: rgb(28, 186, 165);
                        }
                        
                        .prose strong {
                          color: rgb(28, 186, 165);
                          font-weight: 600;
                        }
                      `}</style>
                      {renderContent(section.content)}
                    </div>
                  </div>
                </TabsContent>
              ))}
            </div>
          </Tabs>
        </div>
      </div>
    </section>
  );
};

export default CoursePageClient;
