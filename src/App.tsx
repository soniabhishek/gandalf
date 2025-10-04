import ChatWindow from './components/ChatWindow';
import HeroGandalf from './components/HeroGandalf';
import HighlightsStrip from './components/HighlightsStrip';
import { useChatEngine } from './hooks/useChatEngine';

const App = () => {
  const { messages, sendMessage } = useChatEngine();

  return (
    <div className="app-frame">
      <HighlightsStrip />
      <main className="app-layout">
        <section className="chat-panel">
          <ChatWindow messages={messages} onSend={sendMessage} />
        </section>
        <aside className="hero-panel">
          <HeroGandalf />
        </aside>
      </main>
    </div>
  );
};

export default App;
