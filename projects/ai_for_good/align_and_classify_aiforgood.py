"""Align pre-coded AI for Good idea units to 408 YouTube videos and classify SDGs via local Ollama."""

from __future__ import annotations

import argparse
import csv
import json
import os
import re
import time
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any

import pandas as pd
import requests

csv.field_size_limit(10**7)

REPO_ROOT = Path(__file__).resolve().parents[2]
DATA_OUT_DIR = REPO_ROOT / "projects" / "ai_for_good" / "data"
SCRATCH_DIR = Path(
    r"C:\Users\jfmar\.gemini\antigravity\brain\1e63420a-4d95-492a-b400-1c47192e91f0\scratch"
)

META_CSV = SCRATCH_DIR / "video_metadata_aiforgood.csv"
TRANSCRIPTS_CSV = SCRATCH_DIR / "aiforgood_videos_transcripts.csv"
IDEA_UNITS_CSV = SCRATCH_DIR / "classified_idea_units_local.csv"

CHECKPOINT_JSONL = DATA_OUT_DIR / "aiforgood_sdg_checkpoint.jsonl"
OUT_CATALOG_CSV = DATA_OUT_DIR / "aiforgood_sdg_catalog_n408.csv"
OUT_VALIDATION_CSV = DATA_OUT_DIR / "aiforgood_validation_sample_50.csv"
OUT_NETWORK_JSON = DATA_OUT_DIR / "aiforgood_network_data.json"
OUT_NETWORK_JS = DATA_OUT_DIR / "aiforgood_network_data.js"

OLLAMA_URL = "http://127.0.0.1:11434/api/chat"
OLLAMA_MODEL = "qwen2.5:7b"

SUBSTANTIVE_FRAMES = ["Info-solutionism", "Auto-solutionism", "Idea generation"]

SDG_TAXONOMY: list[dict[str, str]] = [
    {"id": "SDG 1", "num": "1", "name": "No Poverty", "short": "Poverty & Social Protection", "color": "#E5243B"},
    {"id": "SDG 2", "num": "2", "name": "Zero Hunger", "short": "Food Security & Agriculture", "color": "#DDA63A"},
    {"id": "SDG 3", "num": "3", "name": "Good Health & Well-being", "short": "Health, Medicine & Pandemics", "color": "#4C9F38"},
    {"id": "SDG 4", "num": "4", "name": "Quality Education", "short": "Education & Learning", "color": "#C5192D"},
    {"id": "SDG 5", "num": "5", "name": "Gender Equality", "short": "Gender Equity & Women", "color": "#FF3A21"},
    {"id": "SDG 6", "num": "6", "name": "Clean Water & Sanitation", "short": "Water Systems & Sanitation", "color": "#26BDE2"},
    {"id": "SDG 7", "num": "7", "name": "Affordable & Clean Energy", "short": "Renewables, Grid & Fusion", "color": "#FCC30B"},
    {"id": "SDG 8", "num": "8", "name": "Decent Work & Economic Growth", "short": "Labor, Jobs & Inclusive Growth", "color": "#A21942"},
    {"id": "SDG 9", "num": "9", "name": "Industry, Innovation & Infrastructure", "short": "Physical Infrastructure & Industry", "color": "#FD6925"},
    {"id": "SDG 10", "num": "10", "name": "Reduced Inequalities", "short": "Disability, Inclusion & Equity", "color": "#DD1367"},
    {"id": "SDG 11", "num": "11", "name": "Sustainable Cities & Communities", "short": "Urban Systems, Mobility & Housing", "color": "#FD9D24"},
    {"id": "SDG 12", "num": "12", "name": "Responsible Consumption & Production", "short": "Circular Economy & Supply Chains", "color": "#BF8B2E"},
    {"id": "SDG 13", "num": "13", "name": "Climate Action", "short": "Climate Modeling, Hazards & Net-Zero", "color": "#3F7E44"},
    {"id": "SDG 14", "num": "14", "name": "Life Below Water", "short": "Oceans & Marine Ecosystems", "color": "#0A97D9"},
    {"id": "SDG 15", "num": "15", "name": "Life on Land", "short": "Forests, Wildlife & Biodiversity", "color": "#56C02B"},
    {"id": "SDG 16", "num": "16", "name": "Peace, Justice & Strong Institutions", "short": "Law, Human Rights & Public Institutions", "color": "#00689D"},
    {"id": "SDG 17", "num": "17", "name": "Partnerships for the Goals", "short": "Global Development & Multi-Stakeholder Alliances", "color": "#19486A"},
    {"id": "CROSS_CUTTING_AI", "num": "AI", "name": "Cross-Cutting / Meta-AI", "short": "AI Ethics, Trustworthy AI, Foundation Models, 5G & Art", "color": "#1E293B"},
    {"id": "GENERAL_EVENT", "num": "GEN", "name": "General Event / Promo", "short": "Summit Overviews, Highlights & Pitch Roundups", "color": "#64748B"},
]

VALID_PRIMARY = {item["id"] for item in SDG_TAXONOMY}
VALID_SECONDARY = {f"SDG {i}" for i in range(1, 18)}
SDG_LOOKUP = {item["id"]: item for item in SDG_TAXONOMY}

SYSTEM_PROMPT = """You are a rigorous policy researcher coding UN ITU "AI for Good" presentation transcripts into the 17 United Nations Sustainable Development Goals (SDGs) plus two non-SDG cross-cutting categories.

Return strictly valid JSON with these exact keys:
{
  "primary_sdg": "ONE of: SDG 1..SDG 17, CROSS_CUTTING_AI, or GENERAL_EVENT",
  "secondary_sdgs": ["0 to 2 items strictly from SDG 1..SDG 17, distinct from primary_sdg"],
  "confidence": "high | medium | low",
  "summary": "One crisp plain-language sentence describing what the presentation covers and how AI is applied.",
  "evidence_quote": "Short verbatim phrase (8-25 words) copied directly from the provided text justifying primary_sdg."
}

Category definitions & strict boundary rules:
- SDG 1: No Poverty (poverty alleviation, financial inclusion for extreme poor, humanitarian aid)
- SDG 2: Zero Hunger (agriculture, crop yields, soil, food systems, famine/locust prediction)
- SDG 3: Good Health & Well-being (medicine, clinical AI, epidemiology, medical imaging, autism/mental health, elder care)
- SDG 4: Quality Education (schools, tutoring, STEM/AI education, literacy, student learning)
- SDG 5: Gender Equality (women/girls empowerment, gender bias, online sexism, reproductive/maternal equity)
- SDG 6: Clean Water & Sanitation (water quality, hydrology, flood sanitation, watershed management)
- SDG 7: Affordable & Clean Energy (wind/solar renewables, fusion energy, power grids, energy efficiency)
- SDG 8: Decent Work & Economic Growth (labor markets, wages, jobs, worker safety, entrepreneurship/economic development)
- SDG 9: Industry, Innovation & Infrastructure (manufacturing, physical transport/telecom/space infrastructure, industrial R&D capacity). EXCLUSION RULE: Do NOT assign SDG 9 merely because a talk uses AI, machine learning, or software! Use CROSS_CUTTING_AI for general AI/ML capability, LLM, or AI-ethics talks.
- SDG 10: Reduced Inequalities (accessibility/assistive tech for disabilities, racial equity/anti-discrimination, Global South representation, underserved communities)
- SDG 11: Sustainable Cities & Communities (urban planning, housing, disaster resilience, transit, cultural heritage preservation)
- SDG 12: Responsible Consumption & Production (sustainable manufacturing, circular economy, waste reduction, ESG supply chains)
- SDG 13: Climate Action (climate change projections, GHG emissions, weather extremes, net-zero climate policy)
- SDG 14: Life Below Water (oceans, marine conservation, coral reefs, sustainable fisheries)
- SDG 15: Life on Land (biodiversity, wildlife conservation, forests, desertification, terrestrial ecology)
- SDG 16: Peace, Justice & Strong Institutions (rule of law, misinformation/election integrity, cybersecurity/public governance, human rights, humanitarian peacebuilding)
- SDG 17: Partnerships for the Goals (cross-border UN/public-private development alliances, global statistical/capacity partnerships)
- CROSS_CUTTING_AI: Use when the presentation focuses on AI itself—trustworthy/responsible AI, AI safety, AI regulation/policy, foundation models/AGI/math reasoning, general 5G/ML competitions, cybersecurity benchmarks, or AI art (AIVI)—rather than applying AI to one specific sectoral SDG.
- GENERAL_EVENT: Use for summit teasers, conference wrap-ups, multi-topic entrepreneur pitch roundups with no single sectoral focus, interviews about general career/event participation, or vague highlights."""


def normalize_text(text: str) -> str:
    """Lowercase and collapse non-alphanumeric runs to single spaces for shingle matching."""
    cleaned = re.sub(r"[^a-z0-9\s]", " ", str(text).lower())
    return re.sub(r"\s+", " ", cleaned).strip()


def load_metadata_and_transcripts() -> list[dict[str, Any]]:
    """Load the 408 metadata records and join repaired transcripts by Video ID."""
    meta_df = pd.read_csv(META_CSV, index_col=False)
    meta_df["View Count"] = pd.to_numeric(meta_df["View Count"], errors="coerce").fillna(0).astype(int)

    transcripts_by_id: dict[str, str] = {}
    with open(TRANSCRIPTS_CSV, encoding="utf-8", errors="replace") as handle:
        for row in csv.reader(handle):
            if len(row) >= 8 and row[1] == "AI for Good":
                transcripts_by_id[row[0]] = row[7]

    videos: list[dict[str, Any]] = []
    for _, row in meta_df.iterrows():
        vid = str(row["Video ID"]).strip()
        title = str(row["Video Title"]).strip()
        desc = "" if pd.isna(row["Description"]) else str(row["Description"]).strip()
        tags = "" if pd.isna(row["Tags"]) else str(row["Tags"]).strip()
        pub_time = str(row["Publish Time"]).strip()
        transcript = str(transcripts_by_id.get(vid, "") or "").strip()
        combined_meta = f"{title} {desc} {tags}"
        mentions = sorted(
            {
                f"SDG {int(m)}"
                for m in re.findall(r"\b(?:SDG|Goal)\s*#?\s*(1[0-7]|[1-9])\b", combined_meta, flags=re.I)
            }
        )
        videos.append(
            {
                "video_id": vid,
                "url": f"https://www.youtube.com/watch?v={vid}",
                "title": title,
                "publish_time": pub_time,
                "publish_date": pub_time[:10],
                "year": pub_time[:4],
                "view_count": int(row["View Count"]),
                "description": desc,
                "tags": tags,
                "transcript": transcript,
                "has_transcript": len(transcript) > 30,
                "explicit_sdg_mentions": mentions,
            }
        )
    return videos


def align_idea_units(videos: list[dict[str, Any]]) -> tuple[dict[str, dict[str, Any]], dict[str, int]]:
    """Deterministically align pre-coded idea units back to source Video IDs via shingle voting."""
    inv6: dict[str, set[str]] = defaultdict(set)
    inv4: dict[str, set[str]] = defaultdict(set)

    for v in videos:
        if not v["has_transcript"]:
            continue
        words = normalize_text(v["transcript"]).split()
        vid = v["video_id"]
        for i in range(0, max(0, len(words) - 5), 2):
            inv6[" ".join(words[i : i + 6])].add(vid)
        for i in range(0, max(0, len(words) - 3), 3):
            inv4[" ".join(words[i : i + 4])].add(vid)

    per_vid_counts: dict[str, Counter[str]] = {v["video_id"]: Counter() for v in videos}
    per_vid_quotes: dict[str, list[dict[str, Any]]] = {v["video_id"]: [] for v in videos}

    stats = {
        "total_idea_units": 0,
        "aligned_idea_units": 0,
        "unaligned_idea_units": 0,
        "total_substantive_units": 0,
        "aligned_substantive_units": 0,
    }

    iu_df = pd.read_csv(IDEA_UNITS_CSV, low_memory=False)
    for _, row in iu_df.iterrows():
        stats["total_idea_units"] += 1
        cat = str(row["predicted_category"]).strip()
        is_sub = cat in SUBSTANTIVE_FRAMES
        if is_sub:
            stats["total_substantive_units"] += 1

        text = str(row["idea_unit"])
        reasoning = "" if pd.isna(row["reasoning"]) else str(row["reasoning"]).strip()
        words = normalize_text(text).split()

        votes: Counter[str] = Counter()
        for i in range(0, max(0, len(words) - 5), 2):
            hits = inv6.get(" ".join(words[i : i + 6]))
            if hits:
                for vid in hits:
                    votes[vid] += 3
        if not votes:
            for i in range(0, max(0, len(words) - 3), 2):
                hits = inv4.get(" ".join(words[i : i + 4]))
                if hits:
                    for vid in hits:
                        votes[vid] += 1

        winner: str | None = None
        if votes:
            ranked = votes.most_common(2)
            top_vid, top_score = ranked[0]
            second_score = ranked[1][1] if len(ranked) > 1 else 0
            if top_score >= 3 and top_score > second_score:
                winner = top_vid

        if winner is None:
            stats["unaligned_idea_units"] += 1
            continue

        stats["aligned_idea_units"] += 1
        if is_sub:
            stats["aligned_substantive_units"] += 1
        per_vid_counts[winner][cat] += 1

        if is_sub:
            cleaned_quote = re.sub(r"^\s*transcript\s+", "", text, flags=re.I).strip()
            per_vid_quotes[winner].append(
                {
                    "category": cat,
                    "quote": cleaned_quote[:480] + ("..." if len(cleaned_quote) > 480 else ""),
                    "reasoning": reasoning[:320] + ("..." if len(reasoning) > 320 else ""),
                    "score_len": abs(len(cleaned_quote) - 240),
                }
            )

    aggregated: dict[str, dict[str, Any]] = {}
    for v in videos:
        vid = v["video_id"]
        c = per_vid_counts[vid]
        info_n = int(c.get("Info-solutionism", 0))
        auto_n = int(c.get("Auto-solutionism", 0))
        idea_n = int(c.get("Idea generation", 0))
        sub_n = info_n + auto_n + idea_n
        other_n = int(c.get("Other / None", 0))
        tot_n = sum(c.values())

        if sub_n > 0:
            info_pct = round(100.0 * info_n / sub_n, 1)
            auto_pct = round(100.0 * auto_n / sub_n, 1)
            idea_pct = round(100.0 * idea_n / sub_n, 1)
            dominant = max(
                [("Info-solutionism", info_n), ("Auto-solutionism", auto_n), ("Idea generation", idea_n)],
                key=lambda x: x[1],
            )[0]
        else:
            info_pct = auto_pct = idea_pct = 0.0
            dominant = "None / Uncoded"

        density_pct = round(100.0 * sub_n / tot_n, 1) if tot_n > 0 else 0.0

        # Pick up to 6 diverse, readable coded quotes (max 2 per frame category)
        chosen: list[dict[str, str]] = []
        by_cat: dict[str, list[dict[str, Any]]] = defaultdict(list)
        for q in sorted(per_vid_quotes[vid], key=lambda item: item["score_len"]):
            by_cat[q["category"]].append(q)
        for round_idx in range(2):
            for frame in SUBSTANTIVE_FRAMES:
                if len(by_cat[frame]) > round_idx and len(chosen) < 6:
                    item = by_cat[frame][round_idx]
                    chosen.append(
                        {
                            "category": item["category"],
                            "quote": item["quote"],
                            "reasoning": item["reasoning"],
                        }
                    )

        aggregated[vid] = {
            "total_units": tot_n,
            "substantive_units": sub_n,
            "other_units": other_n,
            "info_count": info_n,
            "auto_count": auto_n,
            "idea_gen_count": idea_n,
            "info_pct_sub": info_pct,
            "auto_pct_sub": auto_pct,
            "idea_gen_pct_sub": idea_pct,
            "rhetorical_density_pct": density_pct,
            "dominant_frame": dominant,
            "quotes": chosen,
        }

    return aggregated, stats


def sanitize_sdg_code(raw: Any, allow_special: bool = True) -> str | None:
    """Normalize model-returned SDG string into canonical label or None."""
    if not raw:
        return None
    val = str(raw).strip().upper().replace("_", " ")
    if allow_special:
        if "CROSS" in val or "META" in val:
            return "CROSS_CUTTING_AI"
        if "GENERAL" in val or "EVENT" in val or "PROMO" in val:
            return "GENERAL_EVENT"
    m = re.search(r"\b(?:SDG\s*)?(1[0-7]|[1-9])\b", val)
    if m:
        return f"SDG {int(m.group(1))}"
    return None


def build_video_prompt(video: dict[str, Any]) -> str:
    """Construct compact classification input prompt (metadata + opening ~350 transcript words)."""
    excerpt_words = video["transcript"].split()[:350]
    excerpt = " ".join(excerpt_words) if excerpt_words else "[No transcript available; classify from title, description, and tags.]"
    explicit = ", ".join(video["explicit_sdg_mentions"]) if video["explicit_sdg_mentions"] else "None"
    return (
        f"Title: {video['title']}\n"
        f"Published: {video['publish_date']}\n"
        f"Explicit SDG Mentions in Metadata: {explicit}\n"
        f"Tags: {video['tags'][:500]}\n"
        f"Description: {video['description'][:1100]}\n"
        f"Transcript Opening (~350 words): {excerpt}\n\n"
        "Classify this video into its primary_sdg, up to 2 secondary_sdgs (SDG 1..SDG 17 only), "
        "confidence (high|medium|low), 1-sentence summary, and a verbatim evidence_quote."
    )


def classify_video_ollama(session: requests.Session, video: dict[str, Any]) -> dict[str, Any]:
    """Query local Ollama qwen2.5:7b deterministically and validate output JSON."""
    user_msg = build_video_prompt(video)
    payload = {
        "model": OLLAMA_MODEL,
        "messages": [
            {"role": "system", "content": SYSTEM_PROMPT},
            {"role": "user", "content": user_msg},
        ],
        "format": "json",
        "options": {"temperature": 0.0, "num_predict": 300},
        "keep_alive": "15m",
        "stream": False,
    }

    last_err = ""
    for attempt in range(2):
        try:
            resp = session.post(OLLAMA_URL, json=payload, timeout=90)
            resp.raise_for_status()
            content = resp.json()["message"]["content"]
            parsed = json.loads(content)
            primary = sanitize_sdg_code(parsed.get("primary_sdg"), allow_special=True)
            if primary not in VALID_PRIMARY:
                raise ValueError(f"Invalid primary_sdg: {parsed.get('primary_sdg')}")

            sec_raw = parsed.get("secondary_sdgs") or []
            if isinstance(sec_raw, str):
                sec_raw = [s.strip() for s in sec_raw.split(",") if s.strip()]
            secondary: list[str] = []
            for item in sec_raw:
                code = sanitize_sdg_code(item, allow_special=False)
                if code in VALID_SECONDARY and code != primary and code not in secondary:
                    secondary.append(code)
                if len(secondary) == 2:
                    break

            conf = str(parsed.get("confidence", "medium")).strip().lower()
            if conf not in {"high", "medium", "low"}:
                conf = "medium"

            summary = str(parsed.get("summary", "")).strip() or f"Presentation titled '{video['title']}'."
            quote = str(parsed.get("evidence_quote", "")).strip() or video["title"]
            return {
                "video_id": video["video_id"],
                "primary_sdg": primary,
                "secondary_sdgs": secondary,
                "confidence": conf,
                "summary": summary,
                "evidence_quote": quote,
                "model": OLLAMA_MODEL,
            }
        except Exception as exc:  # noqa: BLE001
            last_err = str(exc)
            time.sleep(0.5)

    return {
        "video_id": video["video_id"],
        "primary_sdg": "GENERAL_EVENT",
        "secondary_sdgs": [],
        "confidence": "low",
        "summary": f"Fallback classification after error on '{video['title']}'.",
        "evidence_quote": video["title"],
        "model": f"{OLLAMA_MODEL} (fallback: {last_err[:80]})",
    }


def load_checkpoint() -> dict[str, dict[str, Any]]:
    """Load any previously completed Ollama classifications for resumability."""
    done: dict[str, dict[str, Any]] = {}
    if not CHECKPOINT_JSONL.exists():
        return done
    with open(CHECKPOINT_JSONL, encoding="utf-8") as handle:
        for line in handle:
            line = line.strip()
            if not line:
                continue
            obj = json.loads(line)
            if obj.get("primary_sdg") in VALID_PRIMARY:
                done[obj["video_id"]] = obj
    return done


def build_and_export(
    videos: list[dict[str, Any]],
    frame_agg: dict[str, dict[str, Any]],
    align_stats: dict[str, int],
    sdg_results: dict[str, dict[str, Any]],
    smoke_limit: int | None = None,
) -> None:
    """Build catalog CSV, 50-video stratified validation CSV, and compact network JSON/JS."""
    DATA_OUT_DIR.mkdir(parents=True, exist_ok=True)
    subset = videos[:smoke_limit] if smoke_limit else videos

    records: list[dict[str, Any]] = []
    for v in subset:
        vid = v["video_id"]
        sdg = sdg_results[vid]
        fa = frame_agg[vid]
        records.append(
            {
                "video_id": vid,
                "url": v["url"],
                "title": v["title"],
                "publish_date": v["publish_date"],
                "year": v["year"],
                "view_count": v["view_count"],
                "has_transcript": v["has_transcript"],
                "explicit_sdg_mentions": v["explicit_sdg_mentions"],
                "primary_sdg": sdg["primary_sdg"],
                "secondary_sdgs": sdg["secondary_sdgs"],
                "confidence": sdg["confidence"],
                "summary": sdg["summary"],
                "evidence_quote": sdg["evidence_quote"],
                **fa,
            }
        )

    if smoke_limit:
        print(f"Smoke test complete ({len(records)} videos). Sample outputs:")
        for r in records:
            print(
                f"  - {r['video_id']} | {r['primary_sdg']} {r['secondary_sdgs']} "
                f"({r['confidence']}) | sub_units={r['substantive_units']} dom={r['dominant_frame']}"
            )
            print(f"    quote: {r['evidence_quote']}")
        return

    # 1. Export full N=408 CSV
    csv_rows = []
    for r in records:
        row = {k: v for k, v in r.items() if k != "quotes"}
        row["explicit_sdg_mentions"] = "; ".join(r["explicit_sdg_mentions"])
        row["secondary_sdgs"] = "; ".join(r["secondary_sdgs"])
        csv_rows.append(row)
    cat_df = pd.DataFrame(csv_rows)
    cat_df.to_csv(OUT_CATALOG_CSV, index=False, encoding="utf-8")

    # 2. Export stratified 50-video human validation CSV
    counts = cat_df["primary_sdg"].value_counts()
    alloc: dict[str, int] = {}
    for sdg_id, n in counts.items():
        alloc[sdg_id] = max(1, round(50 * n / len(cat_df)))
    # Adjust total to exactly 50
    while sum(alloc.values()) > 50:
        largest = max((k for k, v in alloc.items() if v > 1), key=lambda k: alloc[k])
        alloc[largest] -= 1
    while sum(alloc.values()) < 50:
        largest = max(counts.index, key=lambda k: counts[k] - alloc.get(k, 0))
        alloc[largest] += 1

    val_parts = []
    for idx_i, (sdg_id, k_n) in enumerate(alloc.items()):
        grp = cat_df[cat_df["primary_sdg"] == sdg_id]
        val_parts.append(grp.sample(n=min(k_n, len(grp)), random_state=42 + idx_i))
    val_df = pd.concat(val_parts, ignore_index=True)[
        [
            "video_id",
            "url",
            "title",
            "publish_date",
            "explicit_sdg_mentions",
            "primary_sdg",
            "secondary_sdgs",
            "confidence",
            "summary",
            "evidence_quote",
        ]
    ].copy()
    val_df["human_primary_sdg"] = ""
    val_df["human_secondary_sdgs"] = ""
    val_df["agree_primary"] = ""
    val_df["coder_notes"] = ""
    val_df.to_csv(OUT_VALIDATION_CSV, index=False, encoding="utf-8")

    # 3. Compute Network Nodes, SDG Co-Occurrence Edges, and Frame <-> SDG Bipartite Edges
    node_stats: dict[str, dict[str, Any]] = {}
    for item in SDG_TAXONOMY:
        sid = item["id"]
        node_stats[sid] = {
            **item,
            "primary_videos": 0,
            "secondary_videos": 0,
            "total_videos": 0,
            "total_views": 0,
            "total_units": 0,
            "substantive_units": 0,
            "info_count": 0,
            "auto_count": 0,
            "idea_gen_count": 0,
        }

    edge_map: dict[tuple[str, str], list[str]] = defaultdict(list)

    for r in records:
        p = r["primary_sdg"]
        secs = r["secondary_sdgs"]
        all_tags = [p] + [s for s in secs if s != p]

        ps = node_stats[p]
        ps["primary_videos"] += 1
        ps["total_videos"] += 1
        ps["total_views"] += r["view_count"]
        ps["total_units"] += r["total_units"]
        ps["substantive_units"] += r["substantive_units"]
        ps["info_count"] += r["info_count"]
        ps["auto_count"] += r["auto_count"]
        ps["idea_gen_count"] += r["idea_gen_count"]

        for s in secs:
            if s != p:
                ss = node_stats[s]
                ss["secondary_videos"] += 1
                ss["total_videos"] += 1

        if len(all_tags) >= 2:
            for i in range(len(all_tags)):
                for j in range(i + 1, len(all_tags)):
                    a, b = sorted([all_tags[i], all_tags[j]])
                    if r["video_id"] not in edge_map[(a, b)]:
                        edge_map[(a, b)].append(r["video_id"])

    nodes_out = []
    frame_edges = []
    for item in SDG_TAXONOMY:
        ns = node_stats[item["id"]]
        sub = ns["substantive_units"]
        tot = ns["total_units"]
        if sub > 0:
            ns["info_pct_sub"] = round(100.0 * ns["info_count"] / sub, 1)
            ns["auto_pct_sub"] = round(100.0 * ns["auto_count"] / sub, 1)
            ns["idea_gen_pct_sub"] = round(100.0 * ns["idea_gen_count"] / sub, 1)
            ns["dominant_frame"] = max(
                [
                    ("Info-solutionism", ns["info_count"]),
                    ("Auto-solutionism", ns["auto_count"]),
                    ("Idea generation", ns["idea_gen_count"]),
                ],
                key=lambda x: x[1],
            )[0]
        else:
            ns["info_pct_sub"] = ns["auto_pct_sub"] = ns["idea_gen_pct_sub"] = 0.0
            ns["dominant_frame"] = "None / Uncoded"
        ns["rhetorical_density_pct"] = round(100.0 * sub / tot, 1) if tot > 0 else 0.0
        nodes_out.append(ns)

        for frame, col_n, pct_k in [
            ("Info-solutionism", "info_count", "info_pct_sub"),
            ("Auto-solutionism", "auto_count", "auto_pct_sub"),
            ("Idea generation", "idea_gen_count", "idea_gen_pct_sub"),
        ]:
            unit_c = ns[col_n]
            if unit_c > 0:
                vid_with_frame = sum(
                    1
                    for r in records
                    if r["primary_sdg"] == item["id"]
                    and r[col_n] > 0
                )
                frame_edges.append(
                    {
                        "frame": frame,
                        "sdg": item["id"],
                        "unit_count": unit_c,
                        "video_count": vid_with_frame,
                        "share_pct_3a": ns[pct_k],
                    }
                )

    sdg_edges = [
        {"source": a, "target": b, "weight": len(vids), "video_ids": vids}
        for (a, b), vids in sorted(edge_map.items(), key=lambda item: -len(item[1]))
    ]

    conf_counts = dict(Counter(r["confidence"] for r in records))
    network_payload = {
        "meta": {
            "total_videos": len(records),
            "videos_with_transcripts": sum(1 for r in records if r["has_transcript"]),
            "date_min": min(r["publish_date"] for r in records),
            "date_max": max(r["publish_date"] for r in records),
            "sdg_classifier_model": OLLAMA_MODEL,
            "sdg_classifier_temperature": 0.0,
            "idea_unit_classifier_model": "qwen2.5:7b (local Ollama, temp=0.01)",
            "confidence_counts": conf_counts,
            "alignment": {
                **align_stats,
                "overall_pct": round(100.0 * align_stats["aligned_idea_units"] / align_stats["total_idea_units"], 2),
                "substantive_pct": round(
                    100.0 * align_stats["aligned_substantive_units"] / align_stats["total_substantive_units"], 2
                ),
            },
        },
        "nodes": nodes_out,
        "sdg_edges": sdg_edges,
        "frame_edges": frame_edges,
        "videos": records,
    }

    with open(OUT_NETWORK_JSON, "w", encoding="utf-8") as handle:
        json.dump(network_payload, handle, ensure_ascii=False, separators=(",", ":"))
    with open(OUT_NETWORK_JS, "w", encoding="utf-8") as handle:
        handle.write("window.AIFORGOOD_DATA = ")
        json.dump(network_payload, handle, ensure_ascii=False, separators=(",", ":"))
        handle.write(";\n")

    print(
        f"Export complete: N={len(records)} videos | alignment={network_payload['meta']['alignment']} | "
        f"edges={len(sdg_edges)} | frame_edges={len(frame_edges)} | "
        f"JSON={OUT_NETWORK_JSON.stat().st_size / 1024:.1f} KB"
    )


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--limit", type=int, default=None, help="Optional limit for smoke test.")
    args = parser.parse_args()

    videos = load_metadata_and_transcripts()
    print(f"Loaded {len(videos)} unique videos ({sum(v['has_transcript'] for v in videos)} with transcripts).")

    frame_agg, align_stats = align_idea_units(videos)
    print(
        f"Aligned {align_stats['aligned_idea_units']}/{align_stats['total_idea_units']} idea units "
        f"({100.0 * align_stats['aligned_idea_units'] / align_stats['total_idea_units']:.2f}%) | "
        f"substantive {align_stats['aligned_substantive_units']}/{align_stats['total_substantive_units']} "
        f"({100.0 * align_stats['aligned_substantive_units'] / align_stats['total_substantive_units']:.2f}%)."
    )

    sdg_results = load_checkpoint()
    print(f"Loaded {len(sdg_results)} cached classifications from checkpoint.")

    target_videos = videos[: args.limit] if args.limit else videos
    pending = [v for v in target_videos if v["video_id"] not in sdg_results]

    if pending:
        session = requests.Session()
        session.trust_env = False
        DATA_OUT_DIR.mkdir(parents=True, exist_ok=True)
        t0 = time.time()
        with open(CHECKPOINT_JSONL, "a", encoding="utf-8") as ckpt:
            for idx, video in enumerate(pending, start=1):
                res = classify_video_ollama(session, video)
                sdg_results[video["video_id"]] = res
                ckpt.write(json.dumps(res, ensure_ascii=False) + "\n")
                if idx % 10 == 0 or idx == len(pending):
                    ckpt.flush()
                    elapsed = time.time() - t0
                    rate = elapsed / idx
                    eta = rate * (len(pending) - idx)
                    print(f"  Classified {idx}/{len(pending)} ({elapsed:.1f}s elapsed, ~{eta:.0f}s ETA)")

    build_and_export(videos, frame_agg, align_stats, sdg_results, smoke_limit=args.limit)


if __name__ == "__main__":
    main()
