"""Capture finished cron readings into app storage and shape them for the dashboard.

Each reading the tarot-reader agent produces ends with one HTML comment:

    <!-- oracle-reading {"date": ..., "cards": [...], ...} -->

The comment is hidden when the reading is shown as Markdown. This module pulls the
JSON out of it, checks it against the shape ui/src/App.tsx renders, and keeps the
newest readings in ctx.storage. A reading without a valid block is still kept, as
plain text, so the page can show it.
"""

import asyncio
import datetime
import hashlib
import json
import re

STORE_KEY = "readings"
MAX_READINGS = 60
APP_JOB_PREFIX = "commit-oracle/"
TREND_STATUSES = {"escalating", "new", "improving", "stable"}

_BLOCK = re.compile(r"<!--\s*oracle-reading\s*(\{.*?\})\s*-->", re.DOTALL)
_lock = asyncio.Lock()


def _field(job, name):
    if isinstance(job, dict):
        return job.get(name)
    return getattr(job, name, None)


def _text(value, limit=2000):
    return str(value).strip()[:limit] if value is not None else ""


def _card(raw):
    if not isinstance(raw, dict):
        return None
    metrics = []
    for m in raw.get("metrics") or []:
        if isinstance(m, dict) and m.get("label"):
            metrics.append({"label": _text(m["label"], 300), "highlight": bool(m.get("highlight"))})
        elif isinstance(m, str) and m.strip():
            metrics.append({"label": _text(m, 300), "highlight": False})
    actions = []
    for a in raw.get("actions") or []:
        if isinstance(a, dict) and (a.get("text") or a.get("command")):
            action = {"text": _text(a.get("text"), 300)}
            if a.get("command"):
                action["command"] = _text(a["command"], 300)
            actions.append(action)
        elif isinstance(a, str) and a.strip():
            actions.append({"text": _text(a, 300)})
    status = _text(raw.get("trend_status")).lower()
    return {
        "position": _text(raw.get("position"), 20).upper() or "CARD",
        "name": _text(raw.get("name"), 60) or "Unknown card",
        "emoji": _text(raw.get("emoji"), 8),
        "file": _text(raw.get("file"), 300),
        "metrics": metrics[:8],
        "reading": _text(raw.get("reading"), 1200),
        "actions": actions[:5],
        "trend": _text(raw.get("trend"), 300),
        "trend_status": status if status in TREND_STATUSES else "stable",
    }


def parse_reading(text, record_id, ran_at):
    """Return (reading dict or None, text without the data block)."""
    match = _BLOCK.search(text or "")
    visible = _BLOCK.sub("", text or "").strip()
    if not match:
        return None, visible
    try:
        raw = json.loads(match.group(1))
    except ValueError:
        return None, visible
    if not isinstance(raw, dict):
        return None, visible
    cards = [c for c in (_card(c) for c in raw.get("cards") or []) if c]
    if not cards:
        return None, visible
    try:
        commits = int(raw.get("commits_analysed") or 0)
    except (TypeError, ValueError):
        commits = 0
    reading = {
        "id": record_id,
        "date": _text(raw.get("date"), 40) or ran_at[:10],
        "repository": _text(raw.get("repository"), 300),
        "period": _text(raw.get("period"), 120),
        "commits_analysed": commits,
        "cards": cards[:3],
        "spread_message": _text(raw.get("spread_message"), 1200),
        "top_priority": _text(raw.get("top_priority"), 600),
    }
    return reading, visible


def _load(ctx):
    data = ctx.storage.get(STORE_KEY)
    if isinstance(data, str):
        try:
            data = json.loads(data)
        except ValueError:
            data = None
    if not isinstance(data, dict):
        data = {}
    data.setdefault("items", [])
    data.setdefault("seen", {})
    return data


def own_jobs(ctx):
    return [j for j in ctx.cron.list_jobs() if str(_field(j, "name") or "").startswith(APP_JOB_PREFIX)]


def _digest(text):
    return hashlib.sha256(str(text).encode("utf-8", "replace")).hexdigest()


def _dedupe(items):
    """Drop older records whose job and text repeat a newer one (e.g. a cancelled run)."""
    seen, kept = set(), []
    for item in items:
        key = (item.get("job"), item.get("text"))
        if key in seen:
            continue
        seen.add(key)
        kept.append(item)
    return kept


def _capture_sync(ctx):
    data = _load(ctx)
    before = len(data["items"])
    changed = False
    for job in own_jobs(ctx):
        job_id = str(_field(job, "id") or "")
        run_ts = _field(job, "last_run_ts")
        result = _field(job, "last_result")
        if not job_id or not run_ts or not result:
            continue
        digest = _digest(result)
        previous = data["seen"].get(job_id)
        if isinstance(previous, dict) and (previous.get("ts") == run_ts or previous.get("hash") == digest):
            # Same run, or a new run time with the old text (a cancelled or failed run).
            if previous.get("ts") != run_ts:
                data["seen"][job_id] = {"ts": run_ts, "hash": digest}
                changed = True
            continue
        if previous == run_ts:
            data["seen"][job_id] = {"ts": run_ts, "hash": digest}
            changed = True
            continue
        data["seen"][job_id] = {"ts": run_ts, "hash": digest}
        changed = True
        ran_at = datetime.datetime.fromtimestamp(float(run_ts), datetime.timezone.utc).isoformat()
        record_id = f"{job_id}-{int(float(run_ts))}"
        reading, visible = parse_reading(str(result), record_id, ran_at)
        name = str(_field(job, "name"))
        data["items"].insert(0, {
            "id": record_id,
            "job": name,
            "kind": "weekly" if "weekly" in name else "daily",
            "ran_at": ran_at,
            "status": _text(_field(job, "last_status"), 40),
            "reading": reading,
            "text": visible[:12000],
        })
    data["items"].sort(key=lambda r: r["ran_at"], reverse=True)
    data["items"] = _dedupe(data["items"])[:MAX_READINGS]
    if changed or len(data["items"]) != before:
        ctx.storage.set(STORE_KEY, data)
    return data


async def capture(ctx):
    """Store any new cron results. Safe to call often."""
    async with _lock:
        return await asyncio.to_thread(_capture_sync, ctx)


def job_summaries(ctx):
    out = []
    for job in own_jobs(ctx):
        out.append({
            "id": _field(job, "id"),
            "name": _field(job, "name"),
            "cron_expr": _field(_field(job, "schedule") or {}, "cron_expr") or _field(job, "cron_expr"),
            "timezone": _field(job, "timezone") or "",
            "project_path": _field(job, "project_path") or "",
            "enabled": _field(job, "enabled") is not False,
        })
    return out
