import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

const Testimonials = () => {
  const testimonials = [
    {
      id: "testimonial-1",
      name: "Sarah Johnson",
      company: "Microsoft",
      role: "Senior Project Manager",
      quote: "The Project Management course completely transformed how I approach complex projects. The practical insights and real-world case studies were invaluable. I was promoted within 3 months of completing the program!",
      avatar: "SJ"
    },
    {
      id: "testimonial-2", 
      name: "David Chen",
      company: "Amazon",
      role: "Data Analytics Lead",
      quote: "Outstanding training quality! The Data Analytics program gave me the skills I needed to transition into a leadership role. The instructors were industry experts who provided personalized guidance throughout.",
      avatar: "DC"
    },
    {
      id: "testimonial-3",
      name: "Emma Rodriguez",
      company: "Deloitte",
      role: "Digital Marketing Director",
      quote: "LearnPro's Digital Marketing course was comprehensive and up-to-date with the latest trends. The hands-on approach and networking opportunities were exceptional. Highly recommended for career growth!",
      avatar: "ER"
    },
    {
      id: "testimonial-4",
      name: "Michael Thompson",
      company: "IBM",
      role: "Software Development Manager",
      quote: "The Full-Stack Development program exceeded my expectations. The curriculum was perfectly structured, and the support from instructors was phenomenal. It's definitely worth the investment in your career.",
      avatar: "MT"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            What Our Students Say
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover how our training programs have helped professionals advance 
            their careers and achieve their goals.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id} 
              className="border-border/40 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-8">
                {/* Quote */}
                <div className="mb-6">
                  <svg className="w-8 h-8 text-accent mb-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z"/>
                  </svg>
                  <p className="text-muted-foreground leading-relaxed italic text-lg">
                    &quot;{testimonial.quote}&quot;
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex items-center">
                  {/* Avatar */}
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold text-lg mr-4 flex-shrink-0">
                    {testimonial.avatar}
                  </div>
                  
                  {/* Details */}
                  <div>
                    <div className="font-semibold text-foreground text-lg">
                      {testimonial.name}
                    </div>
                    <div className="text-muted-foreground text-sm">
                      {testimonial.role}
                    </div>
                    <div className="text-accent font-medium text-sm">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-6">
            Join thousands of professionals who have transformed their careers with us
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/testimonials" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border border-border/40 text-foreground font-semibold hover:bg-muted/50 transition-colors"
            >
              Read More Reviews
            </a>
            <Link 
              href="/categories" 
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-accent text-accent-foreground font-semibold hover:bg-accent/90 transition-colors"
            >
              Start Your Journey
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;

