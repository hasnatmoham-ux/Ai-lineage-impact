import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function LineageExplorer() {
  const [graph, setGraph] = useState<any>({ nodes: [], edges: [] });
  useEffect(() => { api.lineage().then(setGraph); }, []);
  return <div className="page"><Card title="Lineage Explorer"><div className="toolbar"><input placeholder="Search table, column, DAG, dashboard..." /><button>Expand Downstream</button></div><div className="graph-list"><h3>Nodes</h3>{graph.nodes.map((n: any) => <span className="tag" key={n.id}>{n.label} · {n.type}</span>)}<h3>Relationships</h3>{graph.edges.map((e: any, i: number) => <div className="notification" key={i}>{e.source} → {e.relationship} → {e.target}</div>)}</div></Card></div>;
}
