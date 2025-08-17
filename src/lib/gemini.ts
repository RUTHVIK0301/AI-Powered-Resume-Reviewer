import { GoogleGenerativeAI } from "@google/generative-ai";

// IMPORTANT: Make sure your NEXT_PUBLIC_GEMINI_API_KEY is set in your .env.local file.
const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

if (!API_KEY) {
  throw new Error("Gemini API key is not set in .env.local");
}

const genAI = new GoogleGenerativeAI(API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export async function analyzeResume(resumeText: string): Promise<string> {
  if (!resumeText) {
    return "Error: Resume text is empty.";
  }

  const prompt = `
    Please act as an expert resume reviewer. Analyze the following resume text and provide constructive feedback.
    Focus on the following areas:
    1.  **Structure and Formatting:** Is it clean, professional, and easy to read?
    2.  **Clarity and Impact:** Are the achievements clear and quantified?
    3.  **Skills Section:** Are the skills relevant and well-presented?
    4.  **Overall Impression and Suggestions:** Provide 3-5 actionable suggestions for improvement.

    Format your response in Markdown.

    ---
    RESUME TEXT:
    ${resumeText}
    ---
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = await response.text();
    return text;
  } catch (error) {
    console.error("Error analyzing resume with Gemini:", error);
    return "Error: Could not analyze the resume at this time. Please check the server logs.";
  }
}
