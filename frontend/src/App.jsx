import React, { useState, useEffect, useRef } from 'react';
import { Send, Bot, Mic, ArrowRight } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

function Home({ onStartChat }) {
  return (
    <div className="home-container">
      <header className="home-header">
        <div className="logo-area">
          <Bot size={32} color="#795238" />
          <h1>CivilBot</h1>
        </div>
        <p className="hero-subtitle">Your Expert Civil Engineering Assistant</p>
      </header>

      <main className="home-main">
        <div className="cards-container" style={{ justifyContent: 'center' }}>
          <div className="card start-chat-card" onClick={onStartChat} style={{ width: '350px', alignItems: 'center', textAlign: 'center' }}>
            <h3>Start Chatting</h3>
            <p>Get instant answers to your civil engineering questions.</p>
            <span className="card-action" style={{ fontSize: '1.2rem', marginTop: '10px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              Start Now <ArrowRight size={20} />
            </span>
          </div>
        </div>

        <section className="features-section">
          <div className="feature">
            <h4>Structural Analysis</h4>
            <p>Get insights on load-bearing capacities and structural integrity.</p>
          </div>
          <div className="feature">
            <h4>Cost Estimation</h4>
            <p>Approximate budget planning for your construction needs.</p>
          </div>
          <div className="feature">
            <h4>Material Guide</h4>
            <p>Expert advice on selecting the right materials for your project.</p>
          </div>
        </section>
      </main>

      <footer className="home-footer">
        <p>© 2024 CivilBot AI. Built for Engineers.</p>
        <div className="footer-links">
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
          <span>Contact Support</span>
        </div>
      </footer>
    </div>
  );
}

function ChatInterface({ onHome }) {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hello! I am CivilBot, your Civil Engineering expert assistant. How can I help you today?", sender: 'bot', timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsTyping(true);

    try {
      const response = await fetch('http://localhost:8000/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: currentInput }),
      });

      if (!response.ok) {
        throw new Error('Backend error');
      }

      const data = await response.json();

      const botMessage = {
        id: Date.now() + 1,
        text: data.response,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        text: "Error: " + error.message,
        sender: 'bot',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-wrapper">
      <header className="chat-header">
        <div className="bot-avatar">
          <Bot size={24} />
        </div>
        <div style={{ flex: 1 }}>
          <h3>CivilBot</h3>
          <p style={{ fontSize: '12px', opacity: 0.8 }}>Online</p>
        </div>
        <button onClick={onHome} className="logout-button" title="Back to Home" style={{ fontSize: '0.9rem' }}>
          Exit Chat
        </button>
      </header>

      <div className="chat-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.sender}`}>
            <div className="message-content">
              {msg.sender === 'bot' ? (
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              ) : (
                msg.text
              )}
            </div>
            <span className="timestamp">{msg.timestamp}</span>
          </div>
        ))}
        {isTyping && (
          <div className="typing-indicator">
            CivilBot is typing...
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form className="input-area" onSubmit={handleSend}>
        <div className="input-container">
          <input
            type="text"
            placeholder="Type a message"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        {input.trim() ? (
          <button type="submit" className="send-button">
            <Send size={20} />
          </button>
        ) : (
          <div className="send-button" style={{ backgroundColor: '#667781' }}>
            <Mic size={20} />
          </div>
        )}
      </form>
    </div>
  );
}

function App() {
  const [view, setView] = useState('home'); // 'home' or 'chat'

  if (view === 'chat') {
    return <ChatInterface onHome={() => setView('home')} />;
  }

  return <Home onStartChat={() => setView('chat')} />;
}

export default App;
