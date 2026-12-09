import Hero from "../components/Hero";
import ServicesSection from "../components/ServicesSection";
import HowItWorks from "../components/HowItWorks";
import WhyChooseUs from "../components/WhyChooseUs";
import ClinicLocation from "../components/ClinicLocation";
import FAQ from "../components/FAQ";
import FinalCTA from "../components/FinalCTA";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#183238]">
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <WhyChooseUs />
      <ClinicLocation />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
