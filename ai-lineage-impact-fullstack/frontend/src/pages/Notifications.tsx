import { useEffect, useState } from 'react';
import Card from '../components/Card';
import { api } from '../services/api';

export default function Notifications() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api.notifications().then(setRows); }, []);
  return <div className="page"><Card title="Notifications">{rows.map((n, i) => <div className="notification" key={i}><strong>{n.severity}</strong>: {n.message}</div>)}</Card></div>;
}
