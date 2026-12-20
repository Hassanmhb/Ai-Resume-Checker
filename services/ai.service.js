console.log("Gemini Key Check:", process.env.GEMINI_API_KEY ? "Loaded ✅" : "Missing ❌");
const { GoogleGenAI }=require("@google/genai");


const ai = new GoogleGenAI({
     apiKey:process.env.GEMINI_API_KEY
});

const testFun=async()=>{
const response = await ai.models.generateContent({
  model: "gemini-3.8-flash",
  contents: "Hello gemini! Explain What is Interview",
});
console.log(response.text);
}

module.exports=testFun