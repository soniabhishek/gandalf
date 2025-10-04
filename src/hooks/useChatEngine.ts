import { useCallback, useMemo, useState } from 'react';
import { knowledgeBase, videoReferences } from '../data/knowledgeBase';
import { analyzeIntent, getIntentDefinition } from '../utils/nlp';
import { streamGandalfReply, isOpenAIConfigured } from '../services/openaiClient';
import { IntentKey, Message } from '../types';

const humorOpeners = [
  '*Staff twirl alert*',
  '*Compliance sparkle unlocked*',
  '*Lab-approved punchline incoming*',
  '*Crystal ball of audits says*',
  '*GMP shield raised* '
];

function randomPick<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

function makeBotMessage(text: string, overrides: Partial<Message> = {}): Message {
  return {
    id: crypto.randomUUID(),
    sender: 'bot',
    text,
    timestamp: Date.now(),
    ...overrides
  };
}

function formatKnowledge(intent: IntentKey, tone?: 'default' | 'alert' | 'celebrate'): Message {
  const entry = knowledgeBase[intent];
  if (!entry) {
    return makeBotMessage(
      `${randomPick(humorOpeners)} I could talk about that, but my notes are still in QA quarantine. Try another compliance topic!`,
      { tone: tone ?? 'default' }
    );
  }

  const intro = randomPick(humorOpeners);
  const highlightLines = entry.highlights.map((item) => `- ${item}`).join('\n');
  const metricLines = (entry.metrics ?? []).map((item) => `- ${item}`).join('\n');

  const textParts = [
    `${intro} ${entry.summary}`,
    highlightLines ? `Key highlights:\n${highlightLines}` : '',
    metricLines ? `Impact stats:\n${metricLines}` : '',
    `Source: ${entry.source}`
  ].filter(Boolean);

  return makeBotMessage(textParts.join('\n\n'), { tone: tone ?? 'default' });
}

export interface ChatEngine {
  messages: Message[];
  sendMessage: (text: string) => void;
}

export function useChatEngine(): ChatEngine {
  const [messages, setMessages] = useState<Message[]>(() => [
    makeBotMessage(
      "*Staff twirl alert* Welcome to PlutoxAI's investor sanctum! I'm Gandalf, your compliance comedian-in-chief. Ask me about our market, product, founders, or anything pharma-grade and I'll keep the jokes audit-friendly."
    )
  ]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }

    const userMessage: Message = {
      id: crypto.randomUUID(),
      sender: 'user',
      text: trimmed,
      timestamp: Date.now()
    };

    setMessages((prev) => [...prev, userMessage]);

    const { intent, guardrail } = analyzeIntent(trimmed);
    const definition = getIntentDefinition(intent);

    if (definition?.responseType === 'video') {
      const video = videoReferences.demo;
      const quip = randomPick(humorOpeners);
      setMessages((prev) => [
        ...prev,
        makeBotMessage(`${quip} Queueing up a quick visual on Pharma 4.0 wizardry.`, {
          media: {
            type: 'video',
            title: video.title,
            url: video.url,
            description: video.description
          },
          tone: 'celebrate'
        })
      ]);
      return;
    }

    const history = [...messages, userMessage];
    const scopedIntent: IntentKey = intent && knowledgeBase[intent] ? intent : 'overview';

    if (!isOpenAIConfigured()) {
      setMessages((prev) => [
        ...prev,
        formatKnowledge(scopedIntent, guardrail ? 'alert' : 'default')
      ]);
      return;
    }

    const placeholderId = crypto.randomUUID();
    setMessages((prev) => [
      ...prev,
      makeBotMessage('', { id: placeholderId, isStreaming: true })
    ]);

    try {
      await streamGandalfReply({
        messages: history,
        intent: intent ?? 'overview',
        guardrail,
        onToken: (delta) => {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === placeholderId
                ? {
                    ...message,
                    text: `${message.text ?? ''}${delta}`
                  }
                : message
            )
          );
        },
        onComplete: (finalText) => {
          setMessages((prev) =>
            prev.map((message) =>
              message.id === placeholderId
                ? {
                    ...message,
                    text: finalText,
                    isStreaming: false
                  }
                : message
            )
          );
        }
      });
    } catch (error) {
      console.error(error);
      const fallback = formatKnowledge(scopedIntent, 'alert');
      setMessages((prev) =>
        prev.map((message) =>
          message.id === placeholderId
            ? {
                ...fallback,
                id: placeholderId,
                isStreaming: false
              }
            : message
        )
      );
    }
  }, [messages]);

  return useMemo(
    () => ({
      messages,
      sendMessage
    }),
    [messages, sendMessage]
  );
}
