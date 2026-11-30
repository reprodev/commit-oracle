"""HTTP routes under /api/apps/commit-oracle/ for the dashboard page."""

import asyncio
from dataclasses import dataclass
from typing import Callable

from aiohttp import web

from . import store


@dataclass(frozen=True)
class Route:
    method: str
    path: str
    handler: Callable


async def list_readings(request, ctx):
    data = await store.capture(ctx)
    jobs = await asyncio.to_thread(store.job_summaries, ctx)
    return web.json_response({"readings": data["items"], "jobs": jobs})


async def draw_now(request, ctx):
    if not request.get("app"):
        denied = await ctx.require_owner(request, "draw_now")
        if denied is not None:
            return denied
    jobs = await asyncio.to_thread(store.own_jobs, ctx)
    daily = next((j for j in jobs if str(store._field(j, "name")).endswith("/daily-reading")), None)
    if daily is None:
        return web.json_response({"ok": False, "error": "The daily-reading job is missing."}, status=404)
    if not store._field(daily, "project_path"):
        return web.json_response(
            {"ok": False, "error": "Set the job's project path first: kirocrew cron update <id> --project-path <repo>"},
            status=409,
        )
    try:
        started = await ctx.cron.run_job_async(str(store._field(daily, "id")))
    except Exception as exc:
        return web.json_response({"ok": False, "error": str(exc)[:300]}, status=409)
    if not started:
        return web.json_response({"ok": False, "error": "A reading is already running."}, status=409)
    return web.json_response({"ok": True, "job": store._field(daily, "name")}, status=202)


def register_routes(ctx):
    return [
        Route("GET", "/readings", list_readings),
        Route("POST", "/readings/draw", draw_now),
    ]
