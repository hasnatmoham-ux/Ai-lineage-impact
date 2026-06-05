CREATE TABLE users (
    id UUID PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE projects (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    owner_id UUID REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE data_sources (
    id UUID PRIMARY KEY,
    project_id UUID REFERENCES projects(id),
    name VARCHAR(255) NOT NULL,
    source_type VARCHAR(100) NOT NULL,
    connection_uri TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE datasets (
    id UUID PRIMARY KEY,
    data_source_id UUID REFERENCES data_sources(id),
    name VARCHAR(255) NOT NULL,
    domain VARCHAR(100),
    owner VARCHAR(255),
    sensitivity VARCHAR(100),
    quality_score INT CHECK (quality_score BETWEEN 0 AND 100)
);

CREATE TABLE tables (
    id UUID PRIMARY KEY,
    dataset_id UUID REFERENCES datasets(id),
    name VARCHAR(255) NOT NULL,
    schema_name VARCHAR(255)
);

CREATE TABLE columns (
    id UUID PRIMARY KEY,
    table_id UUID REFERENCES tables(id),
    name VARCHAR(255) NOT NULL,
    data_type VARCHAR(100),
    is_nullable BOOLEAN DEFAULT TRUE,
    is_primary_key BOOLEAN DEFAULT FALSE
);

CREATE TABLE lineage_relationships (
    id UUID PRIMARY KEY,
    source_asset VARCHAR(255) NOT NULL,
    target_asset VARCHAR(255) NOT NULL,
    relationship_type VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_lineage_source ON lineage_relationships(source_asset);
CREATE INDEX idx_lineage_target ON lineage_relationships(target_asset);
