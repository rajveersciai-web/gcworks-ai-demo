import pytest
from fastapi.testclient import TestClient
from backend.main import app, init_db
from backend.database import fetch_chunks_for_tenant

client = TestClient(app)

def setup_module(module):
    init_db()

def test_health_check():
    response = client.get("/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "healthy"
    assert data["database"] == "connected"

def test_tenant_query_retrieval():
    response = client.post("/v1/retrieve", json={
        "tenant_id": "gcworks_core",
        "query": "GC Works 8(a) HUBZone civil construction"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "gcworks_core"
    assert "synthesized_answer" in data
    assert len(data["citations"]) > 0
    assert 0.0 <= data["semantic_score"] <= 1.0

def test_tenant_isolation():
    # Query for gcworks_core
    resp_gcworks = client.post("/v1/retrieve", json={
        "tenant_id": "gcworks_core",
        "query": "Certified 8(a) and HUBZone"
    })
    assert resp_gcworks.status_code == 200
    data_gcworks = resp_gcworks.json()
    for cite in data_gcworks["citations"]:
        # Verify citations pertain to gcworks_core chunks, not compliance_kernel
        assert "Grounded Capability Statement" not in cite["content"]

    # Query for compliance_kernel
    resp_compliance = client.post("/v1/retrieve", json={
        "tenant_id": "compliance_kernel",
        "query": "Grounded Capability Statement & Compliance Synthesis"
    })
    assert resp_compliance.status_code == 200
    data_compliance = resp_compliance.json()
    assert data_compliance["resolved_tenant"] == "compliance_kernel"
    assert len(data_compliance["citations"]) > 0

def test_pydantic_validation_error():
    # Missing query should fail validation (HTTP 422)
    response = client.post("/v1/retrieve", json={
        "tenant_id": "gcworks_core"
    })
    assert response.status_code == 422

def test_tenant_auto_fallback():
    # If tenant_id is omitted or empty, defaults to gcworks_core
    response = client.post("/v1/retrieve", json={
        "query": "8(a) HUBZone compliance"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "gcworks_core"

def test_vague_query_rewrite_retry_and_tenant_isolation():
    # Send a vague/indirect query that initial scoring (<0.25) will fail, triggering rewrite retry
    response = client.post("/v1/retrieve", json={
        "tenant_id": "gcworks_core",
        "query": "vague_indirect_test_query_xyz"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "gcworks_core"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    
    # Verify strict tenant_id isolation (no cross-tenant leakage)
    for cite in data["citations"]:
        assert "compliance_kernel" not in cite["content"].lower()
        assert "federal_bids" not in cite["content"].lower()

def test_vague_query_rewrite_retry_federal_bids():
    # Send vague query for federal_bids to verify query rewrite retry and recovery with tenant isolation
    response = client.post("/v1/retrieve", json={
        "tenant_id": "federal_bids",
        "query": "completely_obscure_query_999"
    })
    assert response.status_code == 200
    data = response.json()
    assert data["resolved_tenant"] == "federal_bids"
    assert data["query_rewritten"] is True
    assert data["rewritten_query"] is not None
    assert len(data["citations"]) > 0
    for cite in data["citations"]:
        assert "GC Works Inc. Certified 8(a)" not in cite["content"]
        assert "Grounded Capability Statement" not in cite["content"]
