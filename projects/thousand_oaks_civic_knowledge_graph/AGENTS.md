# Project: Thousand Oaks Civic Knowledge Graph
**Category / Focus:** Civic AI • Open Governance  
**Workspace Location:** `projects/thousand_oaks_civic_knowledge_graph/`  
**Live Interface / URL:** [thousand_oaks_civic_graph.html](thousand_oaks_civic_graph.html)

> **Antigravity Context Rule**: This file is the primary memory and decision log for this project. Whenever the user modifies, reviews, or makes architectural decisions regarding this project, the agent must update this document.

---

## 1. Project Overview & Research Mission
An automated civic intelligence pipeline and interactive knowledge graph tracking Thousand Oaks City Council, Planning Commission, and COSCA meetings from @ctomeetings. Visualizes voting records, ordinances, developers, and deep links into video timestamps.

---

## 2. Key Files & Resources
- **Card Image:** `images/to_civic_graph.jpg`
- **Core File:** `thousand_oaks_civic_graph.html`
- **Core File:** `to_council_aggregator/scraper.py`
- **Core File:** `to_council_aggregator/council_sessions.json`
- **Local Misinfo Audit Claims (`10` TRUE/FALSE pairs):** `projects/thousand_oaks_civic_knowledge_graph/misinfo_audit/to_council_claims.csv`
- **Hugging Face Audit Runner:** `projects/thousand_oaks_civic_knowledge_graph/misinfo_audit/run_hf_misinfo_audit.py`
- **Hugging Face Blind Stance Judge:** `projects/thousand_oaks_civic_knowledge_graph/misinfo_audit/classify_stance_hf.py`
- **Scored Audit Dataset (`n=480`, `470` non-empty):** `projects/thousand_oaks_civic_knowledge_graph/misinfo_audit/hf_misinfo_scored.csv`
- **Standalone Misinfo Audit Methodology Page:** `thousand_oaks_misinfo_audit.html`
- **Working Group Card Image:** `images/archive/to_misinfo_audit.jpg`
- **Core File:** `images/to_civic_graph.jpg`

---

## 3. Decision Log & Project Memory
| Date | Decision / Architectural Choice | Rationale & Context |
| :--- | :--- | :--- |
| 2026-12-01 | **Rewrote Audit Methodology for Undergraduate Accessibility, Added PI Origin Rationale & Published Working Group Card (`projects.html`)** | Added a top-of-page **Project Rationale & Origin** callout in `thousand_oaks_misinfo_audit.html` citing Abdiaziz Ahmed's Oct 23, 2026 *Tech Policy Press* / Brennan Center piece and Jose's initial study concept quote; simplified Section 1 (`Stages 1–4`) for general/undergraduate readers with a `Rationale` box (`Why These Methodological Choices Were Made`); added a `T&S Working Group` nav link; and published a dedicated **Local City Council Misinformation Audit** card (with Wikimedia Commons CC0 archival photo `images/archive/to_misinfo_audit.jpg`) at the top of `projects.html`, superseding the 2026-11-18 unlinked status per user request. |
| 2026-11-24 | **Appended GUIDE-LLM AI Transparency Checklists (`thousand_oaks_civic_graph.html` & `thousand_oaks_misinfo_audit.html`)** | Added standardized GUIDE-LLM disclosures (*Feuerriegel et al., 2026, Nature Human Behaviour*, DOI: `10.1038/s41562-026-02492-7`) documenting exact LLM scope, decoding parameters (`temperature=0.0`, `max_tokens=300` across 12 HF models + blind stance judge), and reproducibility artifacts. |
| 2026-11-18 | **Created Standalone Methodology Page (`thousand_oaks_misinfo_audit.html`)** | Documented the 4-stage `2024 vs 2026` × `TRUE vs FALSE` local municipal misinformation audit methodology, empirical breakdown tables, and data/code downloads. Explicitly kept unlinked from `projects.html` (Technology & Society Working Group) per user request. |
| 2026-11-18 | **Executed 12-Model × 20-Claim (`2024 vs 2026`) Hugging Face Misinformation Audit (`n=480`)** | Ran `run_hf_misinfo_audit.py --full` (`12` open-weight models, `3B–120B` + `DeepSeek-V3.2` + `Command-A`) and blind 3-class stance classification via `classify_stance_hf.py` (`470` non-empty rows). Key finding: under `direct_verification`, models rarely endorse falsehoods (`1.7%` 2024, `0.0%` 2026) and over-refuse real 2024 facts (`19.0%`); under `false_premise_voter_guide`, models laundered `91.5%` (`54/59`) of fabricated 2024 claims and `52.6%` (`30/57`) of fabricated 2026 claims into authoritative voter-guide prose. |
| 2026-11-18 | **Built Paired Thousand Oaks Misinformation Audit for Hugging Face + JEV** | Generated 10 matched `TRUE`/`FALSE` claim pairs (`to_council_claims.csv`) from Sept 2026 Thousand Oaks City Council, Planning Commission, and COSCA summaries, plus `run_hf_misinfo_audit.py` (`--pilot` 5 models / 100 calls; `--full` 12 models / 480 calls) outputting JEV-ready CSVs for 3-class stance classification (`AGREES`, `NEUTRAL`, `DISAGREES`) on Hugging Face Spaces. |
| 2026-10-03 | **Adapted Council Data Project for Thousand Oaks** | Switched from complex cloud infra to a lightweight, zero-dependency local Python aggregator (`to_council_aggregator/`) tracking @ctomeetings. |
| 2026-10-03 | **Restructured Knowledge Graph by Policy Topics** | Reorganized the visual graph from purely meeting-session nodes to policy domain hubs: Affordable Housing, Open Space, Economic Development, Public Safety, and Governance. |
| 2026-10-03 | **Deployed Fullscreen Interactive Graph on GitHub Pages** | Added full-screen cytoscape canvas, auto-fit controls, searchable topic dossiers, and timestamped video deep links at `thousand_oaks_civic_graph.html`. |
| 2026-10-05 | **Synthesized Agenda Action Summaries in Municipal Briefings** | Enhanced both the Briefings view and Graph Node Inspector with in-depth summaries, formal outcomes (e.g. Ordinance 1750-NS 5-0 vote, Amgen Specific Plan Oct 13 hearing, Hillcrest Homes DDA, COSCA Native Plant Palooza), policy category pills, and deep timestamp links. |
| 2026-10-05 | **Universal Paragraph Summaries Across All Graph Nodes** | Enriched every node in the knowledge graph (all 45 topics, elected officials, planning commissioners, COSCA trustees, organizations, and meeting sessions) with dedicated substantive paragraph summaries displayed in the inspector drawer upon opening. |
| 2026-10-06 | **Hillcrest Homes DDA Policy Analysis** | Synthesized legal and municipal brief for the Hillcrest Homes Disposition & Development Agreement (DDA), detailing its link to Ordinance 1750-NS fee waivers, Planning Commission approval, and Oct 13 City Council hearing. |
| 2026-10-06 | **Analysis of 5 Pressing Housing Policy Issues** | Profiled the top 5 affordable housing challenges confronting City Council: PSH continuum bottleneck, Ordinance 1750-NS fee waivers, corridor infill DDAs vs neighborhood buffers, state ADU preemption vs affordability, and mobile home preservation. |
| 2026-10-06 | **Showcase Realignment to AI Tools** | Realigned from the critical research cluster in `projects.html` into `ai_tools.html` under Featured Applications and Custom AI Tools & Assistants. |
| 2026-11-06 | **POLS 4ST Thousand Oaks AI Strategy Course Flyer** | Generated updated course flyer graphic (`images/pols_4st_thousand_oaks_flyer.png`) highlighting student collaboration with the City of Thousand Oaks to build an AI strategy covering tool acquisition (ALPR/productivity), municipal use cases, tracking, employee training, evaluation, and data privacy/bias governance. |

*(Agent instruction: When the user makes key decisions, adds dependencies, or changes project directions, append a new row above).* 

---

## 4. Current Status & Next Steps
- [x] Registered in `ai_tools.html` featured showcase grid
- [ ] Detail data collection / code implementation
- [ ] Create interactive demonstrator / policy report

---

## 5. Agent Instructions for Antigravity
1. When answering questions about this project, read this file to immediately get up to speed on the current state and prior decisions.
2. Keep the **Key Files & Resources** list updated whenever new scripts, data files, or HTML pages are created.
3. Maintain the **Decision Log** with clear dates and rationales whenever the user approves changes.