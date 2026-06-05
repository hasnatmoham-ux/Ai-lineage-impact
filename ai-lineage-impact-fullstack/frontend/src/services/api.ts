const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API error: ${response.status}`);
  }

  return response.json();
}

export const api = {
  metrics: () => request<any[]>('/metrics'),
  datasets: () => request<any[]>('/datasets'),
  airflowDags: () => request<any[]>('/airflow/dags'),
  dbtModels: () => request<any[]>('/dbt/models'),
  lineage: () => request<any>('/lineage'),
  notifications: () => request<any[]>('/notifications'),
  metadataSearch: (q: string) => request<any[]>(`/metadata/search?q=${encodeURIComponent(q)}`),
  impactAnalysis: (question: string) =>
    request<any>('/impact-analysis', {
      method: 'POST',
      body: JSON.stringify({ question }),
    }),
  aiQuery: (question: string) =>
    request<any>('/ai/query', {
      method: 'POST',
      body: JSON.stringify({ question }),
    }),
};
