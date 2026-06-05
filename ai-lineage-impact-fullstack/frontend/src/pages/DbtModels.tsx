import { useEffect, useState } from 'react';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { api } from '../services/api';

export default function DbtModels() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api.dbtModels().then(setRows); }, []);
  return <div className="page"><Card title="dbt Models"><DataTable columns={['model','layer','tests','freshness','owner']} rows={rows}/></Card></div>;
}
