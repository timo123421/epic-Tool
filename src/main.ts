import {bootstrapApplication} from '@angular/platform-browser';
import {App} from './app/app';
import {appConfig} from './app/app.config';
import {GoogleGenAI} from '@google/genai';

declare const GEMINI_API_KEY: string;
const apiKey = typeof GEMINI_API_KEY !== 'undefined' ? GEMINI_API_KEY : '';
(window as unknown as { GEMINI_API_KEY: string }).GEMINI_API_KEY = apiKey;

(window as unknown as { callGeminiAPI: (systemPrompt: string, userContext: string, token: string) => Promise<string> }).callGeminiAPI = async (systemPrompt: string, userContext: string, token: string) => {
  const ai = new GoogleGenAI({ apiKey: token || apiKey });
  const response = await ai.models.generateContent({
    model: 'gemini-3.1-pro-preview',
    contents: userContext,
    config: {
      systemInstruction: systemPrompt,
      responseMimeType: 'application/json',
    }
  });
  return response.text || '';
};

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
