import { useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function ImpactAnalysis() {
  const [question, setQuestion] = useState('If I remove customer_id from users table, what breaks?');
  const [result, setResult] = useState<any>(null);

  const analyze = async () => setResult(await api.impactAnalysis(question));

  return <div className="page"><Card title="AI Impact Analysis"><div className="ai-query-box"><input value={question} onChange={e => setQuestion(e.target.value)} /><button onClick={analyze}>Analyze Impact</button></div>{result && <><div className="impact-panel"><p className="muted">Risk Level</p><h2 className="danger">{result.risk}</h2><p>{result.summary}</p></div><div className="impact-grid">{Object.entries(result.impacted).map(([key, values]: any) => <Card key={key} title={key}>{values.map((x: string) => <span className="tag" key={x}>{x}</span>)}</Card>)}</div><Card title="Recommended Remediation"><ol>{result.recommendations.map((r: string) => <li key={r}>{r}</li>)}</ol></Card></>}</Card></div>;
}
