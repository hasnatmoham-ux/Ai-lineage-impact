import { useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function MetadataSearch() {
  const [q, setQ] = useState('customer_id');
  const [rows, setRows] = useState<any[]>([]);
  const search = async () => setRows(await api.metadataSearch(q));
  return <div className="page"><Card title="Metadata Search"><div className="search-hero"><input value={q} onChange={e => setQ(e.target.value)} /><button onClick={search}>Search</button></div>{rows.map(r => <div className="result-item" key={r.name}><strong>{r.name}</strong><p>{r.type} · {r.owner}</p></div>)}</Card></div>;
}
