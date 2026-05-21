import OpenAI from 'openai';
import { PortalConfig } from '@/lib/types';
import { GENERATE_PORTAL_SYSTEM_PROMPT } from './prompts';

function getOpenAI() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function generatePortalConfig(prompt: string): Promise<PortalConfig> {
  const response = await getOpenAI().chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: GENERATE_PORTAL_SYSTEM_PROMPT },
      { role: 'user', content: `Generate a developer portal for: ${prompt}` },
    ],
    temperature: 0.7,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error('No content from AI');

  const config = JSON.parse(content) as PortalConfig;
  return config;
}
