import HeroSection from '../components/home/HeroSection';
import StatsSection from '../components/home/StatsSection';
import EventSection from '../components/home/EventSection';
import ProductSection from '../components/home/ProductSection';

export default function HomePage() {
  return (
    <div className="paper-texture">
      <HeroSection />
      <StatsSection />
      <EventSection />
      <ProductSection />
    </div>
  );
}
