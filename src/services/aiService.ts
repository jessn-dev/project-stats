import { logger } from '../utils/logger';
import { NpmStats } from './npmService';
import { GithubStats, ProfileStats } from './githubService';

export const generateSummary = async (
  npmStats: NpmStats[], 
  githubStats: GithubStats[], 
  profileStats: ProfileStats | null,
  geminiKey: string,
  groqKey: string
): Promise<string | null> => {
  if (!geminiKey && !groqKey) {
    logger.info("No AI API keys provided. Skipping AI summary.");
    return null;
  }

  const prompt = `Act as an analytical and professional data analyst. Summarize these daily project stats in 2 short sentences. Focus objectively on the most significant data points. Be concise. Do not use any markdown bolding for the text, just plain text.
NPM Downloads: ${JSON.stringify(npmStats)}
GitHub Repo Downloads: ${JSON.stringify(githubStats)}
GitHub Profile Views: ${JSON.stringify(profileStats)}`;

  try {
    logger.info("Generating AI summary...");
    if (geminiKey) {
      try {
        return await callGemini(prompt, geminiKey);
      } catch (geminiError: unknown) {
        logger.warn(`Gemini API failed: ${(geminiError as Error).message}. Falling back to Groq...`);
        if (groqKey) {
          return await callGroq(prompt, groqKey);
        } else {
          throw geminiError; // No fallback available
        }
      }
    } else if (groqKey) {
      return await callGroq(prompt, groqKey);
    }
    return null;
  } catch (error: unknown) {
    const err = error as Error;
    logger.error(`AI summary generation failed: ${err.message}`);
    return null; // Fallback gracefully if AI fails
  }
};

const callGemini = async (prompt: string, apiKey: string): Promise<string> => {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    })
  });
  if (!res.ok) throw new Error(`Gemini API error: ${res.status}`);
  const data = await res.json();
  return data.candidates[0].content.parts[0].text;
};

const callGroq = async (prompt: string, apiKey: string): Promise<string> => {
  const url = `https://api.groq.com/openai/v1/chat/completions`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'llama-3.1-8b-instant',
      messages: [{ role: 'user', content: prompt }]
    })
  });
  if (!res.ok) throw new Error(`Groq API error: ${res.status}`);
  const data = await res.json();
  return data.choices[0].message.content;
};
