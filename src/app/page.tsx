import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { ValuePropositions } from "@/components/landing/ValuePropositions";
import { ContinuityPromise } from "@/components/landing/ContinuityPromise";
import { Testimonial } from "@/components/landing/Testimonial";
import { Footer } from "@/components/landing/Footer";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <ValuePropositions />
        <ContinuityPromise />
        <Testimonial />
      </main>
      <Footer />
    </div>
  );
}
