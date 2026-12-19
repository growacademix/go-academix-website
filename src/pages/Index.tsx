import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { SocialProof } from "@/components/SocialProof";
import { PressMentions } from "@/components/PressMentions";
import { CostComparison } from "@/components/CostComparison";
import { Footer } from "@/components/Footer";
import { Seo } from "@/components/Seo";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="GO ACADEMIX - The Future of Healthcare Certificate Learning"
        description="One software platform for Healthcare schools. Enrollment, compliance, learning, and reporting in a single place, built by school owners who get it."
        path="/"
      />
      <Header />
      <main>
        <Hero />
        <SocialProof />
        <PressMentions />
        <CostComparison />
        <Problem />
        <Solution />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
