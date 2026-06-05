import { useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function AIAssistant() {
  const [question, setQuestion] = useState('What uses customer_id?');
  const [answer, setAnswer] = useState<any>(null);
  const send = async () => setAnswer(await api.aiQuery(question));

  return <div className="page"><Card title="AI Data Governance Copilot"><div className="chat-window"><div className="message user">{question}</div>{answer && <div className="message ai">{answer.answer}<br/><br/>Sources: {answer.sources.join(', ')}</div>}</div><div className="chat-input"><input value={question} onChange={e => setQuestion(e.target.value)} /><button onClick={send}>Send</button></div></Card></div>;
}
