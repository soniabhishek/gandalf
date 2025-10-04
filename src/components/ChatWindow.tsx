import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Message } from '../types';
import VideoCard from './VideoCard';

interface ChatWindowProps {
  messages: Message[];
  onSend: (text: string) => void;
}

const quickPrompts = [
  'Give me the company overview',
  'Who are the founders?',
  'Show me the market size',
  'What traction do you have?',
  'What does the product automate?',
  'How are you monetizing?',
  'Any funding details?'
];

const markdownComponents: Components = {
  a: ({ node: _node, ...props }) => (
    <a {...props} target="_blank" rel="noopener noreferrer">
      {props.children}
    </a>
  )
};

const ChatWindow = ({ messages, onSend }: ChatWindowProps) => {
  const [draft, setDraft] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [messages]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }
    onSend(draft);
    setDraft('');
    inputRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (draft.trim()) {
        onSend(draft);
        setDraft('');
        inputRef.current?.focus();
      }
    }
  };

  return (
    <div className="chat-shell">
      <div className="chat-header">
        <div>
          <h2>PlutoxAI Investor Desk</h2>
          <p>
            Probe PlutoxAI's compliance automation story and I'll keep the diligence witty yet
            on-label.
          </p>
        </div>
        <button
          type="button"
          className="focus-button"
          onClick={() => inputRef.current?.focus()}
        >
          Focus Spell
        </button>
      </div>

      <div className="chat-body">
        {messages.map((message) => (
          <div key={message.id} className={`bubble ${message.sender} ${message.tone ?? 'default'}`}>
            {message.text ? (
              <ReactMarkdown
                className="bubble-markdown"
                remarkPlugins={[remarkGfm]}
                components={markdownComponents}
              >
                {message.text}
              </ReactMarkdown>
            ) : null}
            {message.media ? <VideoCard media={message.media} /> : null}
            {message.isStreaming ? (
              <div className="bubble-loader" aria-hidden="true">
                <span className="spark spark-1" />
                <span className="spark spark-2" />
                <span className="spark spark-3" />
              </div>
            ) : null}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="prompt-ribbon">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => {
              setDraft('');
              onSend(prompt);
              inputRef.current?.focus();
            }}
          >
            {prompt}
          </button>
        ))}
      </div>

      <form className="chat-input" onSubmit={handleSubmit}>
        <textarea
          ref={inputRef}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Drop your next compliance question..."
          rows={2}
        />
        <button type="submit">Cast Reply</button>
      </form>
    </div>
  );
};

export default ChatWindow;
