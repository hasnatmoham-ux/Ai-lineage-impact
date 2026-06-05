import { useEffect, useState } from 'react';
import Card from '../components/Card';
import DataTable from '../components/DataTable';
import { api } from '../services/api';

export default function DataCatalog() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { api.datasets().then(setRows); }, []);
  return <div className="page"><Card title="Data Catalog"><div className="toolbar"><input placeholder="Search datasets..." /><button>Filter</button></div><DataTable columns={['name','domain','owner','sensitivity','quality','downstream']} rows={rows}/></Card></div>;
}
