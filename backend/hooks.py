"""Start and stop the loop that stores each finished cron reading."""

import asyncio

from . import store

POLL_SECONDS = 60
_task = None


async def _poll(ctx):
    while True:
        try:
            await store.capture(ctx)
        except asyncio.CancelledError:
            raise
        except Exception as exc:
            ctx.logger.warning("commit-oracle: capturing readings failed: %s", exc)
        await asyncio.sleep(POLL_SECONDS)


async def on_startup(ctx):
    global _task
    if _task is None or _task.done():
        _task = asyncio.get_running_loop().create_task(_poll(ctx))


async def on_shutdown(ctx):
    global _task
    if _task is not None:
        _task.cancel()
        _task = None
