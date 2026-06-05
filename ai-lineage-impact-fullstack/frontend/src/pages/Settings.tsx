import Card from '../components/Card';
export default function Settings() {
  return <div className="page"><Card title="Platform Settings"><div className="settings-grid"><label>Backend API<input defaultValue="http://localhost:8000" /></label><label>Neo4j URI<input placeholder="bolt://localhost:7687" /></label><label>PostgreSQL<input placeholder="postgresql://user:pass@localhost:5432/lineage" /></label><label>LLM Provider<input placeholder="OpenAI / Gemini" /></label></div><button className="primary-btn">Save Settings</button></Card></div>;
}
