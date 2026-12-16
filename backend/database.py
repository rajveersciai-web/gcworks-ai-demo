import sqlite3
import json
import os
from typing import List, Dict, Any, Optional

DB_PATH = os.path.join(os.path.dirname(__file__), "spatial_studio.db")

def get_db_connection() -> sqlite3.Connection:
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db() -> None:
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS knowledge_chunks (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            tenant_id TEXT NOT NULL,
            title TEXT NOT NULL,
            content TEXT NOT NULL,
            embedding TEXT,
            metadata TEXT
        )
    """)
    conn.commit()
    
    # Check if gcworks_core exists; if not, re-seed with GC Works and legacy chunks
    cursor.execute("SELECT COUNT(*) as count FROM knowledge_chunks WHERE tenant_id = 'gcworks_core'")
    row = cursor.fetchone()
    if not row or row["count"] == 0:
        cursor.execute("DELETE FROM knowledge_chunks")
        seed_chunks = [
            # GC Works Core Chunks (12 comprehensive chunks)
            (
                "gcworks_core",
                "GC Works Inc. Certified 8(a) & HUBZone Contractor Profile",
                "GC Works Inc. is a premier certified 8(a) and HUBZone civil construction, asphalt paving, and federal/state/local government contractor serving NPS, US DOT, FHWA, USAF, USCG, EPA, Miami-Dade County, and FDOT with elite engineering excellence and audit-ready estimating.",
                json.dumps([0.18, 0.89, 0.35, 0.76]),
                json.dumps({"category": "company_profile", "certifications": "8(a), HUBZone"})
            ),
            (
                "gcworks_core",
                "In-Memory Contiguous Embedding Cache (14ms vs 420ms)",
                "High-performance in-memory contiguous embedding cache delivering 14ms cached vector lookup latency compared to 420ms uncached PostgreSQL/pgvector queries, ensuring instantaneous bid triage and proposal synthesis.",
                json.dumps([0.24, 0.82, 0.42, 0.69]),
                json.dumps({"category": "performance", "cached_ms": 14, "uncached_ms": 420})
            ),
            (
                "gcworks_core",
                "Strict Pydantic JSON Schemas & 0.25 Confidence Gate",
                "Enforces strict Pydantic JSON output schemas and a 0.25 similarity confidence gate with a bounded 1-step query rewrite loop, guaranteeing bid documents and compliance packets never hallucinate contract numbers or clauses.",
                json.dumps([0.20, 0.86, 0.38, 0.72]),
                json.dumps({"category": "compliance", "confidence_gate": 0.25})
            ),
            (
                "gcworks_core",
                "Unified Estimating, Change Order & Subcontractor Tracker",
                "Unified operational view linking estimating takeoff items, subcontractor quotes, change orders, and closeout status seamlessly across Google Workspace and QuickBooks workflows.",
                json.dumps([0.22, 0.84, 0.40, 0.70]),
                json.dumps({"category": "operations", "workflows": "Google Workspace, QuickBooks"})
            ),
            (
                "federal_bids",
                "SAM.gov & BidNet Automated RFP/RFQ Triage",
                "Automated ingestion and priority scoring of civil, paving, and federal 8(a)/HUBZone RFPs, RFQs, and ITBs from SAM.gov, BidNet, FDOT, and Miami-Dade County with real-time deadline risk alerts and win/loss historical pricing insights.",
                json.dumps([0.31, 0.64, 0.82, 0.46]),
                json.dumps({"category": "bid_pipeline", "sources": "SAM.gov, BidNet, FDOT, Miami-Dade"})
            ),
            (
                "federal_bids",
                "Federal & State Agency Client Portfolio",
                "Executing multi-million dollar civil infrastructure, highway asphalt resurfacing, and runway paving projects for the National Park Service (NPS), US Department of Transportation (US DOT), Federal Highway Administration (FHWA), US Air Force (USAF), US Coast Guard (USCG), Environmental Protection Agency (EPA), Miami-Dade County, and Florida Department of Transportation (FDOT).",
                json.dumps([0.29, 0.67, 0.79, 0.48]),
                json.dumps({"category": "clients", "agencies": "NPS, US DOT, FHWA, USAF, USCG, EPA, Miami-Dade, FDOT"})
            ),
            (
                "federal_bids",
                "Historical Win/Loss Pricing Intelligence",
                "Advanced pricing intelligence engine analyzing historical government contracting bids, prevailing wage labor rates (Davis-Bacon Act), aggregate material costs, and subcontractor margins to optimize win-rates on competitive 8(a) set-asides.",
                json.dumps([0.33, 0.61, 0.85, 0.44]),
                json.dumps({"category": "pricing", "intelligence": "historical_win_loss"})
            ),
            (
                "federal_bids",
                "Deadline Risk Alerts & Submittal Tracking",
                "Proactive deadline risk monitoring system flagging imminent solicitation closing dates, mandatory pre-bid site visits, and amendment acknowledgments across SAM.gov and state procurement portals.",
                json.dumps([0.27, 0.68, 0.78, 0.50]),
                json.dumps({"category": "risk_management", "alerts": "active"})
            ),
            (
                "compliance_kernel",
                "Grounded Capability Statement & Compliance Synthesis",
                "Automated generation of certified 8(a)/HUBZone capability statements, past performance project narratives, submittal logs, and FAR/DFARS compliance checklists directly from verified GC Works project records.",
                json.dumps([0.78, 0.23, 0.58, 0.92]),
                json.dumps({"category": "compliance_kernel", "outputs": "capability_statements, submittal_logs"})
            ),
            (
                "compliance_kernel",
                "Bounded 1-Step Query Rewrite Loop & Fail-Closed Guardrails",
                "Self-correcting RAG architecture featuring a bounded 1-step query rewrite retry loop and fail-closed abstention when similarity falls below the 0.25 confidence threshold, preventing erroneous hallucination of compliance data.",
                json.dumps([0.74, 0.25, 0.60, 0.88]),
                json.dumps({"category": "guardrails", "rewrite_loop": "1-step"})
            ),
            (
                "compliance_kernel",
                "Competitive Benchmark vs Legacy Platforms",
                "Outperforming legacy platforms (Procore, BuildingConnected, Deltek GovWin) through 14ms cached past-performance retrieval, strict Pydantic JSON validation, and automated compliance packet assembly.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "benchmarking", "competitors": "Procore, BuildingConnected, Deltek GovWin"})
            ),
            (
                "compliance_kernel",
                "Audit-Ready Estimating Ledger & QuickBooks Sync",
                "Complete audit-ready estimating ledger maintaining immutable line-item takeoff history, change order logs, and seamless QuickBooks financial synchronization for government contracting compliance.",
                json.dumps([0.80, 0.20, 0.62, 0.94]),
                json.dumps({"category": "audit", "sync": "QuickBooks"})
            ),
            # Legacy Tenants for test compatibility
            (
                "agentpress",
                "Vector Knowledge Index v4",
                "Primary embedding space for tenant telemetry, autonomous agent orchestration, and behavioral analytics across distributed nodes.",
                json.dumps([0.15, 0.88, 0.32, 0.74]),
                json.dumps({"category": "telemetry", "version": "4.2"})
            ),
            (
                "timple_ai",
                "Timple Neural Synthesizer",
                "Advanced spatial AI agent framework for predictive workflow automation and real-time visualization dashboards.",
                json.dumps([0.31, 0.62, 0.84, 0.45]),
                json.dumps({"category": "ai_core", "framework": "Timple-v3"})
            ),
            (
                "irukadark",
                "Irukadark Low-Latency Grid",
                "Ultra-fast edge computing mesh engineered to achieve sub-100ms micro-task execution across distributed geographic zones.",
                json.dumps([0.76, 0.21, 0.55, 0.90]),
                json.dumps({"category": "edge", "latency_target_ms": 100})
            )
        ]
        
        cursor.executemany("""
            INSERT INTO knowledge_chunks (tenant_id, title, content, embedding, metadata)
            VALUES (?, ?, ?, ?, ?)
        """, seed_chunks)
        conn.commit()
    conn.close()

def fetch_chunks_for_tenant(tenant_id: str) -> List[Dict[str, Any]]:
    conn = get_db_connection()
    cursor = conn.cursor()
    # Enforce strict row-level tenant isolation: WHERE tenant_id = ?
    cursor.execute("""
        SELECT id, tenant_id, title, content, embedding, metadata
        FROM knowledge_chunks
        WHERE tenant_id = ?
    """, (tenant_id.lower().strip(),))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for r in rows:
        emb = []
        try:
            if r["embedding"]:
                emb = json.loads(r["embedding"])
        except Exception:
            emb = []
            
        meta = {}
        try:
            if r["metadata"]:
                meta = json.loads(r["metadata"])
        except Exception:
            meta = {}
            
        results.append({
            "chunk_id": r["id"],
            "tenant_id": r["tenant_id"],
            "title": r["title"],
            "content": r["content"],
            "embedding": emb,
            "metadata": meta
        })
    return results
