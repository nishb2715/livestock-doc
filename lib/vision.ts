import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function analyzeImageWithGroqVision(base64Image: string, mimeType: string) {
  const prompt = `You are a specialist veterinary radiologist and pathologist. 
Analyze this high-resolution image of a farm animal carefully. 

Identify:
1. The animal and breed.
2. Health status (Healthy/Sick).
3. Specific symptoms (e.g., nodules, lesions, discharge, emaciation).
4. Suspected disease (e.g., Lumpy Skin Disease, FMD, Anthrax, etc. if symptoms are characteristic).

Respond ONLY in JSON:
{
  "animal_identified": "Animal Name / Hindi Name",
  "health_status": "healthy OR sick OR cannot_determine",
  "disease_suspected": "Specific Disease Name (e.g. Lumpy Skin Disease)",
  "symptoms_observed": ["detailed symptom 1", "detailed symptom 2"],
  "severity": "mild OR moderate OR severe"
}`;

  const response = await groq.chat.completions.create({
    model: "meta-llama/llama-4-scout-17b-16e-instruct",
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: prompt },
          {
            type: "image_url",
            image_url: {
              url: `data:${mimeType};base64,${base64Image}`,
            },
          },
        ],
      },
    ],
    temperature: 0.2,
    max_tokens: 512,
  });

  const text = response.choices[0]?.message?.content || "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Could not parse Groq Vision response as JSON");

  return JSON.parse(jsonMatch[0]);
}
