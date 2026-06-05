# AI-Powered Data Lineage & Impact Analysis Platform

Full-stack portfolio project for Data Engineering, Metadata Management, Data Lineage, and AI Impact Analysis.

## Apps

- `frontend` — React + Vite + TypeScript enterprise SaaS UI
- `backend` — FastAPI API with mock metadata, lineage, impact analysis, and AI assistant endpoints

## Run with Docker

```bash
docker compose up --build
```

Frontend:

```bash
http://localhost:5173
```

Backend API:

```bash
http://localhost:8000/docs
```

## Run Manually

Backend:

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Frontend:

```bash
cd frontend
npm install
npm run dev
```

## Portfolio Features

- Data catalog
- Lineage graph API
- Impact analysis API
- Airflow DAG monitoring
- dbt model monitoring
- Metadata search
- AI governance assistant
- PostgreSQL-ready schema
- Neo4j-ready graph model
