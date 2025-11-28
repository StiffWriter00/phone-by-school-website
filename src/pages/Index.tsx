import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import AppsEcosystem from "@/components/AppsEcosystem";
import ProductIntro from "@/components/ProductIntro";
import HowItWorks from "@/components/HowItWorks";
import ProblemsWeSolve from "@/components/ProblemsWesolve";
import MissionSection from "@/components/MissionSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16">
        <Hero />
        <ProblemSection />
        <AppsEcosystem />
        <ProductIntro />
        <HowItWorks />
        <ProblemsWeSolve />
        <MissionSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
