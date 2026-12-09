# Project Memory & Decision Log: AI for Good
**Project Slug:** `ai_for_good`  
**Research Team:** Dr. Jose Marichal (California Lutheran University), Maya Goehner (California Lutheran University), Tyler Haug (University of Colorado-Boulder)  
**Primary Ecosystem Page:** [`ecosystem_ai_for_good.html`](file:///c:/Users/jfmar/josemarichal/github.io/ecosystem_ai_for_good.html)  
**Status:** Active (Working Paper & Two 2025 Conference Presentations Published)

---

## Published Artifacts & Google Drive Sources

| Artifact | Public Published URL | Drive Source ID |
| :--- | :--- | :--- |
| **Working Paper: AI for Good** (*Good for Whom? Identifying Predictors of Participatory AI among UN Sustainable Development AI For Good Projects*) | https://docs.google.com/document/d/e/2PACX-1vSVKAbeaXu0p_K1cwX19OgMrVxNJaQRkdb2aquvU8R5dsfseXe2sFMp5r9UFj2rHgRhgFfbRCxtkNAz/pub | `1hdVnkj6RoBku5FgXIbqig7KHN66J_PeNC61s2O_z2ew` |
| **Presentation 1: WPSA 2025** (*Good for Whom? Identifying Predictors of Participatory AI among UN Sustainable Development AI For Good Projects* — Seattle, WA, April 17–19, 2025) | https://docs.google.com/presentation/d/e/2PACX-1vQGm0qmLUkAEQR87zkrYa8XuPMG-s4AO_24nexMefz-8hxQoPcIVYl2TdsoJRvCUUb7xSkXtfLFMjvZ/pub?start=false&loop=false&delayms=3000 | `18pcIEP5x-fSGczUFVnqzxhdQ-2WCTRVnGJn3l0iZpK4` |
| **Presentation 2: R.I.S.E. AI 2025** (*R.I.S.E. AI - Marichal* / *Unpacking the "Good" in UN AI for Good Projects Using Computational Grounded Theory* — Lucy Family Institute, University of Notre Dame, October 7, 2025) | https://docs.google.com/presentation/d/e/2PACX-1vRoDfZoIuPK-S-YKgooublQOrQxO1R_CHLGuK8ISpwOUsfvyy61sj5Wo4aSh054IxXz9QaY3hyxlAyq/pub?start=false&loop=false&delayms=3000 | `1fWIMroPsJ5bxe8EcYK4CdGlnxgrpGmd86p6QAsNwUG8` |

---

## Verified Empirical & Methodological Summary
- **Corpus:** 417 UN ITU *AI for Good* YouTube presentation transcripts (July 5, 2021 – April 14, 2024), collected via YouTube API + `youtube-transcript-api` (Depoix, 2024).
- **Stage 1 (Topic Modeling):** `BERTopic` using `all-MiniLM-L6-v2` embeddings across three hyperparameter settings (`nr_topics` = 100/70/50; `min_cluster_size` = 5/10/20; `min_samples` = 5/15/25). Identified discursive communities diverging from the 17 UN SDGs (e.g., Fusion Energy, Cybersecurity, AIVI Artistic Intelligence Visionary Initiative, 5G Challenge, Trustworthy AI, Regulation, and a siloed *Equity* cluster combining bias and participatory AI).
- **Stage 2 (Qualitative Close Reading):** Grounded theory close reading (Glaser & Strauss, 1967) across Agricultural Robotics, Wind Energy Robotics, and Public Health Disease Surveillance surfaced three solutionist framings in the working paper (*Info-solutionism*, *Auto-solutionism*, *Skilling*) and three refined categories in the R.I.S.E. AI 2025 presentation (*Auto-solutionism*, *Info-solutionism*, *Discovery*).
- **Stage 3 (Human-in-the-Loop QDA Classification):** R.I.S.E. AI 2025 presentation discusses mitigating zero-shot LLM "epistemic collapse" (Nguyen & Welch, 2025) via 20 hand-coded exemplars per category and an exploratory Hugging Face `DistilBERT-base-uncased` text-classification pipeline.

---

## Decision Log

| Date | Decision / Milestone | Rationale / Notes | Status |
| :--- | :--- | :--- | :--- |
| 2026-12-09 | Created [`ecosystem_ai_for_good.html`](file:///c:/Users/jfmar/josemarichal/github.io/ecosystem_ai_for_good.html), registered project card in [`projects.html`](file:///c:/Users/jfmar/josemarichal/github.io/projects.html), and indexed `ai_for_good` in root [`AGENTS.md`](file:///c:/Users/jfmar/josemarichal/github.io/AGENTS.md) and [`GEMINI.md`](file:///c:/Users/jfmar/josemarichal/github.io/GEMINI.md). | User requested new Technology & Society Working Group ecosystem linking the *AI for Good* working paper and both WPSA 2025 and R.I.S.E. AI 2025 published presentations, compliant with GUIDE-LLM AI Transparency Protocol (Feuerriegel et al., 2026). All details verified strictly from exported Drive Doc & Slide decks. | Active |
| 2026-12-09 | Built M1 + 3A SDG Network & Video Catalog ([`ai_for_good_network_catalog.html`](file:///c:/Users/jfmar/josemarichal/github.io/ai_for_good_network_catalog.html)) via [`align_and_classify_aiforgood.py`](file:///c:/Users/jfmar/josemarichal/github.io/projects/ai_for_good/align_and_classify_aiforgood.py) and exported `N=408` CSV, stratified `N=50` validation CSV, and `aiforgood_network_data.{json,js}`. | User approved M1 (17-SDG tiles + SDG co-occurrence graph + Frames ↔ SDGs bipartite map), 3A (% of substantive coded idea units), and 2A (local Ollama `qwen2.5:7b`, `temp=0.0`, `num_predict=300`, metadata + opening ~350 transcript words). Aligned 25,539/28,204 total idea units (90.55%) and 5,255/5,564 substantive units (94.45%) from `classified_idea_units_local.csv` (`qwen2.5:7b`, `temp=0.01`). Confidence: 387 high, 20 medium, 1 low; 62 SDG bridge edges; 50 frame edges. Top primary counts: `CROSS_CUTTING_AI` (201), `SDG 13` (51/92 tot), `SDG 3` (45/49 tot), `SDG 7` (17/58 tot), `SDG 15` (17/27 tot), `SDG 8` (14/19 tot). | Active |
