import base64
import hashlib
import json
from collections import defaultdict
from dataclasses import dataclass, field
from datetime import date, datetime
from pathlib import Path
from typing import TypedDict
from xml.etree import ElementTree as ET

ATOM_NAMESPACES = {"": "http://www.w3.org/2005/Atom"}


@dataclass(frozen=True)
class Entry:
    href: str
    author_uri: str = field(compare=False)
    published_at: datetime = field(compare=False)
    title: str = field(compare=False)


@dataclass(frozen=True)
class Streak:
    last_date: date
    count: int


class PostStats(TypedDict):
    href: str
    title: str
    published_at: str
    word_count: int


class MonthStats(TypedDict):
    post_count: int
    word_count: int


class AuthorStats(TypedDict):
    first_post_at: str
    last_post_at: str
    longest_post: PostStats | None
    shortest_post: PostStats | None
    total_post_count: int
    total_word_count: int
    months: defaultdict[str, MonthStats]
    longest_streak: int


def hash_href(href: str) -> str:
    digest = hashlib.sha256(href.encode()).digest()
    return base64.urlsafe_b64encode(digest).decode()[:16]


def load_entries() -> set[Entry]:
    feed = ET.parse("blogroll.atom").getroot()
    entries: set[Entry] = set()
    for entry_element in feed.findall("entry", namespaces=ATOM_NAMESPACES):
        published_text = entry_element.findtext("published", namespaces=ATOM_NAMESPACES)
        author_uri = entry_element.findtext("author/uri", namespaces=ATOM_NAMESPACES)
        link_element = entry_element.find("link", namespaces=ATOM_NAMESPACES)
        if published_text is None or author_uri is None or link_element is None:
            continue
        href = link_element.get("href")
        if href is None:
            continue
        published_at = datetime.fromisoformat(published_text)
        if published_at.year != 2026:
            continue
        title = entry_element.findtext("title", namespaces=ATOM_NAMESPACES) or ""
        entries.add(Entry(href, author_uri, published_at, title))
    return entries


def write_download_list(entries: set[Entry]) -> None:
    Path("pages").mkdir(exist_ok=True)
    with Path("entries.txt").open("w") as download_list:
        for entry in entries:
            page_path = Path(f"pages/{hash_href(entry.href)}.html")
            is_incomplete = page_path.with_suffix(".html.aria2").exists()
            if page_path.exists() and not is_incomplete:
                continue
            download_list.write(f"{entry.href}\n\tout={page_path}\n")


stats: dict[str, AuthorStats] = {}
streaks: dict[str, Streak] = {}

entries = load_entries()
write_download_list(entries)

for entry in sorted(entries, key=lambda entry: (entry.published_at, entry.href)):
    page_path = Path(f"pages/{hash_href(entry.href)}.html")
    is_incomplete = page_path.with_suffix(".html.aria2").exists()
    if not page_path.exists() or is_incomplete:
        continue
    if page_path.stat().st_size < 64:
        continue
    published_at = entry.published_at.isoformat()
    if entry.author_uri not in stats:
        stats[entry.author_uri] = {
            "first_post_at": published_at,
            "last_post_at": published_at,
            "longest_post": None,
            "shortest_post": None,
            "total_post_count": 0,
            "total_word_count": 0,
            "months": defaultdict(lambda: {"post_count": 0, "word_count": 0}),
            "longest_streak": 0,
        }
    author_stats = stats[entry.author_uri]
    author_stats["last_post_at"] = published_at
    month = entry.published_at.strftime("%B").lower()
    month_stats = author_stats["months"][month]
    text_path = page_path.with_suffix(".txt")
    word_count = 0
    if text_path.is_file():
        word_count = len(text_path.read_text().split())
        post = PostStats(
            href=entry.href,
            title=entry.title,
            published_at=published_at,
            word_count=word_count,
        )
        longest = author_stats["longest_post"]
        shortest = author_stats["shortest_post"]
        if longest is None or word_count > longest["word_count"]:
            author_stats["longest_post"] = post
        if shortest is None or word_count < shortest["word_count"]:
            author_stats["shortest_post"] = post
    author_stats["total_post_count"] += 1
    author_stats["total_word_count"] += word_count
    month_stats["post_count"] += 1
    month_stats["word_count"] += word_count

    post_date = entry.published_at.date()
    previous = streaks.get(entry.author_uri)
    streak = 1
    if previous is not None and (post_date - previous.last_date).days in (0, 1):
        streak = previous.count + 1
    streaks[entry.author_uri] = Streak(post_date, streak)
    author_stats["longest_streak"] = max(author_stats["longest_streak"], streak)

with Path("stats.json").open("w") as stats_file:
    json.dump({"authors": stats}, stats_file, indent=2)
