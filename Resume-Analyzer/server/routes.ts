import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.AI_INTEGRATIONS_OPENAI_API_KEY,
  baseURL: process.env.AI_INTEGRATIONS_OPENAI_BASE_URL,
});

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post(api.analyze.path, async (req, res) => {
    try {
      const { resumeText, jobDescription } = api.analyze.input.parse(req.body);

      const systemPrompt = `You are an expert Resume Analyzer and Career Coach. 
      Analyze the provided resume text. 
      ${jobDescription ? `Context: The user is applying for a job with this description: "${jobDescription}". Adjust scoring and feedback relevance based on this.` : ''}
      
      Return a JSON object with the following structure:
      {
        "score": number (0-100),
        "summary": string (executive summary of the candidate's profile),
        "skills": string[] (list of top detected skills),
        "improvements": string[] (actionable suggestions to improve the resume),
        "tone": string (description of the resume's tone),
        "technicalAccuracy": string (assessment of technical depth/accuracy if applicable, or general clarity)
      }`;

      const userPrompt = `Resume Text:\n${resumeText}`;

      const response = await openai.chat.completions.create({
        model: "gpt-5.1",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        response_format: { type: "json_object" },
      });

      const content = response.choices[0].message.content;
      if (!content) {
        throw new Error("Failed to generate analysis");
      }

      const feedback = JSON.parse(content);

      const analysis = await storage.createAnalysis({
        resumeText,
        jobDescription,
        score: feedback.score || 0,
        feedback: feedback,
      });

      res.json(analysis);

    } catch (err) {
      console.error("Analysis error:", err);
      if (err instanceof z.ZodError) {
        res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      } else {
        res.status(500).json({ message: "Failed to analyze resume" });
      }
    }
  });

  // Seed Data
  const existing = await storage.getAnalysis(1);
  if (!existing) {
    await storage.createAnalysis({
      resumeText: "Experienced Software Engineer with 5 years in React and Node.js...",
      jobDescription: "Senior Frontend Developer...",
      score: 85,
      feedback: {
        summary: "Strong profile with relevant stack experience.",
        skills: ["React", "Node.js", "TypeScript", "SQL"],
        improvements: ["Quantify achievements with metrics.", "Highlight leadership experience."],
        tone: "Professional and concise",
        technicalAccuracy: "High"
      }
    });
    console.log("Seeded database with sample analysis");
  }

  return httpServer;
}
