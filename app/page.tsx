import FeaturesShare from "@/components/landing/FeaturesShare";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import LiveCardPreview from "@/components/landing/LiveCardPreview";
import Problem from "@/components/landing/Problem";
import TemplateGallery from "@/components/landing/TemplateGallery";
import Testimonials from "@/components/landing/Testimonials";
import CardComparison from "@/components/landing/CardComparison";
import PricingComparison from "@/components/landing/PricingComparison";
import PricingPlans from "@/components/landing/PricingPlans";

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <HowItWorks />
      <FeaturesShare />
      <LiveCardPreview />
      <TemplateGallery />
      <CardComparison />
      <PricingPlans />
      <PricingComparison />
      <Testimonials />
      <FinalCTA />
      <Footer />
    </>
  );
}
