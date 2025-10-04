import { IntentDefinition, IntentKey } from '../types';

const INTENTS: IntentDefinition[] = [
  {
    key: 'overview',
    keywords: ['overview', 'what is plutox', 'what do you do', 'company']
  },
  {
    key: 'mission',
    keywords: ['mission', 'purpose', 'why do you exist', 'vision statement']
  },
  {
    key: 'vision',
    keywords: ['vision', 'future', 'long term', 'where are you heading']
  },
  {
    key: 'founders',
    keywords: ['founder', 'team', 'nishu', 'abhishek', 'atharva', 'leadership']
  },
  {
    key: 'product',
    keywords: ['product', 'platform', 'features', 'apqr', 'ebmr', 'capabilities', 'technology']
  },
  {
    key: 'problem',
    keywords: ['problem', 'pain', 'challenge', 'regulatory burden', 'manual']
  },
  {
    key: 'compliance',
    keywords: ['compliance', 'audit', 'regulation', '21 cfr', 'gmp', 'quality', 'capas']
  },
  {
    key: 'roadmap',
    keywords: ['roadmap', 'next', 'timeline', 'plan']
  },
  {
    key: 'market',
    keywords: ['market', 'tam', 'sam', 'som', 'size', 'opportunity', 'pharma 4.0']
  },
  {
    key: 'competitors',
    keywords: [
      'competitor',
      'competitors',
      'competition',
      'alternatives',
      'similar companies',
      'who else',
      'other players',
      'differentiation'
    ]
  },
  {
    key: 'businessModel',
    keywords: ['business model', 'pricing', 'revenue', 'arr', 'subscription']
  },
  {
    key: 'traction',
    keywords: ['traction', 'customers', 'client', 'pilot', 'microlabs', 'proof']
  },
  {
    key: 'funding',
    keywords: ['funding', 'raising', 'investment', 'round', 'use of funds', 'seed']
  },
  {
    key: 'contact',
    keywords: ['contact', 'email', 'demo', 'reach', 'calendly']
  },
  {
    key: 'video',
    keywords: ['video', 'demo video', 'show me', 'play'],
    responseType: 'video'
  }
];

const DOMAIN_KEYWORDS = [
  'plutox',
  'pharma',
  'compliance',
  'audit',
  'qa',
  'drug',
  'gmp',
  'invest',
  'investment',
  'investor',
  'market',
  'quality',
  'regulation',
  'manufacturing',
  'apqr',
  'ebmr',
  'lifescience',
  'life science',
  'product',
  'platform',
  'automation',
  'automate',
  'pricing',
  'price',
  'revenue',
  'monetize',
  'monetizing',
  'monetization',
  'business model',
  'strategy',
  'competitor',
  'competition',
  'alternative',
  'alternatives',
  'differentiation',
  'roadmap',
  'founder',
  'team',
  'customer',
  'traction',
  'funding',
  'raise',
  'round',
  'product automate'
];

const FRIENDLY_KEYWORDS = ['hi', 'hello', 'hey', 'gandalf', 'wizard'];

const STOP_KEYWORDS = ['joke', 'weather', 'sports', 'crypto', 'gaming'];

export interface IntentAnalysis {
  intent: IntentKey | null;
  guardrail: boolean;
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function analyzeIntent(message: string): IntentAnalysis {
  const normalized = normalize(message);

  if (!normalized) {
    return { intent: null, guardrail: false };
  }

  const hasDomain = DOMAIN_KEYWORDS.some((keyword) => normalized.includes(keyword));
  const isFriendly = FRIENDLY_KEYWORDS.some((keyword) => normalized.includes(keyword));
  const offTopic = STOP_KEYWORDS.some((keyword) => normalized.includes(keyword));

  const domainSignal = hasDomain || isFriendly;

  let bestIntent: IntentKey | null = null;
  let bestScore = 0;

  for (const intent of INTENTS) {
    let score = 0;
    for (const keyword of intent.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.split(' ').length >= 2 ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIntent = intent.key;
    }
  }

  return {
    intent: bestIntent,
    guardrail: (!domainSignal && !bestIntent) || (offTopic && !hasDomain)
  };
}

export function getIntentDefinition(key: IntentKey | null): IntentDefinition | undefined {
  if (!key) {
    return undefined;
  }
  return INTENTS.find((intent) => intent.key === key);
}
