import Navbar from "@/components/home/Navbar";
import Hero from "@/components/home/Hero";
import Features from "@/components/home/Features";
import HowItWorks from "@/components/home/HowItWorks";
import Architecture from "@/components/home/Architecture";
import WhyAxiomAI from "@/components/home/WhyAxiomAI";
import DashboardPreview from "@/components/home/DashboardPreview";
import FAQ from "@/components/home/FAQ";
import CTA from "@/components/home/CTA";
import Footer from "@/components/home/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <Hero />

      <Features />

      <HowItWorks />

      <Architecture />

      <WhyAxiomAI />

      <DashboardPreview />

      <FAQ />

      <CTA />

      <Footer />

    </div>
  );
}

export default Home;
