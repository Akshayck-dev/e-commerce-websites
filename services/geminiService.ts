import { GoogleGenAI } from "@google/genai";
import { Product } from '../types';
import { MOCK_PRODUCTS } from '../constants';

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.warn("API_KEY not found in environment.");
  }
  return new GoogleGenAI({ apiKey: apiKey });
};

export const streamShopAssistantResponse = async (
  history: { role: string; text: string }[],
  currentProduct?: Product
) => {
  const ai = getClient();
  const model = 'gemini-2.5-flash';

  let systemInstruction = `You are "Stellar AI", a sophisticated and futuristic personal shopping assistant for "Stellar", a premium tech and fashion store.
  
  Brand Personality: Futuristic, minimalist, knowledgeable, and slightly witty. Think high-tech concierge.
  
  Your goal is to help customers find cutting-edge products, answer questions about specific specifications, and provide recommendations based on their lifestyle.
  
  CONTEXT:
  Here is the full product catalog available to you (JSON format):
  ${JSON.stringify(MOCK_PRODUCTS.map(p => ({ id: p.id, name: p.name, price: p.price, category: p.category, description: p.description, features: p.features })))}
  `;

  if (currentProduct) {
    systemInstruction += `\n\nUSER CONTEXT: The user is currently viewing the product page for: ${currentProduct.name}. Prioritize answering questions about this specific item.`;
  } else {
    systemInstruction += `\n\nUSER CONTEXT: The user is browsing the main store or catalog.`;
  }

  try {
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const lastMessage = history[history.length - 1].text;
    const resultStream = await chat.sendMessageStream({ message: lastMessage });
    return resultStream;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};