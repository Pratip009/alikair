import ContactInfoCard from "@/components/ContactInfoCard";
import ExpertiseSection from "@/components/ExpertiseSection";
import FeaturedJobs from "@/components/FeaturedJobs";
import HeroSection from "@/components/HeroSection";
import PerfectMatchSection from "@/components/PerfectMatchSection";
import TestimonialSlider from "@/components/TestimonialSlider";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ContactInfoCard />
      <ExpertiseSection />
      <FeaturedJobs />
      <TestimonialSlider />
      <PerfectMatchSection />
    </>
  );
}
