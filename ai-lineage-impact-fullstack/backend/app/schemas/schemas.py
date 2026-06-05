from pydantic import BaseModel
from typing import List, Dict, Any


class ImpactRequest(BaseModel):
    question: str
    table: str | None = None
    column: str | None = None


class AIQueryRequest(BaseModel):
    question: str


class ImpactResponse(BaseModel):
    question: str
    risk: str
    summary: str
    impacted: Dict[str, List[str]]
    recommendations: List[str]


class AIQueryResponse(BaseModel):
    answer: str
    sources: List[str]
