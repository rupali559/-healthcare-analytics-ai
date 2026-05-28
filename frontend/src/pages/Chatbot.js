import React, { useState } from 'react';
import axios from 'axios';

const context = "USA has 5000 malaria cases and 120 deaths in 2020. India has 15000 malaria cases and 450 deaths in 2020. Brazil has 8000 dengue cases and 200 deaths in 2020. Nigeria has 20000 malaria cases and 600 deaths in 2020. China has 30000 COVID cases and 800 deaths in 2020. India has 50000 COVID cases in 2021. Nigeria has 12000 COVID cases in 2021.";

function Chatbot() {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleAsk = async () => {
    if (!question) return;
    const userMsg = { role: 'user', text: question };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:8000/chat', { question, context });
      const botMsg = { role: 'bot', text: res.data.answer };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'bot', text: 'Error connecting to AI service.' }]);
    }
    setQuestion('');
    setLoading(false);
  };

  return (
    <div style={{ padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
      <h1>AI Healthcare Assistant</h1>
      <p style={{ color: '#666' }}>Ask questions about the healthcare data</p>

      <div style={{ border: '1px solid #e5e7eb', borderRadius: '8px', height: '400px', overflowY: 'auto', padding: '1rem', marginBottom: '1rem', background: '#f9fafb' }}>
        {messages.length === 0 && (
          <p style={{ color: '#9ca3af', textAlign: 'center', marginTop: '2rem' }}>
            Ask something like: "Which country has highest malaria cases?"
          </p>
        )}
        {messages.map((msg, i) => (
          <div key={i} style={{ marginBottom: '1rem', textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <span style={{
              display: 'inline-block',
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              background: msg.role === 'user' ? '#1e40af' : 'white',
              color: msg.role === 'user' ? 'white' : '#111',
              border: msg.role === 'bot' ? '1px solid #e5e7eb' : 'none',
              maxWidth: '70%'
            }}>
              {msg.text}
            </span>
          </div>
        ))}
        {loading && <div style={{ color: '#9ca3af' }}>AI is thinking...</div>}
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <input
          type="text"
          value={question}
          onChange={e => setQuestion(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && handleAsk()}
          placeholder="Ask a question about healthcare data..."
          style={{ flex: 1, padding: '0.75rem', borderRadius: '6px', border: '1px solid #e5e7eb', fontSize: '1rem' }}
        />
        <button
          onClick={handleAsk}
          disabled={loading}
          style={{ background: '#1e40af', color: 'white', padding: '0.75rem 1.5rem', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '1rem' }}
        >
          Ask
        </button>
      </div>
    </div>
  );
}

export default Chatbot;
