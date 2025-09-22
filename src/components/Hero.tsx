'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { categories, venues } from '@/data/placeholder';

const Hero = () => {
  const router = useRouter();
  const [searchParams, setSearchParams] = useState({
    category: '',
    course: '',
    city: '',
    month: ''
  });
  // Generate dynamic months (current month + next 6 months)
  const generateMonthOptions = () => {
    const months = [];
    const today = new Date();
    
    for (let i = 0; i < 7; i++) {
      const date = new Date(today.getFullYear(), today.getMonth() + i, 1);
      const monthName = date.toLocaleString('en-US', { month: 'long', year: 'numeric' });
      const monthValue = date.toISOString().slice(0, 7); // YYYY-MM format
      months.push({ value: monthValue, label: monthName });
    }
    
    return months;
  };

  const monthOptions = generateMonthOptions();

  const handleSearch = () => {
    const queryParams = new URLSearchParams();
    
    if (searchParams.category) queryParams.set('category', searchParams.category);
    if (searchParams.course) queryParams.set('course', searchParams.course);
    if (searchParams.city) queryParams.set('city', searchParams.city);
    if (searchParams.month) queryParams.set('month', searchParams.month);
    
    router.push(`/search?${queryParams.toString()}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-background to-muted/20 py-16 sm:py-24 lg:py-32">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center rounded-full border border-border/40 bg-background/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500 mr-2" />
            Trusted by 10,000+ professionals worldwide
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground mb-6">
            Transform Your Career with
            <span className="text-accent block mt-2">
              Expert-Led Training
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Unlock your potential with our comprehensive training courses. 
            From project management to digital skills, we provide the knowledge 
            and certifications you need to excel in today&apos;s competitive market.
          </p>

          {/* Advanced Search Bar */}
          <div className="max-w-6xl mx-auto mb-8">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-3 p-4 bg-white/95 backdrop-blur-sm rounded-2xl shadow-lg border border-border/20">
              {/* Category Dropdown */}
              <div className="space-y-2 text-left">
                <label htmlFor="category-select" className="block text-sm font-medium text-muted-foreground">
                  Category
                </label>
                <Select onValueChange={(value) => setSearchParams(prev => ({ ...prev, category: value === 'all' ? '' : value }))}>
                  <SelectTrigger 
                    id="category-select"
                    className="search-select-trigger h-12 rounded-xl border-border/40 bg-background/50 text-base w-full"
                  >
                    <SelectValue placeholder="All Categories" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.slug}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Course Dropdown */}
              <div className="space-y-2 text-left">
                <label htmlFor="course-select" className="block text-sm font-medium text-muted-foreground">
                  Course
                </label>
                <Select onValueChange={(value) => setSearchParams(prev => ({ ...prev, course: value === 'all' ? '' : value }))}>
                  <SelectTrigger 
                    id="course-select"
                    className="search-select-trigger h-12 rounded-xl border-border/40 bg-background/50 text-base w-full"
                  >
                    <SelectValue placeholder="All Courses" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Courses</SelectItem>
                    <SelectItem value="project-management">Project Management</SelectItem>
                    <SelectItem value="leadership">Leadership & Management</SelectItem>
                    <SelectItem value="digital-marketing">Digital Marketing</SelectItem>
                    <SelectItem value="data-analytics">Data Analytics</SelectItem>
                    <SelectItem value="software-development">Software Development</SelectItem>
                    <SelectItem value="business-analysis">Business Analysis</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* City Dropdown */}
              <div className="space-y-2 text-left">
                <label htmlFor="city-select" className="block text-sm font-medium text-muted-foreground">
                  City
                </label>
                <Select onValueChange={(value) => setSearchParams(prev => ({ ...prev, city: value === 'all' ? '' : value }))}>
                  <SelectTrigger 
                    id="city-select"
                    className="search-select-trigger h-12 rounded-xl border-border/40 bg-background/50 text-base w-full"
                  >
                    <SelectValue placeholder="All Cities" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Cities</SelectItem>
                    {venues.map((venue) => (
                      <SelectItem key={venue.id} value={venue.city.toLowerCase()}>
                        {venue.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Month Dropdown */}
              <div className="space-y-2 text-left">
                <label htmlFor="month-select" className="block text-sm font-medium text-muted-foreground">
                  Month
                </label>
                <Select onValueChange={(value) => setSearchParams(prev => ({ ...prev, month: value === 'all' ? '' : value }))}>
                  <SelectTrigger 
                    id="month-select"
                    className="search-select-trigger h-12 rounded-xl border-border/40 bg-background/50 text-base w-full"
                  >
                    <SelectValue placeholder="Any Month" className="truncate" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Any Month</SelectItem>
                    {monthOptions.map((month) => (
                      <SelectItem key={month.value} value={month.value}>
                        {month.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Search Button */}
              <div className="space-y-2 text-left">
                <label className="block text-sm font-medium text-transparent">
                  Search
                </label>
                <Button 
                  onClick={handleSearch}
                  size="lg" 
                  className="w-full h-12 rounded-xl bg-accent hover:bg-accent/90 text-accent-foreground font-semibold shadow-md"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button asChild size="lg" className="w-full sm:w-auto h-12 px-8 text-base">
              <Link href="/categories">
                Explore Courses
              </Link>
            </Button>
            <Button 
              asChild 
              variant="outline" 
              size="lg" 
              className="w-full sm:w-auto h-12 px-8 text-base"
            >
              <Link href="/corporate">
                Corporate Training
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                500+
              </div>
              <div className="text-sm text-muted-foreground">
                Expert Courses
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                10k+
              </div>
              <div className="text-sm text-muted-foreground">
                Graduates
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                50+
              </div>
              <div className="text-sm text-muted-foreground">
                Countries
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                98%
              </div>
              <div className="text-sm text-muted-foreground">
                Satisfaction
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/2 left-4 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
      <div className="absolute top-1/2 right-4 w-72 h-72 bg-accent/10 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-accent/5 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000" />
    </section>
  );
};

export default Hero;
