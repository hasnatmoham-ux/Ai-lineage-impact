import { useEffect, useState } from 'react';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { api } from '../services/api';

export default function AirflowMonitoring() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api.airflowDags().then(setRows); }, []);
  return <div className="page"><Card title="Airflow Monitoring"><DataTable columns={['dag','status','schedule','runtime','owner']} rows={rows}/></Card></div>;
}
