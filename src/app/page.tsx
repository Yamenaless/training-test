import Hero from '@/components/Hero';
import FeaturedCategories from '@/components/FeaturedCategories';
import UpcomingEvents from '@/components/UpcomingEvents';
import Venues from '@/components/Venues';
import CallToAction from '@/components/CallToAction';
import FAQs from '@/components/FAQs';
import Testimonials from '@/components/Testimonials';
import Accreditation from '@/components/Accreditation';

export default function Home() {
  return (
    <div className="w-full">
      <Hero />
      <FeaturedCategories />
      <UpcomingEvents />
      <Venues />
      <CallToAction />
      <FAQs />
      <Testimonials />
      <Accreditation />
    </div>
  );
}
