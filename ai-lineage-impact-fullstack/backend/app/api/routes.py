from fastapi import APIRouter, Query

from app.data.mock_store import DATASETS, AIRFLOW_DAGS, DBT_MODELS, NOTIFICATIONS
from app.schemas.schemas import ImpactRequest, AIQueryRequest
from app.services.impact_service import analyze_impact, get_lineage_graph
from app.services.ai_service import answer_question

router = APIRouter()


@router.get("/metrics")
def get_metrics():
    return [
        {"label": "Datasets Tracked", "value": "428", "delta": "+18 this week"},
        {"label": "Lineage Edges", "value": "2,934", "delta": "+11.4%"},
        {"label": "Active DAGs", "value": "76", "delta": "4 failing"},
        {"label": "Critical Impacts", "value": "12", "delta": "Needs review"},
    ]


@router.get("/datasets")
def get_datasets():
    return DATASETS


@router.get("/airflow/dags")
def get_airflow_dags():
    return AIRFLOW_DAGS


@router.get("/dbt/models")
def get_dbt_models():
    return DBT_MODELS


@router.get("/lineage")
def lineage():
    return get_lineage_graph()


@router.post("/impact-analysis")
def impact_analysis(payload: ImpactRequest):
    return analyze_impact(payload.question, payload.table, payload.column)


@router.post("/ai/query")
def ai_query(payload: AIQueryRequest):
    return answer_question(payload.question)


@router.get("/metadata/search")
def metadata_search(q: str = Query(default="customer_id")):
    matches = [
        {"name": "users.customer_id", "type": "column", "owner": "Growth Data"},
        {"name": "orders.customer_id", "type": "column", "owner": "Revenue Data"},
        {"name": "ml_customer_features.customer_id", "type": "feature", "owner": "AI Platform"},
        {"name": "Customer Retention Dashboard", "type": "dashboard", "owner": "Growth Analytics"},
    ]
    return [m for m in matches if q.lower() in m["name"].lower()] or matches


@router.get("/notifications")
def notifications():
    return NOTIFICATIONS
