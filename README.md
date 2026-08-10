# RAG-based Telecom RAN Assistant

A production-oriented blueprint for building a Retrieval-Augmented Generation (RAG) assistant focused on Telecom Radio Access Network (RAN) operations.

## 1) Goal

Enable RAN engineers and NOC teams to ask natural-language questions such as:
- "Why did handover failures increase in Cluster-7 after yesterday's software rollout?"
- "Show likely causes of PRB saturation in Site ABC123 and suggested mitigations."
- "Summarize alarms and KPIs that point to uplink interference in the last 6 hours."

The assistant retrieves grounding evidence from trusted internal sources (runbooks, alarms, KPI dashboards, config snapshots, change logs) and generates actionable responses with citations.

## 2) High-level architecture

```text
User / NOC UI
   |
   v
API Gateway + AuthN/AuthZ
   |
   v
Orchestrator (RAG pipeline)
   |------------------------------|
   |                              |
   v                              v
Retriever Stack              LLM Inference
(BM25 + Vector + Reranker)   (policy + prompting)
   |
   v
Knowledge Layer
- Unstructured: SOPs, vendor docs, incident postmortems
- Semi-structured: Alarm catalogs, parameter dictionaries
- Structured/time-series: KPI/PM counters, CM configs, change records
```

## 3) Core capabilities

1. **RAN troubleshooting copilot**
   - Root-cause hinting based on symptom-to-cause mappings.
   - Multi-hop retrieval across alarms, KPIs, and change events.

2. **KPI-aware analysis**
   - Pulls recent trends (e.g., RRC success, ERAB drop, HO success).
   - Correlates spikes/drops with software/config/neighbor changes.

3. **Runbook-grounded recommendations**
   - Suggests remediation steps from approved operational playbooks.
   - Highlights confidence and missing data.

4. **Strict evidence citations**
   - Every answer cites source artifacts and timestamps.
   - No-answer mode when retrieval confidence is below threshold.

## 4) RAG data model

### 4.1 Document families
- **Static docs**: SOPs, vendor troubleshooting guides, architecture docs.
- **Operational docs**: Incident tickets, postmortems, outage reports.
- **Machine feeds**: Alarm events, PM counters, CM deltas, deployment logs.

### 4.2 Canonical metadata schema
Each chunk/record should carry:
- `source_type` (sop, alarm, kpi, cm_change, ticket, postmortem)
- `vendor` (Ericsson/Nokia/Huawei/etc.)
- `rat` (LTE, NR, DSS)
- `region`, `cluster`, `site_id`, `cell_id`
- `time_start`, `time_end`, `ingest_time`
- `sw_release`, `feature_flags`, `change_ticket`
- `severity` (for alarms/incidents)

This metadata enables scoped retrieval (e.g., same region/time window/RAT).

## 5) Retrieval strategy

Use a **hybrid retriever**:

1. **Lexical retrieval (BM25)** for exact tokens:
   - Alarm names, parameter keys, error codes, counters.

2. **Dense retrieval (embeddings)** for semantic matches:
   - Similar incident narratives and mitigation patterns.

3. **Metadata filtering** before ranking:
   - Constrain by time window, vendor, site/cluster, RAT.

4. **Cross-encoder reranking**:
   - Top-k candidates reranked by relevance to the exact query.

5. **Context assembly**:
   - Compose evidence blocks from diverse source types.
   - Deduplicate near-identical chunks.

## 6) Answering policy (safety + reliability)

- **Grounded-only responses**: no claims without retrieved evidence.
- **Confidence gating**: if confidence < threshold, return clarification questions.
- **Operational safety**: mark risky actions that require human approval.
- **Auditability**: log query, retrieved docs, prompt version, model output.
- **PII/security controls**: redact sensitive subscriber/operator data.

## 7) Suggested implementation phases

### Phase 1: MVP (2-4 weeks)
- Ingest static docs + runbooks.
- Build hybrid retrieval and citation-enabled Q&A.
- Deliver web chat with source panel.

### Phase 2: Ops correlation (4-8 weeks)
- Add alarms, KPI summaries, and change-log ingestion.
- Implement time-window and topology-aware retrieval filters.
- Add "what changed before degradation" query templates.

### Phase 3: Production hardening (8+ weeks)
- RBAC, tenancy isolation, monitoring, cost controls.
- Evaluation harness (hallucination rate, citation accuracy, task success).
- Feedback loop for retriever tuning and runbook updates.

## 8) Evaluation metrics

- **Retrieval Recall@k** on labeled telecom troubleshooting queries.
- **Citation Precision** (are cited passages truly supporting answer claims?).
- **Groundedness score** (fraction of answer statements backed by evidence).
- **MTTR impact** (mean time to resolution before/after assistant).
- **Analyst satisfaction** (usefulness and trust ratings).

## 9) Example user queries

- "Top 3 likely causes of HO failure rise in Cluster-West between 10:00-14:00 UTC."
- "Which configuration changes preceded PRACH failure increase at Site X?"
- "Summarize high-severity alarms correlated with UL throughput drop in NR cells."
- "Give safe first-step mitigations from approved runbooks for RLF spikes."

## 10) Recommended tech stack (reference)

- **Ingestion/ETL**: Python + Airflow (or Dagster)
- **Storage**:
  - Object store for raw artifacts
  - SQL/TSDB for KPI aggregates
  - Vector DB (e.g., pgvector/Weaviate/Milvus)
- **Retrieval**: BM25 + embedding model + reranker
- **LLM serving**: policy-controlled chat completion endpoint
- **App layer**: FastAPI backend + React frontend
- **Observability**: OpenTelemetry + dashboards + prompt/version tracing

---

This repository currently contains the product blueprint. Next step is to add a runnable reference implementation with sample telecom datasets and evaluation scripts.
