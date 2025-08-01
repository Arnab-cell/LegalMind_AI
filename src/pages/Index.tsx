import LegalHeader from "@/components/LegalHeader";
import LegalHero from "@/components/LegalHero";
import LegalFeatures from "@/components/LegalFeatures";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <LegalHeader />
      <LegalHero />
      <LegalFeatures />
    </div>
  );
};

export default Index;