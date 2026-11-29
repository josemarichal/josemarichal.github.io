# Project: Rhetoric of Data Center Resistance
**Category / Focus:** Environmental Justice • AI Infrastructure  
**Workspace Location:** `projects/rhetoric_of_data_center_resistance/`  
**Live Interface / URL:** [`data_center_resistance_dashboard.html`](file:///c:/Users/jfmar/josemarichal/github.io/data_center_resistance_dashboard.html) & [`data_center_narrative_qca.html`](file:///c:/Users/jfmar/josemarichal/github.io/data_center_narrative_qca.html)

> **Antigravity Context Rule**: This file is the primary memory and decision log for this project. Whenever the user modifies, reviews, or makes architectural decisions regarding this project, the agent must update this document.

---

## 1. Project Overview & Research Mission
Critical discourse and policy analysis of grassroots civic resistance against hyperscale AI data centers. Investigating community mobilization over millions of gallons of daily cooling water, electrical grid strain, local tax abatements, and the physical material footprint of planetary AI compute.

---

## 2. Key Files & Resources
- **Card Image:** `images/data_center_resistance.jpg`
- **Core File:** `projects.html`
- **Core File:** `data_center_moratoriums.csv`
- **2026 Election Political Ads Metadata CSV:** `data_center_2026_election_ads.csv` (Meta Ad Library corpus, $N=492$ ads across 86 unique sponsor pages, Feb–Nov 2026; [Google Drive Source](https://drive.google.com/file/d/1dkj9o67OcUC_0OEqQ-oOnE7PeVry64Mw/view?usp=sharing))
- **Speaker Testimony Dataset:** `projects/rhetoric_of_data_center_resistance/data/municipal_moratorium_public_testimonies.csv` (Comprehensive Master Municipal Moratorium Public Speaker Testimony Dataset, $N=1,137$)
- **Speaker Testimony JSONL:** `projects/rhetoric_of_data_center_resistance/data/municipal_moratorium_public_testimonies.jsonl`
- **Speaker Testimony Master Pipeline:** `projects/rhetoric_of_data_center_resistance/build_full_option_b_testimonies.py`
- **Interactive Simulator:** `data_center_narrative_qca.html`
- **Research Summary & Findings:** `projects/rhetoric_of_data_center_resistance/research_summary.md`
- **Core File:** `gubernatorial_2026_data_center_causal_stories.csv` (36-State 2026 Gubernatorial Candidate Statements & Deborah Stone Causal Stories Dataset)
- **Related App:** `conference_paper_explorer.html` (Conference Paper Explorer & Field Interview Hub)
- **Knowledge Graph:** `conference_knowledge_graph.html` (4S 2026 Technopower Knowledge Graph & Top 10 Technology Hubs)
- **Graph Dataset:** `conference_knowledge_graph_data.js`
- **Card Image:** `images/data_center_resistance.jpg`

---

## 3. Decision Log & Project Memory
| Date | Decision / Architectural Choice | Rationale & Context |
| :--- | :--- | :--- |
| 2026-11-29 | **Replaced Synthetic Causal Story / fsQCA Study with 2026 U.S. Election Data Center Political Ads Metadata CSV ($N = 492$)** | Per PI instruction, removed the synthetic causal story / fsQCA simulator artifact from `ecosystem_data_center_resistance.html` and `projects.html`, replacing it with the empirical Meta Ad Library political ads metadata CSV (`data_center_2026_election_ads.csv` & Google Drive link, $N=492$ ads across 86 sponsor pages, Feb 3 – Nov 19, 2026, 19 structured fields). |
| 2026-11-29 | **Added "Environmental Racism and Data Centers" Tab & GW Law Resource** | Added an interactive tab bar and dedicated **Environmental Racism and Data Centers** artifact card to `ecosystem_data_center_resistance.html` featuring the GW Law Multiracial Democracy Project report (*Redlining in the Age of AI*, `https://mdp.law.gwu.edu/redlining-age-ai`). Updated `projects.html` badge to 7 Artifacts. |
| 2026-11-25 | **Executed Full Master Municipal Speaker Testimony Corpus (Option B, $N = 1,137$)** | Built and ran `build_full_option_b_testimonies.py` merging the complete nationwide 428 municipal moratorium hearing dockets (`data_center_moratoriums.csv`) with 709 verified substantive verbatim speaker turns extracted across 53 video hearing transcripts from the Harvard LocalView corpus. Results in $N = 1,137$ discrete public speaker cases saved to `data/municipal_moratorium_public_testimonies.csv` & `.jsonl`. Each case captures a unique speaker turn at the podium during council/commission sessions debating data center moratoriums or regulations. Coded across speaker role, stance (`SUPPORT_MORATORIUM` $n=895$, `REGULATORY_DELIBERATION` $n=229$, `OPPOSE_MORATORIUM` $n=13$), substantive arguments (water/aquifer drawdown, electrical grid bottlenecks, ratepayer spikes, acoustic fan noise, farmland loss, NDA secrecy), and Deborah Stone's causal stories (`MECHANICAL` $n=636$, `INADVERTENT` $n=451$, `INTENTIONAL` $n=44$, `ACCIDENTAL` $n=6$). |
| 2026-11-24 | **Appended GUIDE-LLM AI Transparency Checklists (`data_center_resistance_dashboard.html`, `data_center_narrative_qca.html`, `ecosystem_data_center_resistance.html`)** | Added standardized GUIDE-LLM disclosures (*Feuerriegel et al., 2026*) documenting deterministic weighted regex classification (`classify_stone_causal_stories.py`), GSS 2022 clustering + calibrated Python fsQCA simulation, and agentic authoring via Antigravity. |
| 2026-11-16 | **Adopted Tim Dettmers "Ecosystem" Architecture (Mixed-Skill / Multimodal)** | Restructured project from an isolated research dashboard into an interlocking "Ecosystem of Artifacts" connecting Advanced/Technical research (fsQCA, GSS 2022 clustering, spatial moratorium tracking) with First-Year/Qualitative/Creative contributions (fieldwork diaries, narrative podcasts, critical theory essays, photo-essays, and community zines). |
| 2026-11-10 | **Extracted Verbatim City Council Transcripts & Classified Deborah Stone's Four Causal Stories ($N = 1,629$)** | Built `fetch_council_transcripts.py` and `classify_stone_causal_stories.py` to extract 1,201 deduplicated verbatim public-hearing transcript snippets across 50 municipal meetings (from LocalView V3 + YouTube captions) and combine them with all 428 municipal moratorium hearing records ($N = 1,629$ total). Classified every snippet into Stone's (1989) four causal stories: `MECHANICAL` ($n = 709$, 43.5%), `INADVERTENT` ($n = 242$, 14.9%), `INTENTIONAL` ($n = 120$, 7.4%), `ACCIDENTAL` ($n = 11$, 0.7%), or `DOES_NOT_FIT` ($n = 547$, 33.6% — disaggregated into General Scope/Turnout $n=492$, Parliamentary Procedure $n=46$, and Pro-Development Problem Denial $n=9$). Saved to `data/data_center_stone_causal_stories.csv` and integrated Table 5, download links, and Tab 4 Explorer into `data_center_resistance_dashboard.html`. |
| 2026-11-07 | **Integrated Study Logic, Supporting Academic Tables & Works Cited into Dashboard** | Added the comprehensive theoretical brief to `data_center_resistance_dashboard.html` detailing Deborah Stone's four causal stories, the Narrative Policy Framework (NPF), NORC GSS 2022 simulated polity clustering, 1,600 discrete combinatorial action space, Quine-McCluskey QCA Boolean minimization, and empirical cross-validation against 428 municipal moratoriums, supported by 4 empirical data tables, academic citations, and formal Works Cited. |
| 2026-11-05 | **Removed Interpretive Analysis from Public Dashboard** | Per user instruction, stripped editorial/interpretive analysis sections so the dashboard presents strictly the Research Question, Methods, Data/Code Downloads, and Descriptive/Empirical Findings. |
| 2026-11-03 | **Published Dataset, Methodology & Files Portal (`data_center_resistance_dashboard.html`) & Linked from `projects.html`** | Created `data_center_resistance_dashboard.html` presenting the 4 equifinal QCA findings, 4-stage GSS-to-QCA computational architecture, direct download cards for `data_center_moratoriums.csv`, `simulation_episodes.jsonl`, `qca_results.json`, `archetypes_summary.json`, `research_summary.md`, and all 6 Python scripts, plus a 3-tab interactive explorer across all 428 municipal moratoriums, 500 deliberation episodes, and K=4 GSS archetypes. |
| 2026-10-04 | **Linked Environmental & Grid Datasets** | Connected project to `data_center_moratoriums.csv` tracking local municipal moratoriums and utility disputes across the US. |
| 2026-10-04 | **Discursive Analysis Framing** | Focusing on local rhetoric around water consumption, grid reliability, and tax abatements vs. tech industry modernization narratives. |
| 2026-10-12 | **Integrated 4S 2026 Conference Papers & Interview Kits** | Connected Panel 286 papers (Livio on multispecies assemblages, Khalatbari on thermolabour, Sørensen on university data centres, Mirrlees & Szeman on Green AI) into `conference_paper_explorer.html` with field expert interview protocols. |
| 2026-10-12 | **Macro-Topology Knowledge Graph Built** | Created `conference_knowledge_graph.html` mapping 646 conference panels with vis-network, highlighting Hyperscale Data Centers & Cloud as the #2 largest technology node (58 papers), connecting directly to energy transition and digital sovereignty. |
| 2026-10-12 | **Granular Paper-Level Graph Breakdown & Deck Modal** | Extracted 2,118 conference papers and structured 741 papers across all 10 technology hubs in `conference_knowledge_graph_data.js`. Updated `conference_knowledge_graph.html` to list papers instead of static panel titles, added in-drawer search & panel accordion, and built a fullscreen "Browse Papers by Node" Deck modal with node switcher, panel jump pills, and live search. Excluded panel times and room locations. |
| 2026-10-26 | **36-State 2026 Gubernatorial Data Center Causal Stories Dataset** | Compiled 89 candidate statements across all 36 states holding 2026 gubernatorial elections into `gubernatorial_2026_data_center_causal_stories.csv` from televised debates, campaign platforms, executive orders, and candidate surveys. Coded each statement across Deborah Stone's 2x2 causal story matrix (30 Intentional, 28 Mechanical, 27 Inadvertent, 4 Accidental) with theoretical rationales and verified source links. |
| 2026-10-19 | **Deborah Stone Causal Stories Framework Integration** | Reframed project showcase card as "Rhetoric of Data Centers and Causal Stories", applying Deborah Stone's policy paradox taxonomy to classify city council transcripts on data center resistance into the four causal story narratives (inadvertent, accidental, mechanical, intentional). |
| 2026-10-16 | **Deborah Stone Causal Stories Analytical Framework** | Developed policy narrative taxonomy mapping AI hyperscale buildout data (Forbes 2026 buildout analysis: $10T capex, 11.8% US grid power, 170B gal water, Gilded Age wealth concentration) across Stone's 4 causal story quadrants (Accidental, Inadvertent, Mechanical, Intentional) to analyze discursive contestation and municipal resistance rhetoric. |
| 2026-10-14 | **California Regulatory Framework Synthesis** | Analyzed California's landmark September 2026 data center legislative package (SB 887, SB 1168, AB 1577, AB 2469, AB 2619, SB 886, AB 2383) closing CEQA categorical exemptions, protecting residential electricity ratepayers, mandating water scarcity plans, and interfacing with Title 24 Energy Code & Air District diesel generator permits. |

| 2026-10-20 | **GSS 2022 Ingestion & Empirical Archetype Extraction** | Downloaded official NORC GSS 2022 cross-section (`GSS2022.dta`, $N=4,149$, 1,297 vars). Cleaned and clustered $N=3,784$ respondents across ideology, party ID, education, income, urbanicity, institutional trust (`conbus`, `confed`, `consci`), and environmental spending (`natenvir`). Extracted four distinct archetypes: (0) Educated Progressive Conservationist ($24.8\%$), (1) Traditional Pro-Growth Property Conservative ($12.1\%$), (2) Vulnerable Working-Class Community Defender ($35.2\%$), and (3) Conservative Conservationist & Ratepayer Skeptic ($28.0\%$). Serialized definitions to `data/archetypes_summary.json` and persona records to `data/personas_sample.jsonl`. |
| 2026-10-21 | **Narrative Action Space, Deliberation Environment & QCA Minimization Pipeline** | Built `action_space.py` ($1,600$ combinatorial NPF configurations), `narrative_realizer.py` (Deborah Stone domain templates + LLM hook), and `persona_environment.py` (calibrated on GSS priors). Executed $N=500$ simulation episodes across all 4 archetypes (`simulate_episodes.py`) and ran Boolean truth-table minimization (`qca_analyzer.py`). Discovered key equifinal recipes: (1) Pro-Growth Conservatives are persuaded exclusively through `Liberty Frame AND Lived Testimonial` (85.7% consistency); (2) Progressive Conservationists require `Intentional Story` paired with `Fairness` or `Harm/Legal Precedent` (80-100% consistency); (3) Working-Class Defenders exhibit equifinality across `Inadvertent`, `Intentional`, and `Mechanical` stories when paired with `Fairness Frame AND Lived Testimonial` (100% consistency). Results saved in `data/qca_results.json`. |
| 2026-10-21 | **Interactive Narrative QCA Web Simulator Deployed** | Designed and launched [`data_center_narrative_qca.html`](file:///c:/Users/jfmar/josemarichal/github.io/data_center_narrative_qca.html). Features interactive GSS 2022 Archetype explorer, real-time NPF Causal Story synthesizer, live in-silico deliberation reaction meters ($\Delta Y$), interactive Charles Ragin fsQCA Truth Tables with Boolean formula minimizer, and a searchable database of 430 US municipal moratoriums from `data_center_moratoriums.csv`. Linked in `projects.html`. |
*(Agent instruction: When the user makes key decisions, adds dependencies, or changes project directions, append a new row above).* 

---

## 4. Current Status & Next Steps
- [x] Registered in `projects.html` showcase grid
- [ ] Detail data collection / code implementation
- [ ] Create interactive demonstrator / policy report

---

## 5. Agent Instructions for Antigravity
1. When answering questions about this project, read this file to immediately get up to speed on the current state and prior decisions.
2. Keep the **Key Files & Resources** list updated whenever new scripts, data files, or HTML pages are created.
3. Maintain the **Decision Log** with clear dates and rationales whenever the user approves changes.