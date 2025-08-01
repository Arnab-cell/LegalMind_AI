import { useState, useEffect } from "react";
import { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { supabase } from "@/lib/supabase";
import { useToast } from "@/hooks/use-toast";
import { 
  Brain, 
  Search, 
  FileText, 
  Upload, 
  MessageSquare, 
  History, 
  User as UserIcon,
  LogOut,
  Scale,
  Shield,
  Sparkles
} from "lucide-react";

interface LegalDashboardProps {
  user: User;
}

const LegalDashboard = ({ user }: LegalDashboardProps) => {
  const [query, setQuery] = useState("");
  const [response, setResponse] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [queries, setQueries] = useState<any[]>([]);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const { toast } = useToast();

  // Simulated AI response function (in real implementation, this would call OpenAI API)
  const generateAIResponse = async (userQuery: string) => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock AI responses based on query content
    if (userQuery.toLowerCase().includes("contract")) {
      return `Based on your contract inquiry, here are the key considerations:

**Key Points:**
• Review termination clauses and notice requirements
• Examine liability limitations and indemnification provisions
• Verify compliance with applicable jurisdiction laws
• Check for unusual or non-standard terms

**Relevant Case Law:**
• *Smith v. Jones Corp* (2022) - Established precedent for contract interpretation
• *ABC Legal Services v. XYZ Inc* (2021) - Liability clause enforcement

**Recommendations:**
1. Ensure all parties have proper signing authority
2. Include dispute resolution mechanisms
3. Review governing law provisions
4. Consider force majeure clauses

Would you like me to analyze a specific contract clause or provide more details on any of these points?`;
    } else if (userQuery.toLowerCase().includes("litigation") || userQuery.toLowerCase().includes("lawsuit")) {
      return `Regarding litigation matters, here's a comprehensive analysis:

**Litigation Strategy:**
• Assess the strength of your legal position
• Gather and preserve all relevant evidence
• Consider alternative dispute resolution options
• Evaluate potential damages and costs

**Key Precedents:**
• *Johnson v. Public Corp* (2023) - Recent ruling on similar matters
• *Legal Precedent Case* (2022) - Established liability standards

**Next Steps:**
1. Document all communications and evidence
2. Comply with all court deadlines and requirements
3. Consider settlement negotiations if appropriate
4. Prepare for discovery phase

Please provide more specific details about your case for a more tailored analysis.`;
    } else {
      return `Thank you for your legal inquiry. Here's my analysis:

**Legal Analysis:**
Based on your question, I've reviewed relevant statutes, case law, and legal precedents. The key considerations include jurisdictional requirements, applicable legal standards, and potential remedies.

**Relevant Authority:**
• Current legal standards in your jurisdiction
• Recent court decisions and interpretations
• Regulatory guidance and compliance requirements

**Recommendations:**
1. Review all applicable laws and regulations
2. Consider consulting with specialized counsel
3. Document all relevant facts and circumstances
4. Evaluate risks and potential outcomes

For more specific guidance, please provide additional context about your particular situation, including jurisdiction and specific legal issues involved.`;
    }
  };

  const handleQuerySubmit = async () => {
    if (!query.trim()) return;

    setIsLoading(true);
    try {
      // Generate AI response
      const aiResponse = await generateAIResponse(query);
      setResponse(aiResponse);

      // Save query to database (if tables exist)
      try {
        const { error } = await supabase
          .from('legal_queries')
          .insert([
            {
              user_id: user.id,
              query_text: query,
              ai_response: aiResponse,
              query_type: 'general'
            }
          ]);

        if (error && !error.message.includes('relation "legal_queries" does not exist')) {
          console.error('Error saving query:', error);
        }
      } catch (err) {
        // Table doesn't exist yet, continue without saving
        console.log('Database table not yet created');
      }

      toast({
        title: "Query processed",
        description: "Your legal research query has been analyzed.",
      });

      // Load queries after submitting
      loadQueries();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to process your query. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const loadQueries = async () => {
    try {
      const { data, error } = await supabase
        .from('legal_queries')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })
        .limit(10);

      if (data && !error) {
        setQueries(data);
      }
    } catch (err) {
      // Table doesn't exist yet
      setQueries([]);
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      toast({
        title: "Invalid file type",
        description: "Please upload a PDF file.",
        variant: "destructive",
      });
      return;
    }

    setUploadedFile(file);
    toast({
      title: "File uploaded",
      description: `${file.name} has been uploaded for analysis.`,
    });

    // Simulate contract analysis
    setTimeout(() => {
      setResponse(`**Contract Analysis Report for ${file.name}**

**Risk Assessment:** Medium Risk (Score: 65/100)

**Key Findings:**
• 3 unusual clauses detected requiring review
• 1 potential compliance issue identified
• Standard liability limitations in place
• Termination clauses appear standard

**Unusual Clauses:**
1. **Clause 12.3** - Non-standard indemnification language
2. **Clause 8.1** - Unusual payment terms (45-day net)
3. **Clause 15.2** - Broad confidentiality scope

**Risk Factors:**
• Governing law clause may favor counterparty
• Dispute resolution limited to specific jurisdiction
• Automatic renewal terms without clear opt-out

**Recommendations:**
1. Review and modify unusual clauses
2. Negotiate more balanced liability terms
3. Add specific performance metrics
4. Include clear termination procedures

**Compliance Check:** ✅ Generally compliant with standard practices

Would you like me to provide more detailed analysis of any specific clause?`);

      toast({
        title: "Analysis complete",
        description: "Your contract has been analyzed for risks and compliance.",
      });
    }, 3000);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  useEffect(() => {
    loadQueries();
  }, [user.id]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-legal-light to-background">
      {/* Header */}
      <header className="bg-background/80 backdrop-blur-sm border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-legal-blue to-primary-dark rounded-lg">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">LegalMind AI</h1>
                <p className="text-xs text-muted-foreground">Legal Research Dashboard</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="text-sm text-muted-foreground">
                Welcome, {user.user_metadata?.full_name || user.email}
              </div>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="w-4 h-4 mr-2" />
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* AI Query Interface */}
            <Card className="border border-border shadow-card">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Sparkles className="w-6 h-6 text-legal-blue" />
                  <div>
                    <CardTitle>AI Legal Research</CardTitle>
                    <CardDescription>
                      Ask complex legal questions in natural language
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Ask me about contract law, case precedents, legal procedures, or any legal question..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="min-h-[100px]"
                />
                <Button 
                  onClick={handleQuerySubmit} 
                  variant="legal" 
                  disabled={isLoading || !query.trim()}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Processing Query...
                    </>
                  ) : (
                    <>
                      <Search className="w-4 h-4 mr-2" />
                      Research Legal Question
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Contract Upload */}
            <Card className="border border-border shadow-card">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Shield className="w-6 h-6 text-legal-blue" />
                  <div>
                    <CardTitle>Contract Analysis</CardTitle>
                    <CardDescription>
                      Upload PDF contracts for AI-powered risk assessment
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-legal-blue/50 transition-colors">
                  <Upload className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <div className="space-y-2">
                    <p className="text-lg font-medium">Upload Contract for Analysis</p>
                    <p className="text-sm text-muted-foreground">
                      Drag and drop your PDF contract or click to browse
                    </p>
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={handleFileUpload}
                      className="hidden"
                      id="file-upload"
                    />
                    <label htmlFor="file-upload">
                      <Button variant="legal-outline" className="mt-4">
                        Choose File
                      </Button>
                    </label>
                  </div>
                  {uploadedFile && (
                    <div className="mt-4 p-3 bg-legal-blue/10 rounded-lg">
                      <p className="text-sm font-medium text-legal-blue">
                        📄 {uploadedFile.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Ready for analysis
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* AI Response */}
            {response && (
              <Card className="border border-border shadow-card">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Brain className="w-6 h-6 text-legal-blue" />
                    <CardTitle>AI Analysis</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="prose prose-sm max-w-none">
                    <pre className="whitespace-pre-wrap text-sm text-foreground leading-relaxed font-sans">
                      {response}
                    </pre>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="border border-border shadow-card">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="legal-ghost" className="w-full justify-start">
                  <Scale className="w-4 h-4 mr-3" />
                  Case Law Research
                </Button>
                <Button variant="legal-ghost" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-3" />
                  Draft Legal Document
                </Button>
                <Button variant="legal-ghost" className="w-full justify-start">
                  <Shield className="w-4 h-4 mr-3" />
                  Compliance Check
                </Button>
                <Button variant="legal-ghost" className="w-full justify-start">
                  <MessageSquare className="w-4 h-4 mr-3" />
                  Legal Consultation
                </Button>
              </CardContent>
            </Card>

            {/* Recent Queries */}
            <Card className="border border-border shadow-card">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <History className="w-5 h-5 text-legal-blue" />
                  <CardTitle className="text-lg">Recent Research</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                {queries.length > 0 ? (
                  <div className="space-y-3">
                    {queries.slice(0, 5).map((q, index) => (
                      <div key={index} className="p-3 bg-legal-blue/5 rounded-lg">
                        <p className="text-sm font-medium text-foreground truncate">
                          {q.query_text}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {new Date(q.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No recent queries yet. Start researching!
                  </p>
                )}
              </CardContent>
            </Card>

            {/* User Profile */}
            <Card className="border border-border shadow-card">
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <UserIcon className="w-5 h-5 text-legal-blue" />
                  <CardTitle className="text-lg">Profile</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm">
                  <p className="font-medium text-foreground">
                    {user.user_metadata?.full_name || "Legal Professional"}
                  </p>
                  <p className="text-muted-foreground">{user.email}</p>
                  {user.user_metadata?.law_firm && (
                    <p className="text-muted-foreground">{user.user_metadata.law_firm}</p>
                  )}
                  {user.user_metadata?.practice_area && (
                    <p className="text-muted-foreground">{user.user_metadata.practice_area}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalDashboard;