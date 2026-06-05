DATASETS = [
    {"name": "users", "domain": "Customer", "owner": "Growth Data", "sensitivity": "PII", "quality": 97, "downstream": 42},
    {"name": "orders", "domain": "Commerce", "owner": "Revenue Data", "sensitivity": "Internal", "quality": 94, "downstream": 38},
    {"name": "payments", "domain": "Finance", "owner": "FinOps", "sensitivity": "PCI", "quality": 91, "downstream": 29},
    {"name": "customer_segments", "domain": "ML", "owner": "AI Platform", "sensitivity": "PII", "quality": 96, "downstream": 17},
    {"name": "marketing_campaigns", "domain": "Marketing", "owner": "Lifecycle", "sensitivity": "Internal", "quality": 89, "downstream": 15},
]

AIRFLOW_DAGS = [
    {"dag": "customer_360_pipeline", "status": "Healthy", "schedule": "Hourly", "runtime": "8m 24s", "owner": "Customer Data"},
    {"dag": "revenue_aggregation_daily", "status": "Warning", "schedule": "Daily", "runtime": "23m 10s", "owner": "Finance Data"},
    {"dag": "fraud_features_stream", "status": "Healthy", "schedule": "Streaming", "runtime": "Continuous", "owner": "ML Platform"},
    {"dag": "inventory_sync", "status": "Failed", "schedule": "Every 30m", "runtime": "12m 01s", "owner": "Supply Chain"},
]

DBT_MODELS = [
    {"model": "fct_orders", "layer": "Mart", "tests": "28/28", "freshness": "Fresh", "owner": "Analytics Eng"},
    {"model": "dim_customers", "layer": "Core", "tests": "34/35", "freshness": "Fresh", "owner": "Growth"},
    {"model": "int_payments_cleaned", "layer": "Intermediate", "tests": "19/21", "freshness": "Delayed", "owner": "Finance"},
    {"model": "ml_customer_features", "layer": "Feature", "tests": "41/41", "freshness": "Fresh", "owner": "AI Platform"},
]

LINEAGE_NODES = [
    {"id": "users", "label": "users", "type": "table"},
    {"id": "dim_customers", "label": "dim_customers", "type": "dbt_model"},
    {"id": "fct_orders", "label": "fct_orders", "type": "dbt_model"},
    {"id": "exec_dashboard", "label": "Executive Revenue Dashboard", "type": "dashboard"},
    {"id": "churn_model", "label": "Churn Prediction Model", "type": "ml_model"},
    {"id": "customer_360_pipeline", "label": "customer_360_pipeline", "type": "airflow_dag"},
]

LINEAGE_EDGES = [
    {"source": "users", "target": "dim_customers", "relationship": "FEEDS"},
    {"source": "dim_customers", "target": "fct_orders", "relationship": "DEPENDS_ON"},
    {"source": "fct_orders", "target": "exec_dashboard", "relationship": "GENERATES"},
    {"source": "dim_customers", "target": "churn_model", "relationship": "USES"},
    {"source": "customer_360_pipeline", "target": "dim_customers", "relationship": "TRANSFORMS"},
]

NOTIFICATIONS = [
    {"severity": "critical", "message": "Schema drift detected in payments table."},
    {"severity": "warning", "message": "inventory_sync DAG failed after upstream API timeout."},
    {"severity": "critical", "message": "customer_id removal requires approval from 3 data owners."},
    {"severity": "warning", "message": "dbt model int_payments_cleaned freshness delayed by 2 hours."},
]
