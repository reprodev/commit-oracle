import { jsxs as r, Fragment as f, jsx as t } from "react/jsx-runtime";
import { useAppApi as I } from "@kirocrew/app-sdk";
import { PageHeader as W, StatCard as b, Btn as H, Card as $, Badge as j } from "@kirocrew/app-sdk/ui";
import { useState as m, useRef as F, useCallback as A, useEffect as J } from "react";
const C = "/api/apps/commit-oracle/readings", D = 1e4, z = 8 * 6e4, B = {
  "The Tower": "⚡",
  "The Fool": "🃏",
  Strength: "💪",
  Death: "💀",
  "The Hermit": "🏔️",
  "The Lovers": "👥",
  "Wheel of Fortune": "🎡",
  "The Magician": "✨",
  "The Star": "⭐",
  Temperance: "⚖️",
  "The High Priestess": "🌙",
  "The Emperor": "👑",
  "The Chariot": "🏎️",
  Justice: "⚔️",
  "The Moon": "🌑",
  "The Sun": "☀️",
  "The World": "🌍",
  Judgement: "📯"
}, G = {
  escalating: "bg-red-900/30 text-red-300 border-red-800",
  new: "bg-indigo-900/30 text-indigo-300 border-indigo-800",
  improving: "bg-green-900/30 text-green-300 border-green-800",
  stable: "bg-gray-800/30 text-gray-300 border-gray-700"
};
function E(a) {
  return B[a.name.replace(/\s*\(.*\)$/, "")] || a.emoji || "🔮";
}
function K(a) {
  if (!a || !a.cron_expr) return "Not scheduled";
  const e = a.cron_expr.trim().split(/\s+/);
  if (e.length !== 5 || !/^\d+$/.test(e[0]) || !/^\d+$/.test(e[1])) return a.cron_expr;
  const i = `${e[1].padStart(2, "0")}:${e[0].padStart(2, "0")}`, c = { "1-5": "Weekdays", "*": "Daily", 1: "Mondays" }, y = a.timezone || "gateway time";
  return `${c[e[4]] ?? e[4]} ${i} (${y})`;
}
function R(a) {
  const e = new Date(a);
  return Number.isNaN(e.getTime()) ? a : e.toLocaleString();
}
function P(a) {
  const e = a;
  if ((e == null ? void 0 : e.name) === "AppApiPermissionError")
    return "The page is not allowed to read its readings yet. Approve the app’s API access on its page in Settings, then reload.";
  if ((e == null ? void 0 : e.status) === 404)
    return "The Commit Oracle backend is not running. Make sure third-party apps are trusted and re-enable the app.";
  if (e != null && e.body)
    try {
      const i = JSON.parse(e.body);
      if (i.error) return i.error;
    } catch {
    }
  return (e == null ? void 0 : e.message) || "Something went wrong talking to the Commit Oracle backend.";
}
function U({ reading: a }) {
  return /* @__PURE__ */ r(f, { children: [
    /* @__PURE__ */ t("div", { className: "grid gap-4 grid-cols-3", children: a.cards.map((e) => /* @__PURE__ */ t($, { children: /* @__PURE__ */ r("div", { className: "p-4", children: [
      /* @__PURE__ */ t("div", { className: "flex items-center gap-2 mb-2", children: /* @__PURE__ */ t(j, { variant: "aim", children: e.position }) }),
      /* @__PURE__ */ t("p", { className: "text-2xl mb-1", children: E(e) }),
      /* @__PURE__ */ t("h3", { className: "text-lg font-bold text-gray-100", children: e.name }),
      /* @__PURE__ */ t("p", { className: "text-sm text-gray-400 mb-3 font-mono break-all", children: e.file }),
      /* @__PURE__ */ r("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-gray-800", children: [
        /* @__PURE__ */ t("p", { className: "text-xs text-gray-500 uppercase tracking-wide mb-2", children: "📊 Metrics" }),
        /* @__PURE__ */ t("ul", { className: "space-y-1", children: e.metrics.map((i, c) => /* @__PURE__ */ r(
          "li",
          {
            className: `text-xs ${i.highlight ? "text-red-400 font-semibold" : "text-gray-300"}`,
            children: [
              "• ",
              i.label
            ]
          },
          c
        )) })
      ] }),
      e.reading && /* @__PURE__ */ r("p", { className: "text-sm text-gray-300 mb-3 italic font-serif", children: [
        "🔮 ",
        e.reading
      ] }),
      e.actions.length > 0 && /* @__PURE__ */ r("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-green-900/50", children: [
        /* @__PURE__ */ t("p", { className: "text-xs text-green-400 uppercase tracking-wide mb-2", children: "⚡ Actions" }),
        /* @__PURE__ */ t("ol", { className: "space-y-1 list-decimal list-inside", children: e.actions.map((i, c) => /* @__PURE__ */ r("li", { className: "text-xs text-gray-300", children: [
          i.text,
          " ",
          i.command && /* @__PURE__ */ t("code", { className: "bg-gray-800 px-1 rounded text-blue-300 break-all", children: i.command })
        ] }, c)) })
      ] }),
      e.trend && /* @__PURE__ */ r(
        "span",
        {
          className: `text-xs px-2 py-1 rounded border inline-flex items-center gap-1 ${G[e.trend_status] || ""}`,
          children: [
            "📈 ",
            e.trend
          ]
        }
      )
    ] }) }, e.position)) }),
    a.spread_message && /* @__PURE__ */ r("div", { className: "mt-4 p-4 bg-gray-800 rounded-lg border border-indigo-800", children: [
      /* @__PURE__ */ t("p", { className: "text-sm text-indigo-300 tracking-wide mb-1", children: "━━━ THE SPREAD SPEAKS ━━━" }),
      /* @__PURE__ */ t("p", { className: "text-sm text-gray-200 italic font-serif", children: a.spread_message })
    ] }),
    a.top_priority && /* @__PURE__ */ r("div", { className: "mt-3 p-4 bg-red-950/30 rounded-lg border border-red-800 flex items-start gap-3", children: [
      /* @__PURE__ */ t("span", { className: "text-xl", children: "🎯" }),
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ t("p", { className: "text-xs text-red-400 uppercase tracking-wide font-semibold mb-1", children: "Top Priority Today" }),
        /* @__PURE__ */ t("p", { className: "text-sm text-red-200", children: a.top_priority })
      ] })
    ] })
  ] });
}
function Y() {
  var _;
  const a = I(), [e, i] = m([]), [c, y] = m([]), [h, M] = m(!0), [x, w] = m(null), [v, N] = m(!1), [T, p] = m(null), k = F(void 0), u = A(async () => {
    var n;
    try {
      const s = await a.get(C), o = Array.isArray(s == null ? void 0 : s.readings) ? s.readings : [];
      return i(o), y(Array.isArray(s == null ? void 0 : s.jobs) ? s.jobs : []), w(null), k.current = (n = o[0]) == null ? void 0 : n.id, o;
    } catch (s) {
      return w(P(s)), null;
    } finally {
      M(!1);
    }
  }, [a]);
  J(() => {
    u();
  }, [u]);
  const L = A(async () => {
    p(null);
    const n = k.current;
    try {
      await a.post(`${C}/draw`);
    } catch (g) {
      p(P(g));
      return;
    }
    N(!0), p("The cards are being drawn. This usually takes one to three minutes.");
    const s = Date.now(), o = async () => {
      const g = await u();
      if (g && g[0] && g[0].id !== n) {
        N(!1), p(null);
        return;
      }
      if (Date.now() - s > z) {
        N(!1), p("No new reading arrived yet. It may still be running; reload in a minute.");
        return;
      }
      window.setTimeout(() => void o(), D);
    };
    window.setTimeout(() => void o(), D);
  }, [a, u]), l = e[0], d = c.find((n) => n.name.endsWith("/daily-reading")), S = !!d && !d.project_path, O = e.reduce(
    (n, s) => n + (s.reading ? s.reading.cards.filter((o) => o.trend_status === "escalating").length : 0),
    0
  );
  return /* @__PURE__ */ r(f, { children: [
    /* @__PURE__ */ t(W, { title: "🔮 Commit Oracle", subtitle: "The cards reveal what the commit history whispers..." }),
    /* @__PURE__ */ r("div", { className: "px-6 pb-8", children: [
      /* @__PURE__ */ r(
        "div",
        {
          className: "mb-6",
          style: { display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "14px" },
          children: [
            /* @__PURE__ */ t(b, { label: "Total Readings", value: String(e.length) }),
            /* @__PURE__ */ t(b, { label: "Issues Surfaced", value: String(O) }),
            /* @__PURE__ */ t(
              b,
              {
                label: "Latest Reading",
                value: l ? ((_ = l.reading) == null ? void 0 : _.date) ?? l.ran_at.slice(0, 10) : "None yet",
                accent: !0
              }
            ),
            /* @__PURE__ */ t(b, { label: "Schedule", value: K(d) })
          ]
        }
      ),
      /* @__PURE__ */ r("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ t(
          H,
          {
            primary: !0,
            type: "button",
            busy: v,
            disabled: S || !!x,
            onClick: () => void L(),
            children: v ? "Drawing…" : "🔮 Draw now"
          }
        ),
        (d == null ? void 0 : d.project_path) && /* @__PURE__ */ r("span", { className: "text-xs text-gray-500 font-mono break-all", children: [
          "Reading ",
          d.project_path
        ] })
      ] }),
      T && /* @__PURE__ */ t("div", { className: "mb-4 p-3 rounded border border-indigo-800 bg-indigo-950/30 text-sm text-indigo-200", children: T }),
      S && d && /* @__PURE__ */ r("div", { className: "mb-4 p-3 rounded border border-yellow-800 bg-yellow-950/30 text-sm text-yellow-200", children: [
        "Point the readings at a repository first:",
        " ",
        /* @__PURE__ */ r("code", { className: "bg-gray-800 px-1 rounded", children: [
          "kirocrew cron update ",
          d.id,
          " --project-path /absolute/path/to/repo"
        ] })
      ] }),
      x && /* @__PURE__ */ t("div", { className: "mb-4 p-3 rounded border border-red-800 bg-red-950/30 text-sm text-red-200", children: x }),
      h && /* @__PURE__ */ r("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ t("p", { className: "text-2xl mb-2", children: "🔮" }),
        /* @__PURE__ */ t("p", { children: "Consulting the cards..." })
      ] }),
      !h && !x && !l && /* @__PURE__ */ r("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ t("p", { className: "text-4xl mb-4", children: "🃏" }),
        /* @__PURE__ */ t("p", { className: "text-lg mb-2", children: "No readings yet" }),
        /* @__PURE__ */ t("p", { className: "text-sm", children: "Draw one now, or wait for the scheduled reading." })
      ] }),
      !h && l && /* @__PURE__ */ r("div", { className: "space-y-4", children: [
        /* @__PURE__ */ r("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ r("h2", { className: "text-xl font-semibold text-gray-200", children: [
            "Latest ",
            l.kind === "weekly" ? "weekly " : "",
            "reading — ",
            R(l.ran_at)
          ] }),
          l.reading && /* @__PURE__ */ r("span", { className: "text-xs text-gray-500 font-mono", children: [
            l.reading.repository,
            " • ",
            l.reading.commits_analysed,
            " commits"
          ] })
        ] }),
        l.reading ? /* @__PURE__ */ t(U, { reading: l.reading }) : /* @__PURE__ */ t($, { children: /* @__PURE__ */ t("pre", { className: "p-4 text-sm text-gray-300 whitespace-pre-wrap font-mono", children: l.text }) })
      ] }),
      !h && e.length > 1 && /* @__PURE__ */ r("div", { className: "mt-8", children: [
        /* @__PURE__ */ t("h2", { className: "text-lg font-semibold text-gray-200 mb-3", children: "Past Readings" }),
        /* @__PURE__ */ t("div", { className: "space-y-2", children: e.slice(1).map((n) => /* @__PURE__ */ r(
          "div",
          {
            className: "flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700",
            children: [
              /* @__PURE__ */ t("span", { className: "text-sm text-gray-400 whitespace-nowrap", children: R(n.ran_at) }),
              n.kind === "weekly" && /* @__PURE__ */ t(j, { variant: "muted", children: "weekly" }),
              n.reading ? /* @__PURE__ */ r(f, { children: [
                /* @__PURE__ */ t("div", { className: "flex gap-1", children: n.reading.cards.map((s) => /* @__PURE__ */ t("span", { title: s.name, children: E(s) }, s.position)) }),
                /* @__PURE__ */ t("span", { className: "text-xs text-gray-500", children: n.reading.cards.map((s) => s.name).join(" • ") }),
                n.reading.top_priority && /* @__PURE__ */ r("span", { className: "text-xs text-red-400 ml-auto max-w-[240px] text-right truncate", children: [
                  "🎯 ",
                  n.reading.top_priority
                ] })
              ] }) : /* @__PURE__ */ t("span", { className: "text-xs text-gray-500 truncate", children: n.text.split(`
`)[0] })
            ]
          },
          n.id
        )) })
      ] })
    ] })
  ] });
}
export {
  Y as default
};
