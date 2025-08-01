import { Button } from "@/components/ui/button";
import { Scale, Brain, FileText, Users } from "lucide-react";

const LegalHeader = () => {
  return (
    <header className="bg-background border-b border-border">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-legal-blue to-primary-dark rounded-lg">
              <Brain className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">LegalMind AI</h1>
              <p className="text-xs text-muted-foreground">AI-Powered Legal Research</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#research" className="text-foreground hover:text-legal-blue transition-colors">
              Research
            </a>
            <a href="#analysis" className="text-foreground hover:text-legal-blue transition-colors">
              Analysis
            </a>
            <a href="#documents" className="text-foreground hover:text-legal-blue transition-colors">
              Documents
            </a>
            <a href="#about" className="text-foreground hover:text-legal-blue transition-colors">
              About
            </a>
          </nav>

          <div className="flex items-center space-x-3">
            <Button variant="legal-ghost" size="sm" asChild>
              <a href="/auth">Sign In</a>
            </Button>
            <Button variant="legal" size="sm" asChild>
              <a href="/dashboard">Get Started</a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LegalHeader;