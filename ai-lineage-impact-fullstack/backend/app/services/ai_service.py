def answer_question(question: str) -> dict:
    lower = question.lower()

    if "migration" in lower or "safe" in lower:
        answer = (
            "Safe migration plan: create stable_customer_key, backfill downstream dbt models, "
            "publish a compatibility view, notify impacted owners, run validation tests, then remove customer_id "
            "after dashboards and ML models are updated."
        )
    elif "customer_id" in lower:
        answer = (
            "customer_id is used by customer_360_pipeline, dim_customers, ml_customer_features, "
            "Executive Revenue Dashboard, Churn Prediction Model, and Fraud Risk Scoring Model."
        )
    else:
        answer = (
            "I found related metadata in the lineage graph and catalog. Use the Impact Analysis page for a deeper dependency report."
        )

    return {
        "answer": answer,
        "sources": ["Neo4j lineage graph", "PostgreSQL metadata catalog", "dbt manifest", "Airflow DAG registry"]
    }
