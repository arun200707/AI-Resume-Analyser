import { pgTable, text, serial, integer, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const analyses = pgTable("analyses", {
  id: serial("id").primaryKey(),
  resumeText: text("resume_text").notNull(),
  jobDescription: text("job_description"),
  score: integer("score").notNull(),
  feedback: jsonb("feedback").notNull(), // Stores structured analysis
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertAnalysisSchema = createInsertSchema(analyses).omit({
  id: true,
  createdAt: true,
});

export type Analysis = typeof analyses.$inferSelect;
export type InsertAnalysis = z.infer<typeof insertAnalysisSchema>;

// Request type
export const analyzeRequestSchema = z.object({
  resumeText: z.string().min(50, "Resume text is too short"),
  jobDescription: z.string().optional(),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;

// Structured Feedback Type (stored in JSONB)
export interface AnalysisFeedback {
  summary: string;
  skills: string[];
  improvements: string[];
  tone: string;
  technicalAccuracy: string;
}
