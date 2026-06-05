import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import DataCatalog from './pages/DataCatalog';
import LineageExplorer from './pages/LineageExplorer';
import ImpactAnalysis from './pages/ImpactAnalysis';
import AirflowMonitoring from './pages/AirflowMonitoring';
import DbtModels from './pages/DbtModels';
import MetadataSearch from './pages/MetadataSearch';
import AIAssistant from './pages/AIAssistant';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/catalog" element={<DataCatalog />} />
          <Route path="/lineage" element={<LineageExplorer />} />
          <Route path="/impact" element={<ImpactAnalysis />} />
          <Route path="/airflow" element={<AirflowMonitoring />} />
          <Route path="/dbt" element={<DbtModels />} />
          <Route path="/metadata" element={<MetadataSearch />} />
          <Route path="/assistant" element={<AIAssistant />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
