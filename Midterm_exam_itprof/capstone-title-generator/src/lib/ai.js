import { GoogleGenAI } from "@google/genai";

const genAI = new GoogleGenAI({apiKey:"AIzaSyCUHF2ZcSo5g4Y-nrEts53bQ0Qc4-kCjck"}); 

export async function generateTitle(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    
    const result = await model.generateContent(`
      Generate 3 unique capstone project titles for the topic, it depence on what they give the topic: "${prompt}". 
      Return them as a JSON object like this: 
      {
        "titles": [
          {"title": "Title 1"},
          {"title": "Title 2"},
          {"title": "Title 3"}
        ]
      }
    `);

    const response = await result.response;
    const text = await response.text();
    
    const json = JSON.parse(text);
    return json;
  } catch (error) {
    console.error("AI Error:", error);
    return { titles: [] };
  }
}
