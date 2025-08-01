import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, FileText, Shield, MessageSquare, Brain, Scale } from "lucide-react";

const LegalFeatures = () => {
  const features = [
    {
      icon: Search,
      title: "Natural Language Query",
      description: "Ask complex legal questions in plain English and get precise, referenced answers from our curated legal database.",
      color: "text-legal-blue"
    },
    {
      icon: FileText,
      title: "Contract Analysis",
      description: "Upload contracts and get instant risk assessments, unusual clause detection, and compliance recommendations.",
      color: "text-legal-navy"
    },
    {
      icon: Brain,
      title: "AI-Powered Research",
      description: "Leverage fine-tuned LLMs trained on legal datasets for accurate case law research and precedent analysis.",
      color: "text-legal-blue"
    },
    {
      icon: MessageSquare,
      title: "Interactive Chat",
      description: "Engage in conversational legal research with memory, allowing for follow-up questions and context building.",
      color: "text-legal-navy"
    },
    {
      icon: Shield,
      title: "Risk Detection",
      description: "Automatically identify potential legal risks, compliance issues, and unusual terms in legal documents.",
      color: "text-legal-blue"
    },
    {
      icon: Scale,
      title: "Paralegal Mode",
      description: "Generate drafts of motions, contracts, legal letters, and other documents with AI assistance.",
      color: "text-legal-navy"
    }
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-br from-background to-legal-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Powerful Legal AI Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive tools designed to revolutionize legal research and document analysis, 
            making legal expertise more accessible and efficient.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-card transition-all duration-300 border border-border bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-legal-blue/10 to-primary-dark/10 flex items-center justify-center mb-4 group-hover:shadow-lg transition-all duration-300`}>
                  <feature.icon className={`w-6 h-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="inline-block p-8 bg-gradient-to-r from-legal-blue to-primary-dark text-primary-foreground border-0">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold">Ready to Transform Your Legal Research?</h3>
              <p className="text-primary-foreground/90">
                Join thousands of legal professionals using AI to work smarter, not harder.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                <Button variant="outline" size="lg" className="px-8 py-3 bg-primary-foreground text-legal-blue rounded-lg font-semibold hover:bg-primary-foreground/90 transition-colors" asChild>
                  <a href="/dashboard">Start Free Trial</a>
                </Button>
                <Button variant="outline" size="lg" className="px-8 py-3 border-2 border-primary-foreground text-primary-foreground rounded-lg font-semibold hover:bg-primary-foreground hover:text-legal-blue transition-colors">
                  Schedule Demo
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default LegalFeatures;