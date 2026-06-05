from app.data.mock_store import LINEAGE_NODES, LINEAGE_EDGES


def analyze_impact(question: str, table: str | None = None, column: str | None = None) -> dict:
    normalized = question.lower()
    target_column = column or ("customer_id" if "customer_id" in normalized else "unknown_column")
    target_table = table or ("users" if "users" in normalized else "unknown_table")

    if target_column == "customer_id" or target_table == "users":
        return {
            "question": question,
            "risk": "Critical",
            "summary": (
                "Removing customer_id from users will break identity joins across customer, order, fraud, "
                "retention, and ML feature workflows. The highest risk is incorrect churn prediction, "
                "incomplete customer analytics, and broken executive reporting."
            ),
            "impacted": {
                "dags": ["customer_360_pipeline", "fraud_features_stream"],
                "dbt": ["dim_customers", "ml_customer_features", "fct_orders"],
                "dashboards": ["Executive Revenue Dashboard", "Customer Retention Dashboard"],
                "mlModels": ["Churn Prediction Model", "Fraud Risk Scoring Model"]
            },
            "recommendations": [
                "Create a replacement stable_customer_key before removing customer_id.",
                "Backfill downstream dbt models and ML feature tables.",
                "Deploy compatibility views for dashboards during migration.",
                "Run data quality checks and approval workflow before production release."
            ]
        }

    return {
        "question": question,
        "risk": "Medium",
        "summary": "The requested change has downstream dependencies, but no critical customer identity risk was detected.",
        "impacted": {
            "dags": ["revenue_aggregation_daily"],
            "dbt": ["fct_orders"],
            "dashboards": ["Executive Revenue Dashboard"],
            "mlModels": []
        },
        "recommendations": [
            "Run dbt dependency checks.",
            "Notify data owners.",
            "Validate dashboards after deployment."
        ]
    }


def get_lineage_graph() -> dict:
    return {"nodes": LINEAGE_NODES, "edges": LINEAGE_EDGES}
