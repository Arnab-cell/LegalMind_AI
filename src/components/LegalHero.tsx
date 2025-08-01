import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Upload, MessageSquare, FileCheck } from "lucide-react";
import heroImage from "@/assets/legal-hero.jpg";

const LegalHero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-legal-light to-background">
      {/* Hero Content */}
      <div className="container mx-auto px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-legal-blue/10 border border-legal-blue/20">
                <span className="text-legal-blue text-sm font-medium">AI-Powered Legal Research</span>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">
                Your AI-Powered
                <span className="bg-gradient-to-r from-legal-blue to-primary-dark bg-clip-text text-transparent"> Legal Research</span>
                <br />Assistant
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed">
                Transform complex legal research with AI. Get instant answers, analyze contracts, 
                and access case law with natural language queries. Built for lawyers, by lawyers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button variant="legal" size="lg" className="text-lg px-8" asChild>
                <a href="/dashboard">
                  Start Research
                  <Search className="w-5 h-5" />
                </a>
              </Button>
              <Button variant="legal-outline" size="lg" className="text-lg px-8">
                Watch Demo
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-8 pt-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-legal-blue">10k+</div>
                <div className="text-sm text-muted-foreground">Legal Queries</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-legal-blue">99.9%</div>
                <div className="text-sm text-muted-foreground">Accuracy</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-legal-blue">500+</div>
                <div className="text-sm text-muted-foreground">Law Firms</div>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Demo */}
          <div className="relative">
            <Card className="p-6 bg-card/50 backdrop-blur-sm border border-border shadow-card">
              <div className="space-y-6">
                <div className="flex items-center space-x-3">
                  <MessageSquare className="w-6 h-6 text-legal-blue" />
                  <h3 className="text-lg font-semibold">Try LegalMind AI</h3>
                </div>

                <div className="space-y-4">
                  <div className="relative">
                    <Input 
                      placeholder="Ask me anything about contract law, case precedents, or legal procedures..."
                      className="pr-12 h-12 text-base"
                    />
                    <Button 
                      size="sm" 
                      variant="legal"
                      className="absolute right-2 top-2 h-8 w-8 p-0"
                    >
                      <Search className="w-4 h-4" />
                    </Button>
                  </div>

                  <div className="border-t border-border pt-4">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-sm font-medium text-foreground">Upload Contract</span>
                      <FileCheck className="w-4 h-4 text-legal-blue" />
                    </div>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-legal-blue/50 transition-colors cursor-pointer">
                      <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                      <p className="text-sm text-muted-foreground">Drop PDF here or click to upload</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <Button variant="legal-ghost" size="sm" className="justify-start">
                    Contract Analysis
                  </Button>
                  <Button variant="legal-ghost" size="sm" className="justify-start">
                    Case Research
                  </Button>
                  <Button variant="legal-ghost" size="sm" className="justify-start">
                    Risk Assessment
                  </Button>
                  <Button variant="legal-ghost" size="sm" className="justify-start">
                    Legal Drafting
                  </Button>
                </div>
              </div>
            </Card>

            {/* Background Hero Image */}
            <div className="absolute -z-10 top-8 right-8 w-64 h-64 opacity-20">
              <img 
                src={heroImage} 
                alt="Legal AI Technology" 
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalHero;