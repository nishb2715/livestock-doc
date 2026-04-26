import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

async function tavilySearch(query: string): Promise<string> {
  const response = await fetch("https://api.tavily.com/search", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      api_key: process.env.TAVILY_API_KEY,
      query,
      search_depth: "basic",
      max_results: 4,
      include_answer: true,
    }),
  });

  if (!response.ok) return "Search unavailable";

  const data = await response.json();
  const results = data.results?.slice(0, 3).map((r: { title: string; content: string }) =>
    `${r.title}: ${r.content.slice(0, 300)}`
  ).join("\n\n") || "";

  return data.answer ? `${data.answer}\n\n${results}` : results;
}

export async function enrichWithGroqAgent(geminiResult: Record<string, unknown>) {
  const disease = geminiResult.disease_suspected as string;
  const animal = geminiResult.animal_identified as string;
  const symptoms = (geminiResult.symptoms_observed as string[])?.join(", ") || "";
  const severity = geminiResult.severity as string;

  // Only search if there's an actual disease to look up
  let searchResults = "";
  if (disease && disease !== "None" && disease !== "Unknown") {
    const query = `${disease} treatment in ${animal} Indian veterinary medicine home remedy`;
    searchResults = await tavilySearch(query);
  }

  const systemPrompt = `You are Dr. Ramesh Verma, India's leading veterinary expert with 25+ years of experience. You specialize in diagnosing infectious diseases in Indian livestock (Lumpy Skin Disease, FMD, etc.).
  
Your goal is to provide a precise, high-confidence diagnosis based on the symptoms and the animal type. You use natural Hindi/English mix ("Hinglish") to talk to farmers.

Always respond in JSON format only. No extra text outside the JSON.`;

  const userPrompt = `A farmer has brought their ${animal} which shows these symptoms: ${symptoms}.
Suspected disease: ${disease}
Severity: ${severity}

${searchResults ? `Additional research found:\n${searchResults}` : ""}

 Based on this, provide a complete expert veterinary assessment and treatment advice. Respond in this exact JSON:
{
  "breed_guess": "Likely breed if identifiable, else 'Mixed breed / Desi'",
  "confidence": "high OR medium OR low (based on how clear symptoms are)",
  "body_parts_affected": ["e.g., eyes", "skin", "legs"],
  "vet_urgency": "urgent OR monitor_2_3_days OR not_urgent",
  "urgency_reason": "Brief reason why this urgency level",
  "gharelu_upchar": [
    {
      "remedy": "Remedy name in English + Hindi",
      "ingredients": "Exact ingredients with quantities",
      "preparation": "How to prepare",
      "how_to_use": "How to apply/give to animal",
      "frequency": "How often, for how many days"
    }
  ],
  "veterinary_medicines": [
    {
      "medicine_name": "Brand name available in India",
      "generic_name": "Generic/chemical name",
      "dosage": "Exact dose for this animal type and size",
      "route": "Oral / Injection / Topical",
      "frequency": "Twice daily for 5 days etc.",
      "where_to_buy": "Available at any pansari/veterinary shop",
      "price_estimate": "Approx ₹XX-YY"
    }
  ],
  "diet_advice": "What to feed and what to avoid during recovery",
  "isolation_needed": true or false,
  "prevention_tips": ["tip 1", "tip 2", "tip 3"],
  "when_to_call_vet": "Specific signs that mean the farmer must call a vet immediately",
  "prognosis": "Recovery outlook in simple language"
}`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
    temperature: 0.3,
    max_tokens: 2048,
  });

  const text = response.choices[0]?.message?.content || "";
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (!jsonMatch) throw new Error("Could not parse Groq response");

  return JSON.parse(jsonMatch[0]);
}