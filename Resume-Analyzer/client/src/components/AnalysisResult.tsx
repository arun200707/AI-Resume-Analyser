import { motion } from "framer-motion";
import { type Analysis } from "@shared/schema";
import { ScoreGauge } from "./ScoreGauge";
import { CheckCircle2, AlertTriangle, Lightbulb, BrainCircuit, Target, BookOpen } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

interface AnalysisResultProps {
  analysis: Analysis;
}

export function AnalysisResult({ analysis }: AnalysisResultProps) {
  const { score, feedback } = analysis;
  
  // Cast feedback to our known type since it's JSONB in schema
  const details = feedback as unknown as {
    summary: string;
    skills: string[];
    improvements: string[];
    tone: string;
    technicalAccuracy: string;
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="space-y-6 w-full"
    >
      {/* Top Row: Score & Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div variants={item} className="md:col-span-1">
          <ScoreGauge score={score} />
        </motion.div>
        
        <motion.div variants={item} className="md:col-span-2">
          <Card className="h-full border-l-4 border-l-primary shadow-sm hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl text-primary">
                <BrainCircuit className="h-6 w-6" />
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {details.summary}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Middle Row: Tone & Accuracy */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div variants={item}>
          <Card className="bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-background border-blue-100 dark:border-blue-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-blue-700 dark:text-blue-400">
                <Target className="h-5 w-5" />
                Professional Tone
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm md:text-base text-foreground/80 font-medium">
                {details.tone}
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={item}>
          <Card className="bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/20 dark:to-background border-purple-100 dark:border-purple-900">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-purple-700 dark:text-purple-400">
                <BookOpen className="h-5 w-5" />
                Technical Accuracy
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm md:text-base text-foreground/80 font-medium">
                {details.technicalAccuracy}
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Skills Section */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-green-500" />
              Detected Skills
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {details.skills.map((skill, i) => (
                <Badge 
                  key={i} 
                  variant="secondary" 
                  className="px-3 py-1 text-sm bg-primary/5 text-primary hover:bg-primary/10 transition-colors"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Improvements Section */}
      <motion.div variants={item}>
        <Card className="border-red-100 dark:border-red-900/50 overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-warning/50" />
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-warning">
              <Lightbulb className="h-5 w-5" />
              Suggested Improvements
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {details.improvements.map((improvement, i) => (
              <div key={i} className="flex gap-3 items-start group">
                <div className="mt-1 min-w-[24px] flex justify-center">
                  <div className="h-6 w-6 rounded-full bg-warning/10 text-warning flex items-center justify-center text-xs font-bold group-hover:scale-110 transition-transform">
                    {i + 1}
                  </div>
                </div>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors">
                  {improvement}
                </p>
              </div>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  );
}
