"""
Merge 2024 and 2026 Political AI Cases & Videos Dataset (Option M3, n=74)
--------------------------------------------------------------------------
Combines:
1. All 25 U.S. 2024 cases from wired_2024_us_election_ai_cases.csv
   (8 Video, 6 Audio, 4 Image, 4 Chatbot/Text, 3 Text)
2. All 49 2026 short-form political AI videos from
   influencer_political_ai_videos_crowd_scored.csv

Excludes state statutory disclaimer laws and Reddit discussion threads.
Preserves source-specific columns without imputation alongside harmonized
core metadata.
"""

from __future__ import annotations

import collections
import csv
import pathlib

BASE_DIR = pathlib.Path(__file__).resolve().parent
WIRED_CSV = BASE_DIR / "wired_2024_us_election_ai_cases.csv"
INFLUENCER_CSV = BASE_DIR / "influencer_political_ai_videos_crowd_scored.csv"
OUT_CSV = BASE_DIR / "merged_political_ai_cases_2024_2026.csv"

FIELDNAMES = [
    # Harmonized common columns
    "case_id",
    "election_cycle",
    "source_dataset",
    "media_type",
    "date_or_published",
    "title",
    "creator_or_source",
    "url",
    "summary_or_snippet",
    "ai_disclosure_or_badge",
    # 2024 WIRED / Kapoor & Narayanan columns
    "kn_category",
    "deceptive_intent",
    "example_cheapfake",
    "non_ai_cost",
    # 2026 YouTube Influencer / Crowd-Scored columns
    "video_id",
    "duration",
    "duration_seconds",
    "view_count_text",
    "search_query",
    "comments_sampled",
    "ai_flagged_comments_count",
    "crowd_ai_comment_pct",
    "sample_ai_comments",
    "sample_general_comments",
    "transcript_word_count",
    "transcript",
    "full_description",
]


def main() -> None:
    with WIRED_CSV.open("r", encoding="utf-8", newline="") as f:
        wired_all = list(csv.DictReader(f))

    with INFLUENCER_CSV.open("r", encoding="utf-8", newline="") as f:
        yt_videos = list(csv.DictReader(f))

    merged_rows: list[dict[str, str]] = []

    for idx, r in enumerate(wired_all, 1):
        row = {k: "" for k in FIELDNAMES}
        row.update({
            "case_id": f"2024_AI_{idx:02d}",
            "election_cycle": "2024",
            "source_dataset": WIRED_CSV.name,
            "media_type": r.get("media_type", ""),
            "date_or_published": r.get("date", ""),
            "title": r.get("title", ""),
            "creator_or_source": r.get("source", ""),
            "url": r.get("url", ""),
            "summary_or_snippet": r.get("description", ""),
            "ai_disclosure_or_badge": "",
            "kn_category": r.get("kn_category", ""),
            "deceptive_intent": r.get("deceptive_intent", ""),
            "example_cheapfake": r.get("example_cheapfake", ""),
            "non_ai_cost": r.get("non_ai_cost", ""),
        })
        merged_rows.append(row)

    for idx, r in enumerate(yt_videos, 1):
        row = {k: "" for k in FIELDNAMES}
        row.update({
            "case_id": f"2026_VID_{idx:02d}",
            "election_cycle": "2026",
            "source_dataset": INFLUENCER_CSV.name,
            "media_type": "Video",
            "date_or_published": r.get("published_relative", ""),
            "title": r.get("title", ""),
            "creator_or_source": r.get("creator_channel", ""),
            "url": r.get("youtube_url", ""),
            "summary_or_snippet": r.get("snippet", ""),
            "ai_disclosure_or_badge": r.get("has_youtube_synthetic_badge", ""),
            "video_id": r.get("video_id", ""),
            "duration": r.get("duration", ""),
            "duration_seconds": r.get("duration_seconds", ""),
            "view_count_text": r.get("view_count_text", ""),
            "search_query": r.get("search_query", ""),
            "comments_sampled": r.get("comments_sampled", ""),
            "ai_flagged_comments_count": r.get("ai_flagged_comments_count", ""),
            "crowd_ai_comment_pct": r.get("crowd_ai_comment_pct", ""),
            "sample_ai_comments": r.get("sample_ai_comments", ""),
            "sample_general_comments": r.get("sample_general_comments", ""),
            "transcript_word_count": r.get("transcript_word_count", ""),
            "transcript": r.get("transcript", ""),
            "full_description": r.get("full_description", ""),
        })
        merged_rows.append(row)

    assert len(wired_all) == 25, f"Expected 25 WIRED rows, got {len(wired_all)}"
    assert len(yt_videos) == 49, f"Expected 49 2026 YouTube rows, got {len(yt_videos)}"
    assert len(merged_rows) == 74, f"Expected 74 merged rows, got {len(merged_rows)}"

    urls = [r["url"].strip() for r in merged_rows]
    assert all(urls), "Found empty URL in merged dataset"
    assert len(set(urls)) == 74, f"Expected 74 unique URLs, got {len(set(urls))}"

    with OUT_CSV.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=FIELDNAMES)
        writer.writeheader()
        writer.writerows(merged_rows)

    counts = collections.Counter(r["media_type"] for r in merged_rows)
    print(f"Merged {len(merged_rows)} rows (2024={len(wired_all)}, 2026={len(yt_videos)}) -> {OUT_CSV}")
    print("media_type breakdown:", dict(counts))


if __name__ == "__main__":
    main()
