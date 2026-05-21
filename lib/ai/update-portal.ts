import OpenAI from 'openai';
import { PortalConfig } from '@/lib/types';
import { UPDATE_PORTAL_SYSTEM_PROMPT } from './prompts';

function getOpenAI() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function updatePortalConfig(
  currentConfig: PortalConfig,
  instruction: string
): Promise<PortalConfig> {
  const response = await getOpenAI().chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: UPDATE_PORTAL_SYSTEM_PROMPT },
      {
        role: 'user',
        content: `Current portal config:\n${JSON.stringify(currentConfig, null, 2)}\n\nInstruction: ${instruction}`,
      },
    ],
    temperature: 0.5,
    response_format: { type: 'json_object' },
  });

  const content = response.choices[0].message.content;
  if (!content) throw new Error('No content from AI');

  return JSON.parse(content) as PortalConfig;
}
