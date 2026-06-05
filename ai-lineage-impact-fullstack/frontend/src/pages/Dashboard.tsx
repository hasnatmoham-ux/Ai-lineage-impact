import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function Dashboard() {
  const [metrics, setMetrics] = useState<any[]>([]);
  const [datasets, setDatasets] = useState<any[]>([]);

  useEffect(() => {
    api.metrics().then(setMetrics);
    api.datasets().then(setDatasets);
  }, []);

  return <div className="page"><div className="metrics-grid">{metrics.map(m => <Card key={m.label}><p className="muted">{m.label}</p><h2>{m.value}</h2><span className="pill">{m.delta}</span></Card>)}</div><Card title="Highest Impact Data Assets"><div className="asset-list">{datasets.map(d => <div className="asset-row" key={d.name}><div><strong>{d.name}</strong><p>{d.domain} · {d.owner}</p></div><span>{d.downstream} downstream</span></div>)}</div></Card></div>;
}
