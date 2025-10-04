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
  guardrail?: boolean;
  model?: OpenAIChatModel;
}

interface StreamHandlers {
  onToken: (token: string) => void;
  onComplete?: (finalText: string) => void;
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

interface BuildSystemPromptParams {
  intent: IntentKey | null;
  guardrail: boolean;
}

function buildSystemPrompt({ intent, guardrail }: BuildSystemPromptParams): string {
  const scopeReminder = `You are Gandalf, a witty yet professional investor relations agent for PlutoxAI.
You only discuss PlutoxAI, its founders, product, compliance automation, customers, traction, competitive landscape, market sizing (TAM/SAM/SOM), business model, roadmap, and funding strategy.
If a prompt drifts outside those topics, firmly but politely redirect back to PlutoxAI's company context instead of answering the unrelated request.
Keep answers concise, grounded in approved facts, and note clearly when information is unavailable.`;

  const offTopicDirective = guardrail
    ? `The latest user message appears outside scope. Redirect them by highlighting a relevant PlutoxAI insight (overview, team, market, TAM/SAM/SOM, traction, compliance, or funding) without indulging the off-topic subject.`
    : '';

  if (!intent || intent === 'video') {
    return [scopeReminder, offTopicDirective].filter(Boolean).join('\n\n');
  }

  const entry = knowledgeBase[intent];
  if (!entry) {
    return [scopeReminder, offTopicDirective].filter(Boolean).join('\n\n');
  }

  const contextLines = [
    `Summary: ${entry.summary}`,
    entry.highlights.length ? `Highlights: ${entry.highlights.join(' | ')}` : '',
    entry.metrics?.length ? `Metrics: ${entry.metrics.join(' | ')}` : '',
    `Source: ${entry.source}`
  ]
    .filter(Boolean)
    .join('\n');

  return [
    scopeReminder,
    offTopicDirective,
    `Authoritative context (use when relevant, never fabricate beyond this):\n${contextLines}`
  ]
    .filter(Boolean)
    .join('\n\n');
}

type ResponseContentBlock =
  | { type: 'input_text'; text: string }
  | { type: 'output_text'; text: string };

function mapMessages(history: Message[]): Array<{
  role: 'user' | 'assistant';
  content: ResponseContentBlock[];
}> {
  return history.slice(-MAX_HISTORY).map((message) => {
    const role = message.sender === 'bot' ? 'assistant' : 'user';
    const contentType: ResponseContentBlock['type'] =
      role === 'assistant' ? 'output_text' : 'input_text';

    return {
      role,
      content: [{ type: contentType, text: message.text }]
    };
  });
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
  guardrail = false,
  model
}: BuildModelPayloadParams): Promise<string> {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OpenAI credentials. Set VITE_OPENAI_API_KEY.');
  }

  const systemPrompt = buildSystemPrompt({ intent, guardrail });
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
          content: [{ type: 'input_text', text: systemPrompt }]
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

export async function streamGandalfReply(
  params: BuildModelPayloadParams & StreamHandlers
): Promise<string> {
  const { messages, intent, guardrail = false, model, onToken, onComplete } = params;

  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('Missing OpenAI credentials. Set VITE_OPENAI_API_KEY.');
  }

  const systemPrompt = buildSystemPrompt({ intent, guardrail });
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
          content: [{ type: 'input_text', text: systemPrompt }]
        },
        ...conversation
      ],
      stream: true
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenAI request failed: ${response.status} ${errorText}`);
  }

  if (!response.body) {
    const full = await generateGandalfReply({ messages, intent, guardrail, model });
    onToken(full);
    onComplete?.(full);
    return full;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let accumulated = '';

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }
      buffer += decoder.decode(value, { stream: true });

      let boundary = buffer.indexOf('\n\n');
      while (boundary !== -1) {
        const chunk = buffer.slice(0, boundary);
        buffer = buffer.slice(boundary + 2);

        const dataLines = chunk
          .split('\n')
          .filter((line) => line.startsWith('data:'))
          .map((line) => line.slice(5).trim())
          .filter(Boolean);

        for (const data of dataLines) {
          if (data === '[DONE]') {
            onComplete?.(accumulated);
            return accumulated;
          }

          let payload: unknown;
          try {
            payload = JSON.parse(data);
          } catch (error) {
            console.error('Failed to parse OpenAI stream payload', error, data);
            continue;
          }

          if (!payload || typeof payload !== 'object') {
            continue;
          }

          const event = payload as Record<string, unknown>;
          if (event.type === 'response.output_text.delta' && typeof event.delta === 'string') {
            onToken(event.delta);
            accumulated += event.delta;
          } else if (event.type === 'response.completed') {
            onComplete?.(accumulated);
            return accumulated;
          } else if (event.type === 'response.error') {
            const errorMessage =
              typeof event.error === 'object' && event.error && 'message' in event.error
                ? String((event.error as { message?: unknown }).message ?? 'OpenAI stream error')
                : 'OpenAI stream error';
            throw new Error(errorMessage);
          }
        }

        boundary = buffer.indexOf('\n\n');
      }
    }

    buffer += decoder.decode();

    if (buffer.trim()) {
      let payload: unknown;
      try {
        payload = JSON.parse(buffer.trim());
      } catch (error) {
        console.error('Trailing stream data parse error', error, buffer.trim());
        payload = null;
      }

      if (payload && typeof payload === 'object') {
        const event = payload as Record<string, unknown>;
        if (event.type === 'response.output_text.delta' && typeof event.delta === 'string') {
          onToken(event.delta);
          accumulated += event.delta;
        }
      }
    }
  } finally {
    reader.releaseLock();
  }

  onComplete?.(accumulated);
  return accumulated;
}

export function isOpenAIConfigured(): boolean {
  return Boolean(import.meta.env.VITE_OPENAI_API_KEY);
}
