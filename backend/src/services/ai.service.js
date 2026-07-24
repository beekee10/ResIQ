import { GoogleGenAI } from "@google/genai";
import * as z from 'zod';
import { zodToJsonSchema } from "zod-to-json-schema";

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GEMINI_API_KEY
})

const interviewReportSchema = z.object({
    technicalQuestions: z.array(z.object({
        question: z.string().describe("the technical question that can be asked in the interview"),
        intention: z.string().describe("the intention of interviewer behind asking the question"),
        answer: z.string().describe("how to answer this question and what points to cover and what should be the approach"),
    })).describe("technical questions that can be asked in the interview along their intention and their answer"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("the behavioral question that can be asked in the interview"),
        intention: z.string().describe("the intention of interviewer behind asking the question"),
        answer: z.string().describe("how to answer this question and what points to cover and what should be the approach"),
    })).describe("behavioral questions that can be asked in the interview along their intention and their answer"),
    skillGaps: z.array(z.object({
        skill: z.string(),
        severity: z.enum(["low", "medium", "high"]),
    })).describe("the skills that are missing in the resume along their severity"),
    preparationPlan: z.array(z.object({
        day: z.number(),
        focus: z.string(),
        tasks: z.array(z.string()),
    })).describe("A Day wise  preparation plan for the candidate to follow"),
    matchScore: z.number().describe(" A score between 1-100 representing the match score between the resume and the job description"),
})

const genrateInterviewReport = async ({ resume, jobDescription, selfDescription }) => {

    const prompt = `
    Based on the Resume, Job Description, and Self Description, generate a comprehensive interview report.
    
    **Resume:** ${resume}
    **Job Description:** ${jobDescription}
    **Self Description:** ${selfDescription}

    Generate the response as valid JSON.

    For each technical question include:
        - question
        - intention (why the interviewer is asking it)
        - answer (an ideal answer or key points to cover)

    For each behavioral question include:
        - question
        - intention
        - answer

    For skill gaps include:
        - skill
        - severity (low, medium, high)

    For preparation plan include:
        - day
        - focus
        - tasks (array of strings)

    For match score include:
        - matchScore (number between 1 and 100)
    `
    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash-lite",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            
        },
    })

    return JSON.parse(response.text);
    
}

export default genrateInterviewReport;