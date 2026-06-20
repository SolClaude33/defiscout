import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import ScoutSection from "@/components/ScoutSection";
import HowItWorks from "@/components/HowItWorks";
import Coverage from "@/components/Coverage";
import ValueProps from "@/components/ValueProps";
import Agent from "@/components/Agent";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <ScoutSection />
        <HowItWorks />
        <Coverage />
        <ValueProps />
        <Agent />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
