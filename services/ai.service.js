const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

// Initialize the google gemini AI client using the api key from environment variables
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Zod sub-schemas reusable building blocks for the structured AI response

// Defines the structure for each technical and behavioral interview question
const questionItemSchema = z.object({
  question: z
    .string()
    .describe("Interview question tailored to the resume and job description"),
  intention: z
    .string()
    .describe("Why the interviewer is asking this question and what skill/trait they are testing"),
  answer: z
    .string()
    .describe("A strong, structured sample answer the candidate can use"),
});

// Defines a missing or weak skill along with its priority level
const skillGapSchema = z.object({
  skill: z
    .string()
    .describe("Missing or weak skill required by the job description"),
  severity: z
    .enum(["low", "medium", "high"])
    .describe("How critical this skill gap is for the role"),
});

// Defines a single day's study roadmap inside the preparation plan
const preparationPlanSchema = z.object({
  day: z
    .number()
    .describe("Day number starting from 1"),
  focus: z
    .string()
    .describe("Main topic or goal for this day"),
  tasks: z
    .array(z.string())
    .describe("Actionable study or practice tasks for this day"),
});

// Main report schema Enforces the exact JSON shape returned by Gemini

const interviewReportZodSchema = z.object({
  matchScore: z
    .number()
    .min(0)
    .max(100)
    .describe("Overall compatibility score between the resume and job description from 0 to 100"),
  technicalQuestions: z
    .array(questionItemSchema)
    .describe("5 relevant technical interview questions based on the role and candidate stack"),
  behavioralQuestions: z
    .array(questionItemSchema)
    .describe("3 behavioral interview questions to assess soft skills and problem-solving"),
  skillGapReports: z
    .array(skillGapSchema)
    .describe("List of missing skills compared to the job description"),
  preparationPlans: z
    .array(preparationPlanSchema)
    .describe("A 3 to 5 day structured interview preparation roadmap"),
    title: z
    .string()
    .describe("A concise title for the interview report"),
});

// 3. Ai service function generates & validates the interview report
// Analyzes a candidate's resume, self-description, and target job description
//  to generate a validated, structured interview preparation report.

const generateInterviewReport = async ({ resume, jobDescription, selfDescription }) => {
 // Construct the prompt with clear role instructions and candidate context
  const prompt = `
    You are an expert technical recruiter and career coach.
    Analyze the following candidate details against the Job Description and generate a structured interview preparation report.

    Job Description:
    ${jobDescription}

    Candidate Resume:
    ${resume}

    Candidate Self Description:
    ${selfDescription || "Not provided"}
  `;

  try {
    // Request a structured JSON response from Gemini matching our Zod blueprint
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: z.toJSONSchema(interviewReportZodSchema),
      },
    });

    // Parse the raw JSON string into a JS object and validate its types at runtime
    const structuredReport = interviewReportZodSchema.parse(JSON.parse(response.text));

    return structuredReport;
  } catch (error) {
    // Log the failure and re-throw the error so the calling controller can handle it
    console.error("AI Report Generation Failed:", error.message);
    throw error;
  }
};

module.exports = { generateInterviewReport }; 