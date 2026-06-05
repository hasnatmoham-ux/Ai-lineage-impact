CREATE CONSTRAINT table_id IF NOT EXISTS FOR (t:Table) REQUIRE t.id IS UNIQUE;
CREATE CONSTRAINT column_id IF NOT EXISTS FOR (c:Column) REQUIRE c.id IS UNIQUE;
CREATE CONSTRAINT dag_id IF NOT EXISTS FOR (d:AirflowDAG) REQUIRE d.id IS UNIQUE;
CREATE CONSTRAINT dbt_id IF NOT EXISTS FOR (m:DbtModel) REQUIRE m.id IS UNIQUE;

MERGE (users:Table {id:'users', name:'users', domain:'Customer'})
MERGE (customerId:Column {id:'users.customer_id', name:'customer_id', type:'uuid'})
MERGE (dimCustomers:DbtModel {id:'dim_customers', name:'dim_customers'})
MERGE (fctOrders:DbtModel {id:'fct_orders', name:'fct_orders'})
MERGE (dashboard:Dashboard {id:'executive_revenue_dashboard', name:'Executive Revenue Dashboard'})
MERGE (churn:MLModel {id:'churn_prediction_model', name:'Churn Prediction Model'})
MERGE (dag:AirflowDAG {id:'customer_360_pipeline', name:'customer_360_pipeline'})

MERGE (users)-[:HAS_COLUMN]->(customerId)
MERGE (dag)-[:TRANSFORMS]->(dimCustomers)
MERGE (users)-[:FEEDS]->(dimCustomers)
MERGE (dimCustomers)-[:DEPENDS_ON]->(fctOrders)
MERGE (fctOrders)-[:GENERATES]->(dashboard)
MERGE (dimCustomers)-[:USES]->(churn);

MATCH (c:Column {id:'users.customer_id'})<-[:HAS_COLUMN]-(t:Table)-[*1..4]->(downstream)
RETURN downstream;
