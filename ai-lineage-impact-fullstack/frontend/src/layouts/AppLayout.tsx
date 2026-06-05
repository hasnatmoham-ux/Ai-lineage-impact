import { NavLink, Outlet } from 'react-router-dom';
import { Activity, Bell, Bot, Database, GitBranch, Home, Layers, Search, Settings, Workflow, Zap } from 'lucide-react';

const nav = [
  ['Dashboard','/dashboard',Home], ['Data Catalog','/catalog',Database], ['Lineage Explorer','/lineage',GitBranch],
  ['Impact Analysis','/impact',Zap], ['Airflow Monitoring','/airflow',Workflow], ['dbt Models','/dbt',Layers],
  ['Metadata Search','/metadata',Search], ['AI Assistant','/assistant',Bot], ['Notifications','/notifications',Bell], ['Settings','/settings',Settings],
] as const;

export default function AppLayout() {
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><div className="brand-icon"><Activity size={22}/></div><div><strong>LineageAI</strong><span>Impact Intelligence</span></div></div><nav>{nav.map(([label,path,Icon]) => <NavLink key={path} to={path} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}><Icon size={18}/>{label}</NavLink>)}</nav></aside><main className="main"><header className="topbar"><div><p className="eyebrow">Connected Full-Stack Data Platform</p><h1>AI-Powered Data Lineage & Impact Analysis</h1></div><button className="primary-btn">Run New Scan</button></header><Outlet /></main></div>;
}
