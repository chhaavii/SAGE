import { useRef } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { SAGE_SYSTEM_PROMPT } from '../lib/systemPrompt';

export function useGemini() {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  const chatRef = useRef(null);
  const modelRef = useRef(null);

  const startChat = (studyContext = '') => {
    if (!apiKey) {
      console.error("No VITE_GEMINI_API_KEY found in .env");
      return;
    }

    const genAI = new GoogleGenerativeAI(apiKey);

    const fullInstruction = SAGE_SYSTEM_PROMPT + '\n\n' + studyContext;

    modelRef.current = genAI.getGenerativeModel({
      model: 'gemini-2.5-flash',
      systemInstruction: fullInstruction,
      generationConfig: {
        temperature: 0.85,
        topP: 0.9,
        maxOutputTokens: 500,
      }
    });

    chatRef.current = modelRef.current.startChat({ history: [] });
  };

  const sendMessage = async (userMessage) => {
    if (!chatRef.current) {
      throw new Error("Chat not started");
    }

    const result = await chatRef.current.sendMessage(userMessage);
    const text = result.response.text();
    return text;
  };

  return { startChat, sendMessage, hasKey: !!apiKey };
}
