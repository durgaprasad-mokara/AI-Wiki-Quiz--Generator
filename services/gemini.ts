
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { QuizData, Difficulty } from "../types";

// Ensure process.env.API_KEY is available as per instructions
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generateQuizFromWiki = async (url: string): Promise<QuizData> => {
  const ai = getAI();
  
  // We use googleSearch grounding to effectively "scrape" and understand the Wikipedia article
  // since browser-side scraping of external URLs is often blocked by CORS.
  const prompt = `
    Find and analyze the Wikipedia article at this URL: ${url}.
    Generate a comprehensive quiz based on its content.
    
    Output must be in JSON format matching this schema:
    {
      "title": "Article Title",
      "summary": "Brief summary of the article",
      "key_entities": {
        "people": ["Name 1", "Name 2"],
        "organizations": ["Org 1"],
        "locations": ["Loc 1"]
      },
      "sections": ["Main section names"],
      "quiz": [
        {
          "question": "The question text",
          "options": ["Option A", "Option B", "Option C", "Option D"],
          "answer": "The correct option text exactly",
          "difficulty": "easy/medium/hard",
          "explanation": "Why this is the answer"
        }
      ],
      "related_topics": ["Topic 1", "Topic 2"]
    }
    Generate at least 5-10 high-quality questions.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          key_entities: {
            type: Type.OBJECT,
            properties: {
              people: { type: Type.ARRAY, items: { type: Type.STRING } },
              organizations: { type: Type.ARRAY, items: { type: Type.STRING } },
              locations: { type: Type.ARRAY, items: { type: Type.STRING } }
            },
            required: ["people", "organizations", "locations"]
          },
          sections: { type: Type.ARRAY, items: { type: Type.STRING } },
          quiz: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: { type: Type.ARRAY, items: { type: Type.STRING } },
                answer: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["question", "options", "answer", "difficulty", "explanation"]
            }
          },
          related_topics: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["title", "summary", "key_entities", "sections", "quiz", "related_topics"]
      }
    },
  });

  const rawJson = response.text || '{}';
  const data = JSON.parse(rawJson);
  
  return {
    ...data,
    id: crypto.randomUUID(),
    url,
    createdAt: new Date().toISOString()
  };
};

export const chatWithGemini = async (history: { role: string, parts: { text: string }[] }[], message: string) => {
  const ai = getAI();
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: 'You are an AI assistant for the DeepKlarity Wiki Quiz Generator. You help users understand topics covered in Wikipedia articles.',
    },
  });
  
  // Note: For simple one-off responses in this demo, we can just use generateContent
  // or use the chat session if we want persistence across the component lifecycle.
  const response = await chat.sendMessage({ message });
  return response.text;
};

export const generateTopicImage = async (prompt: string, size: '1K' | '2K' | '4K'): Promise<string | undefined> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-image-preview',
    contents: {
      parts: [{ text: `A high-quality educational illustration or cinematic scene representing: ${prompt}` }],
    },
    config: {
      imageConfig: {
        aspectRatio: "16:9",
        imageSize: size
      }
    }
  });

  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  return undefined;
};
