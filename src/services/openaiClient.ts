import { Message, IntentKey } from '../types';
import { knowledgeBase } from '../data/knowledgeBase';

export type OpenAIChatModel =
  | 'gpt-4o-mini'
  | 'gpt-4o'
  | 'gpt-4.1-mini'
  | 'gpt-4.1';

interface BuildModelPayloadParams {
  messages: Message[];
  intent: IntentKey | null;
  model?: OpenAIChatModel;
}

interface OpenAIResponse {
  output_text?: string;
  output?: Array<{
    content: Array<{
      type: string;
      text?: string;
    }>;
  }>;
}

const DEFAULT_MODEL: OpenAIChatModel = 'gpt-4o-mini';
const KNOWN_MODELS = new Set<OpenAIChatModel>([
  'gpt-4o-mini',
  'gpt-4o',
  'gpt-4.1-mini',
  'gpt-4.1'
]);

function resolveModel(requested?: OpenAIChatModel): OpenAIChatModel {
  const envModel = import.meta.env.VITE_OPENAI_MODEL as OpenAIChatModel | undefined;
  if (requested && KNOWN_MODELS.has(requested)) {
    return requested;
  }
  if (envModel && KNOWN_MODELS.has(envModel)) {
    return envModel;
  }
  return DEFAULT_MODEL;
}
const MAX_HISTORY = 10;

function buildSystemPrompt(intent: IntentKey | null): string {
  const basePersona = `You are Gandalf, a witty but professional investor relations agent for PlutoxAI.
You help venture capitalists and pharma executives understand the company.
Keep answers concise, reference only approved data, and keep jokes light-touch.
If you lack information, say so explicitly instead of inventing details.`;

  if (!intent || intent === 'guardrail' || intent === 'video') {
    return basePersona;
  }

  const entry = knowledgeBase[intent];
  if (!entry) {
    return basePersona;
  }

  const contextLines = [
    `Summary: ${entry.summary}`,
    entry.highlights.length ? `Highlights: ${entry.highlights.join(' | ')}` : '',
    entry.metrics?.length ? `Metrics: ${entry.metrics.join(' | ')}` : '',
    `Source: ${entry.source}`
  ]
    .filter(Boolean)
    .join('\n');

  return `${basePersona}\n\nAuthoritative context (use when relevant):\n${contextLines}`;
}

function mapMessages(history: Message[]): Array<{
  role: 'user' | 'assistant';
  content: Array<{ type: 'text'; text: string }>;
}> {
  return history.slice(-MAX_HISTORY).map((message) => ({
    role: message.sender === 'bot' ? 'assistant' : 'user',
    content: [{ type: 'text', text: message.text }]
  }));
}

function extractText(data: OpenAIResponse): string | null {
  if (typeof data.output_text === 'string' && data.output_text.trim()) {
    return data.output_text.trim();
  }

  if (Array.isArray(data.output)) {
    for (const block of data.output) {
      if (!Array.isArray(block.content)) {
        continue;
      }
      for (const item of block.content) {
        if (item.type === 'output_text' && item.text?.trim()) {
          return item.text.trim();
        }
        if (item.type === 'text' && item.text?.trim()) {
          return item.text.trim();
        }
      }
    }
  }

  return null;
}

export async function generateGandalfReply({
  messages,
  intent,
  model
}: BuildModelPayloadParams): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OpenAI credentials. Set VITE_OPENAI_API_KEY.');
  }

  const systemPrompt = buildSystemPrompt(intent);
  const conversation = mapMessages(messages);

  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
      'OpenAI-Beta': 'assistants=v2'
    },
    body: JSON.stringify({
      model: resolveModel(model),
      temperature: 0.6,
      max_output_tokens: 600,
      input: [
        {
          role: 'system',
          content: [{ type: 'text', text: systemPrompt }]
        },
        ...conversation
      ]
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${errorText}`);
  }

  const data = (await response.json()) as OpenAIResponse;
  const text = extractText(data);

  if (!text) {
    throw new Error('OpenAI response missing text output.');
  }

  return text;
}

export function isOpenAIConfigured(): boolean {
  return Boolean(import.meta.env.VITE_OPENAI_API_KEY);
}
