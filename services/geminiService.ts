import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you might show a more user-friendly error.
  // For this context, we assume the API key is always available.
  console.warn("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const fetchDailyContent = async (category: string = 'Foco') => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Você é um assistente de produtividade para programadores com TDAH (PHDA). Forneça o seguinte em formato JSON, em português de Portugal:
      1. 'quote': Uma citação motivacional curta e impactante sobre ${category}.
      2. 'link': Um objeto com 'title' e 'url' para um artigo ou podcast excelente e recente sobre produtividade para pessoas com TDAH. O título deve ser o título real do artigo/podcast.
      Certifique-se que o JSON é válido.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quote: {
              type: Type.STRING,
              description: "A citação motivacional."
            },
            link: {
              type: Type.OBJECT,
              properties: {
                title: {
                  type: Type.STRING,
                  description: "O título do artigo ou podcast."
                },
                url: {
                  type: Type.STRING,
                  description: "O URL para o recurso."
                }
              },
              required: ["title", "url"]
            }
          },
          required: ["quote", "link"]
        }
      }
    });
    const jsonText = response.text.trim();
    return JSON.parse(jsonText);
  } catch (error) {
    console.error("Error fetching daily content from Gemini:", error);
    // Return fallback content in case of an API error
    return {
      quote: "Comece onde você está. Use o que você tem. Faça o que você pode.",
      link: {
        title: "Técnicas de Foco para Desenvolvedores com TDAH",
        url: "https://www.google.com/search?q=técnicas+de+foco+para+desenvolvedores+com+tdah",
      },
    };
  }
};

export const fetchSupportivePhrase = async (): Promise<string> => {
    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: "Gere uma frase de apoio muito curta e positiva para alguém que acabou de completar um hábito diário. A frase deve ser em português de Portugal, com no máximo 10 palavras.",
        });
        return response.text.trim();
    } catch (error) {
        console.error("Error fetching supportive phrase from Gemini:", error);
        return "Excelente trabalho! Continue assim!";
    }
};