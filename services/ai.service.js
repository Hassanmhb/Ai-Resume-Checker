console.log("Gemini Key Check:", process.env.GEMINI_API_KEY ? "Loaded ✅" : "Missing ❌");
const { GoogleGenAI }=require("@google/genai");


const ai = new GoogleGenAI({
     apiKey:process.env.GEMINI_API_KEY
});

// 1. Sub-schemas (Zod)
const questionItemSchema = z.object({
  question: z.string().describe("Interview question tailored to the resume and job description"),
  intention: z.string().describe("Why the interviewer is asking this question and what skill/trait they are testing"),
  answer: z.string().describe("A strong, structured sample answer the candidate can use"),
});

const skillGapSchema = z.object({
  skill: z.string().describe("Missing or weak skill required by the job description"),
  severity: z.enum(["low", "medium", "high"]).describe("How critical this skill gap is for the role"),
});

const preparationPlanSchema = z.object({
  day: z.number().describe("Day number starting from 1"),
  focus: z.string().describe("Main topic or goal for this day"),
  tasks: z.array(z.string()).describe("Actionable study or practice tasks for this day"),
});

// 2. Main Interview Report Zod Schema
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
});


const testFun=async()=>{
const response = await ai.models.generateContent({
  model: "gemini-3.8-flash",
  contents: "Hello gemini! Explain What is Interview",
});
console.log(response.text);
}

module.exports=testFun