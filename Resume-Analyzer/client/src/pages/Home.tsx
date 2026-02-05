import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { analyzeRequestSchema, type AnalyzeRequest } from "@shared/schema";
import { useAnalyzeResume } from "@/hooks/use-analysis";
import { AnalysisResult } from "@/components/AnalysisResult";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Sparkles, FileText, Briefcase, ChevronRight, Loader2, UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [analysis, setAnalysis] = useState<any>(null); // State to store analysis result
  const { toast } = useToast();
  
  const { mutate, isPending } = useAnalyzeResume();

  const form = useForm<AnalyzeRequest>({
    resolver: zodResolver(analyzeRequestSchema),
    defaultValues: {
      resumeText: "",
      jobDescription: "",
    },
  });

  const onSubmit = (data: AnalyzeRequest) => {
    setAnalysis(null); // Reset previous result
    mutate(data, {
      onSuccess: (result) => {
        setAnalysis(result);
        toast({
          title: "Analysis Complete",
          description: "Your resume has been successfully analyzed by our AI.",
        });
        // Smooth scroll to results on mobile
        setTimeout(() => {
          const resultsElement = document.getElementById("results-section");
          if (resultsElement) {
            resultsElement.scrollIntoView({ behavior: "smooth" });
          }
        }, 100);
      },
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: error.message,
        });
      },
    });
  };

  return (
    <div className="min-h-screen bg-background relative overflow-x-hidden">
      {/* Decorative Background Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <header className="relative z-10 w-full border-b border-border/40 bg-white/50 dark:bg-black/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-lg text-white">
              <Sparkles size={20} />
            </div>
            <h1 className="text-xl font-display font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/70">
              Resume<span className="text-primary">AI</span>
            </h1>
          </div>
          <nav className="hidden sm:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">How it works</a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Examples</a>
            <Button variant="outline" size="sm" className="rounded-full">Sign In</Button>
          </nav>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight mb-6 leading-tight">
              Optimize Your Resume with <span className="gradient-text">AI Precision</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
              Get instant, actionable feedback to land your dream job. Our advanced AI analyzes your resume against industry standards and job descriptions.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-card rounded-2xl p-6 md:p-8 shadow-xl border border-border/50 sticky top-24"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-primary/10 p-2 rounded-full text-primary">
                  <UploadCloud size={24} />
                </div>
                <h3 className="text-xl font-semibold">Resume Input</h3>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="resumeText"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <FileText size={16} />
                          Paste Your Resume
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Paste your full resume text here..." 
                            className="min-h-[250px] resize-y rounded-xl focus:ring-2 focus:ring-primary/20 font-mono text-sm leading-relaxed"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="jobDescription"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center gap-2">
                          <Briefcase size={16} />
                          Job Description <span className="text-muted-foreground font-normal ml-auto text-xs">(Optional)</span>
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Paste the job description for targeted analysis..." 
                            className="min-h-[120px] resize-y rounded-xl focus:ring-2 focus:ring-primary/20 text-sm"
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-14 rounded-xl text-lg font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all duration-300"
                    disabled={isPending}
                  >
                    {isPending ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Analyzing...
                      </>
                    ) : (
                      <>
                        Analyze Resume
                        <ChevronRight className="ml-2 h-5 w-5" />
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </motion.div>
          </div>

          {/* Right Column: Results or Placeholder */}
          <div className="lg:col-span-7" id="results-section">
            <AnimatePresence mode="wait">
              {analysis ? (
                <AnalysisResult key="result" analysis={analysis} />
              ) : (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="h-full min-h-[500px] flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-border rounded-3xl bg-white/30 dark:bg-black/20"
                >
                  <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
                    <Sparkles className="h-10 w-10 text-muted-foreground/50" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Ready to Analyze</h3>
                  <p className="text-muted-foreground max-w-sm">
                    Paste your resume text on the left to generate a comprehensive AI analysis of your skills, tone, and impact.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </main>
    </div>
  );
}
