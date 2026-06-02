import Categories from "../../sections/Categories";
import CTABanner from "../../sections/CTABanner";
import DeveloperSpotlight from "../../sections/DeveloperSpotlight";
import FeaturedApps from "../../sections/FeaturedApps";
import Hero from "../../sections/Hero";
import HowItWorks from "../../sections/HowItWorks";
import StatsBar from "../../sections/StatsBar";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Hero />
      <FeaturedApps />
      <DeveloperSpotlight />
      <Categories />
      <StatsBar />
      <HowItWorks />
      <CTABanner />
    </div>
  );
}

