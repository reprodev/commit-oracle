import Ye, { useState as Y, useRef as yr, useCallback as De, useEffect as jr } from "react";
import { useAppApi as _r } from "@kirocrew/app-sdk";
import { PageHeader as Er, StatCard as X, Card as Ue, Badge as Ve } from "@kirocrew/app-sdk/ui";
var le = { exports: {} }, J = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fe;
function Rr() {
  if (Fe) return J;
  Fe = 1;
  var c = Ye, n = Symbol.for("react.element"), h = Symbol.for("react.fragment"), _ = Object.prototype.hasOwnProperty, P = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, O = { key: !0, ref: !0, __self: !0, __source: !0 };
  function A(w, g, C) {
    var x, T = {}, R = null, D = null;
    C !== void 0 && (R = "" + C), g.key !== void 0 && (R = "" + g.key), g.ref !== void 0 && (D = g.ref);
    for (x in g) _.call(g, x) && !O.hasOwnProperty(x) && (T[x] = g[x]);
    if (w && w.defaultProps) for (x in g = w.defaultProps, g) T[x] === void 0 && (T[x] = g[x]);
    return { $$typeof: n, type: w, key: R, ref: D, props: T, _owner: P.current };
  }
  return J.Fragment = h, J.jsx = A, J.jsxs = A, J;
}
var B = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $e;
function wr() {
  return $e || ($e = 1, process.env.NODE_ENV !== "production" && function() {
    var c = Ye, n = Symbol.for("react.element"), h = Symbol.for("react.portal"), _ = Symbol.for("react.fragment"), P = Symbol.for("react.strict_mode"), O = Symbol.for("react.profiler"), A = Symbol.for("react.provider"), w = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), C = Symbol.for("react.suspense"), x = Symbol.for("react.suspense_list"), T = Symbol.for("react.memo"), R = Symbol.for("react.lazy"), D = Symbol.for("react.offscreen"), F = Symbol.iterator, Z = "@@iterator";
    function y(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = F && e[F] || e[Z];
      return typeof r == "function" ? r : null;
    }
    var b = c.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function v(e) {
      {
        for (var r = arguments.length, a = new Array(r > 1 ? r - 1 : 0), s = 1; s < r; s++)
          a[s - 1] = arguments[s];
        Q("error", e, a);
      }
    }
    function Q(e, r, a) {
      {
        var s = b.ReactDebugCurrentFrame, l = s.getStackAddendum();
        l !== "" && (r += "%s", a = a.concat([l]));
        var u = a.map(function(o) {
          return String(o);
        });
        u.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, u);
      }
    }
    var K = !1, p = !1, d = !1, N = !1, $ = !1, ce;
    ce = Symbol.for("react.module.reference");
    function Be(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === _ || e === O || $ || e === P || e === C || e === x || N || e === D || K || p || d || typeof e == "object" && e !== null && (e.$$typeof === R || e.$$typeof === T || e.$$typeof === A || e.$$typeof === w || e.$$typeof === g || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === ce || e.getModuleId !== void 0));
    }
    function Ke(e, r, a) {
      var s = e.displayName;
      if (s)
        return s;
      var l = r.displayName || r.name || "";
      return l !== "" ? a + "(" + l + ")" : a;
    }
    function ue(e) {
      return e.displayName || "Context";
    }
    function k(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && v("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case _:
          return "Fragment";
        case h:
          return "Portal";
        case O:
          return "Profiler";
        case P:
          return "StrictMode";
        case C:
          return "Suspense";
        case x:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case w:
            var r = e;
            return ue(r) + ".Consumer";
          case A:
            var a = e;
            return ue(a._context) + ".Provider";
          case g:
            return Ke(e, e.render, "ForwardRef");
          case T:
            var s = e.displayName || null;
            return s !== null ? s : k(e.type) || "Memo";
          case R: {
            var l = e, u = l._payload, o = l._init;
            try {
              return k(o(u));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var I = Object.assign, U = 0, de, fe, pe, me, ge, ve, he;
    function xe() {
    }
    xe.__reactDisabledLog = !0;
    function qe() {
      {
        if (U === 0) {
          de = console.log, fe = console.info, pe = console.warn, me = console.error, ge = console.group, ve = console.groupCollapsed, he = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: xe,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        U++;
      }
    }
    function He() {
      {
        if (U--, U === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: I({}, e, {
              value: de
            }),
            info: I({}, e, {
              value: fe
            }),
            warn: I({}, e, {
              value: pe
            }),
            error: I({}, e, {
              value: me
            }),
            group: I({}, e, {
              value: ge
            }),
            groupCollapsed: I({}, e, {
              value: ve
            }),
            groupEnd: I({}, e, {
              value: he
            })
          });
        }
        U < 0 && v("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var ee = b.ReactCurrentDispatcher, re;
    function q(e, r, a) {
      {
        if (re === void 0)
          try {
            throw Error();
          } catch (l) {
            var s = l.stack.trim().match(/\n( *(at )?)/);
            re = s && s[1] || "";
          }
        return `
` + re + e;
      }
    }
    var te = !1, H;
    {
      var ze = typeof WeakMap == "function" ? WeakMap : Map;
      H = new ze();
    }
    function be(e, r) {
      if (!e || te)
        return "";
      {
        var a = H.get(e);
        if (a !== void 0)
          return a;
      }
      var s;
      te = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var u;
      u = ee.current, ee.current = null, qe();
      try {
        if (r) {
          var o = function() {
            throw Error();
          };
          if (Object.defineProperty(o.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(o, []);
            } catch (E) {
              s = E;
            }
            Reflect.construct(e, [], o);
          } else {
            try {
              o.call();
            } catch (E) {
              s = E;
            }
            e.call(o.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (E) {
            s = E;
          }
          e();
        }
      } catch (E) {
        if (E && s && typeof E.stack == "string") {
          for (var i = E.stack.split(`
`), j = s.stack.split(`
`), f = i.length - 1, m = j.length - 1; f >= 1 && m >= 0 && i[f] !== j[m]; )
            m--;
          for (; f >= 1 && m >= 0; f--, m--)
            if (i[f] !== j[m]) {
              if (f !== 1 || m !== 1)
                do
                  if (f--, m--, m < 0 || i[f] !== j[m]) {
                    var S = `
` + i[f].replace(" at new ", " at ");
                    return e.displayName && S.includes("<anonymous>") && (S = S.replace("<anonymous>", e.displayName)), typeof e == "function" && H.set(e, S), S;
                  }
                while (f >= 1 && m >= 0);
              break;
            }
        }
      } finally {
        te = !1, ee.current = u, He(), Error.prepareStackTrace = l;
      }
      var L = e ? e.displayName || e.name : "", W = L ? q(L) : "";
      return typeof e == "function" && H.set(e, W), W;
    }
    function Ge(e, r, a) {
      return be(e, !1);
    }
    function Xe(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function z(e, r, a) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return be(e, Xe(e));
      if (typeof e == "string")
        return q(e);
      switch (e) {
        case C:
          return q("Suspense");
        case x:
          return q("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case g:
            return Ge(e.render);
          case T:
            return z(e.type, r, a);
          case R: {
            var s = e, l = s._payload, u = s._init;
            try {
              return z(u(l), r, a);
            } catch {
            }
          }
        }
      return "";
    }
    var V = Object.prototype.hasOwnProperty, ye = {}, je = b.ReactDebugCurrentFrame;
    function G(e) {
      if (e) {
        var r = e._owner, a = z(e.type, e._source, r ? r.type : null);
        je.setExtraStackFrame(a);
      } else
        je.setExtraStackFrame(null);
    }
    function Ze(e, r, a, s, l) {
      {
        var u = Function.call.bind(V);
        for (var o in e)
          if (u(e, o)) {
            var i = void 0;
            try {
              if (typeof e[o] != "function") {
                var j = Error((s || "React class") + ": " + a + " type `" + o + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[o] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw j.name = "Invariant Violation", j;
              }
              i = e[o](r, o, s, a, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (f) {
              i = f;
            }
            i && !(i instanceof Error) && (G(l), v("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", s || "React class", a, o, typeof i), G(null)), i instanceof Error && !(i.message in ye) && (ye[i.message] = !0, G(l), v("Failed %s type: %s", a, i.message), G(null));
          }
      }
    }
    var Qe = Array.isArray;
    function ae(e) {
      return Qe(e);
    }
    function er(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, a = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return a;
      }
    }
    function rr(e) {
      try {
        return _e(e), !1;
      } catch {
        return !0;
      }
    }
    function _e(e) {
      return "" + e;
    }
    function Ee(e) {
      if (rr(e))
        return v("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", er(e)), _e(e);
    }
    var Re = b.ReactCurrentOwner, tr = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, we, Te;
    function ar(e) {
      if (V.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function nr(e) {
      if (V.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function sr(e, r) {
      typeof e.ref == "string" && Re.current;
    }
    function ir(e, r) {
      {
        var a = function() {
          we || (we = !0, v("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        a.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: a,
          configurable: !0
        });
      }
    }
    function or(e, r) {
      {
        var a = function() {
          Te || (Te = !0, v("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        a.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: a,
          configurable: !0
        });
      }
    }
    var lr = function(e, r, a, s, l, u, o) {
      var i = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: n,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: a,
        props: o,
        // Record the component responsible for creating this element.
        _owner: u
      };
      return i._store = {}, Object.defineProperty(i._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(i, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: s
      }), Object.defineProperty(i, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: l
      }), Object.freeze && (Object.freeze(i.props), Object.freeze(i)), i;
    };
    function cr(e, r, a, s, l) {
      {
        var u, o = {}, i = null, j = null;
        a !== void 0 && (Ee(a), i = "" + a), nr(r) && (Ee(r.key), i = "" + r.key), ar(r) && (j = r.ref, sr(r, l));
        for (u in r)
          V.call(r, u) && !tr.hasOwnProperty(u) && (o[u] = r[u]);
        if (e && e.defaultProps) {
          var f = e.defaultProps;
          for (u in f)
            o[u] === void 0 && (o[u] = f[u]);
        }
        if (i || j) {
          var m = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          i && ir(o, m), j && or(o, m);
        }
        return lr(e, i, j, l, s, Re.current, o);
      }
    }
    var ne = b.ReactCurrentOwner, Se = b.ReactDebugCurrentFrame;
    function M(e) {
      if (e) {
        var r = e._owner, a = z(e.type, e._source, r ? r.type : null);
        Se.setExtraStackFrame(a);
      } else
        Se.setExtraStackFrame(null);
    }
    var se;
    se = !1;
    function ie(e) {
      return typeof e == "object" && e !== null && e.$$typeof === n;
    }
    function Ne() {
      {
        if (ne.current) {
          var e = k(ne.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function ur(e) {
      return "";
    }
    var Oe = {};
    function dr(e) {
      {
        var r = Ne();
        if (!r) {
          var a = typeof e == "string" ? e : e.displayName || e.name;
          a && (r = `

Check the top-level render call using <` + a + ">.");
        }
        return r;
      }
    }
    function Ce(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var a = dr(r);
        if (Oe[a])
          return;
        Oe[a] = !0;
        var s = "";
        e && e._owner && e._owner !== ne.current && (s = " It was passed a child from " + k(e._owner.type) + "."), M(e), v('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', a, s), M(null);
      }
    }
    function Pe(e, r) {
      {
        if (typeof e != "object")
          return;
        if (ae(e))
          for (var a = 0; a < e.length; a++) {
            var s = e[a];
            ie(s) && Ce(s, r);
          }
        else if (ie(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var l = y(e);
          if (typeof l == "function" && l !== e.entries)
            for (var u = l.call(e), o; !(o = u.next()).done; )
              ie(o.value) && Ce(o.value, r);
        }
      }
    }
    function fr(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var a;
        if (typeof r == "function")
          a = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === g || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === T))
          a = r.propTypes;
        else
          return;
        if (a) {
          var s = k(r);
          Ze(a, e.props, "prop", s, e);
        } else if (r.PropTypes !== void 0 && !se) {
          se = !0;
          var l = k(r);
          v("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", l || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && v("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function pr(e) {
      {
        for (var r = Object.keys(e.props), a = 0; a < r.length; a++) {
          var s = r[a];
          if (s !== "children" && s !== "key") {
            M(e), v("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", s), M(null);
            break;
          }
        }
        e.ref !== null && (M(e), v("Invalid attribute `ref` supplied to `React.Fragment`."), M(null));
      }
    }
    var ke = {};
    function Ae(e, r, a, s, l, u) {
      {
        var o = Be(e);
        if (!o) {
          var i = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (i += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var j = ur();
          j ? i += j : i += Ne();
          var f;
          e === null ? f = "null" : ae(e) ? f = "array" : e !== void 0 && e.$$typeof === n ? (f = "<" + (k(e.type) || "Unknown") + " />", i = " Did you accidentally export a JSX literal instead of a component?") : f = typeof e, v("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", f, i);
        }
        var m = cr(e, r, a, l, u);
        if (m == null)
          return m;
        if (o) {
          var S = r.children;
          if (S !== void 0)
            if (s)
              if (ae(S)) {
                for (var L = 0; L < S.length; L++)
                  Pe(S[L], e);
                Object.freeze && Object.freeze(S);
              } else
                v("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              Pe(S, e);
        }
        if (V.call(r, "key")) {
          var W = k(e), E = Object.keys(r).filter(function(br) {
            return br !== "key";
          }), oe = E.length > 0 ? "{key: someKey, " + E.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!ke[W + oe]) {
            var xr = E.length > 0 ? "{" + E.join(": ..., ") + ": ...}" : "{}";
            v(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, oe, W, xr, W), ke[W + oe] = !0;
          }
        }
        return e === _ ? pr(m) : fr(m), m;
      }
    }
    function mr(e, r, a) {
      return Ae(e, r, a, !0);
    }
    function gr(e, r, a) {
      return Ae(e, r, a, !1);
    }
    var vr = gr, hr = mr;
    B.Fragment = _, B.jsx = vr, B.jsxs = hr;
  }()), B;
}
process.env.NODE_ENV === "production" ? le.exports = Rr() : le.exports = wr();
var t = le.exports;
const Ie = "/api/apps/commit-oracle/readings", We = 1e4, Tr = 6 * 6e4, Sr = {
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
}, Nr = {
  escalating: "bg-red-900/30 text-red-300 border-red-800",
  new: "bg-indigo-900/30 text-indigo-300 border-indigo-800",
  improving: "bg-green-900/30 text-green-300 border-green-800",
  stable: "bg-gray-800/30 text-gray-300 border-gray-700"
};
function Je(c) {
  return Sr[c.name.replace(/\s*\(.*\)$/, "")] || c.emoji || "🔮";
}
function Or(c) {
  if (!c || !c.cron_expr) return "Not scheduled";
  const n = c.cron_expr.trim().split(/\s+/);
  if (n.length !== 5 || !/^\d+$/.test(n[0]) || !/^\d+$/.test(n[1])) return c.cron_expr;
  const h = `${n[1].padStart(2, "0")}:${n[0].padStart(2, "0")}`, _ = { "1-5": "Weekdays", "*": "Daily", 1: "Mondays" }, P = c.timezone || "gateway time";
  return `${_[n[4]] ?? n[4]} ${h} (${P})`;
}
function Me(c) {
  const n = new Date(c);
  return Number.isNaN(n.getTime()) ? c : n.toLocaleString();
}
function Le(c) {
  const n = c;
  if ((n == null ? void 0 : n.name) === "AppApiPermissionError")
    return "The page is not allowed to read its readings yet. Approve the app’s API access on its page in Settings, then reload.";
  if ((n == null ? void 0 : n.status) === 404)
    return "The Commit Oracle backend is not running. Make sure third-party apps are trusted and re-enable the app.";
  if (n != null && n.body)
    try {
      const h = JSON.parse(n.body);
      if (h.error) return h.error;
    } catch {
    }
  return (n == null ? void 0 : n.message) || "Something went wrong talking to the Commit Oracle backend.";
}
function Cr({ reading: c }) {
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx("div", { className: "grid gap-4 grid-cols-3", children: c.cards.map((n) => /* @__PURE__ */ t.jsx(Ue, { children: /* @__PURE__ */ t.jsxs("div", { className: "p-4", children: [
      /* @__PURE__ */ t.jsx("div", { className: "flex items-center gap-2 mb-2", children: /* @__PURE__ */ t.jsx(Ve, { variant: "aim", children: n.position }) }),
      /* @__PURE__ */ t.jsx("p", { className: "text-2xl mb-1", children: Je(n) }),
      /* @__PURE__ */ t.jsx("h3", { className: "text-lg font-bold text-gray-100", children: n.name }),
      /* @__PURE__ */ t.jsx("p", { className: "text-sm text-gray-400 mb-3 font-mono break-all", children: n.file }),
      /* @__PURE__ */ t.jsxs("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-gray-800", children: [
        /* @__PURE__ */ t.jsx("p", { className: "text-xs text-gray-500 uppercase tracking-wide mb-2", children: "📊 Metrics" }),
        /* @__PURE__ */ t.jsx("ul", { className: "space-y-1", children: n.metrics.map((h, _) => /* @__PURE__ */ t.jsxs(
          "li",
          {
            className: `text-xs ${h.highlight ? "text-red-400 font-semibold" : "text-gray-300"}`,
            children: [
              "• ",
              h.label
            ]
          },
          _
        )) })
      ] }),
      n.reading && /* @__PURE__ */ t.jsxs("p", { className: "text-sm text-gray-300 mb-3 italic font-serif", children: [
        "🔮 ",
        n.reading
      ] }),
      n.actions.length > 0 && /* @__PURE__ */ t.jsxs("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-green-900/50", children: [
        /* @__PURE__ */ t.jsx("p", { className: "text-xs text-green-400 uppercase tracking-wide mb-2", children: "⚡ Actions" }),
        /* @__PURE__ */ t.jsx("ol", { className: "space-y-1 list-decimal list-inside", children: n.actions.map((h, _) => /* @__PURE__ */ t.jsxs("li", { className: "text-xs text-gray-300", children: [
          h.text,
          " ",
          h.command && /* @__PURE__ */ t.jsx("code", { className: "bg-gray-800 px-1 rounded text-blue-300 break-all", children: h.command })
        ] }, _)) })
      ] }),
      n.trend && /* @__PURE__ */ t.jsxs(
        "span",
        {
          className: `text-xs px-2 py-1 rounded border inline-flex items-center gap-1 ${Nr[n.trend_status] || ""}`,
          children: [
            "📈 ",
            n.trend
          ]
        }
      )
    ] }) }, n.position)) }),
    c.spread_message && /* @__PURE__ */ t.jsxs("div", { className: "mt-4 p-4 bg-gray-800 rounded-lg border border-indigo-800", children: [
      /* @__PURE__ */ t.jsx("p", { className: "text-sm text-indigo-300 tracking-wide mb-1", children: "━━━ THE SPREAD SPEAKS ━━━" }),
      /* @__PURE__ */ t.jsx("p", { className: "text-sm text-gray-200 italic font-serif", children: c.spread_message })
    ] }),
    c.top_priority && /* @__PURE__ */ t.jsxs("div", { className: "mt-3 p-4 bg-red-950/30 rounded-lg border border-red-800 flex items-start gap-3", children: [
      /* @__PURE__ */ t.jsx("span", { className: "text-xl", children: "🎯" }),
      /* @__PURE__ */ t.jsxs("div", { children: [
        /* @__PURE__ */ t.jsx("p", { className: "text-xs text-red-400 uppercase tracking-wide font-semibold mb-1", children: "Top Priority Today" }),
        /* @__PURE__ */ t.jsx("p", { className: "text-sm text-red-200", children: c.top_priority })
      ] })
    ] })
  ] });
}
function Dr() {
  var K;
  const c = _r(), [n, h] = Y([]), [_, P] = Y([]), [O, A] = Y(!0), [w, g] = Y(null), [C, x] = Y(!1), [T, R] = Y(null), D = yr(void 0), F = De(async () => {
    var p;
    try {
      const d = await c.get(Ie), N = Array.isArray(d == null ? void 0 : d.readings) ? d.readings : [];
      return h(N), P(Array.isArray(d == null ? void 0 : d.jobs) ? d.jobs : []), g(null), D.current = (p = N[0]) == null ? void 0 : p.id, N;
    } catch (d) {
      return g(Le(d)), null;
    } finally {
      A(!1);
    }
  }, [c]);
  jr(() => {
    F();
  }, [F]);
  const Z = De(async () => {
    R(null);
    const p = D.current;
    try {
      await c.post(`${Ie}/draw`);
    } catch ($) {
      R(Le($));
      return;
    }
    x(!0), R("The cards are being drawn. This usually takes one to three minutes.");
    const d = Date.now(), N = async () => {
      const $ = await F();
      if ($ && $[0] && $[0].id !== p) {
        x(!1), R(null);
        return;
      }
      if (Date.now() - d > Tr) {
        x(!1), R("No new reading arrived yet. It may still be running; reload in a minute.");
        return;
      }
      window.setTimeout(() => void N(), We);
    };
    window.setTimeout(() => void N(), We);
  }, [c, F]), y = n[0], b = _.find((p) => p.name.endsWith("/daily-reading")), v = !!b && !b.project_path, Q = n.reduce(
    (p, d) => p + (d.reading ? d.reading.cards.filter((N) => N.trend_status === "escalating").length : 0),
    0
  );
  return /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
    /* @__PURE__ */ t.jsx(Er, { title: "🔮 Commit Oracle", subtitle: "The cards reveal what the commit history whispers..." }),
    /* @__PURE__ */ t.jsxs("div", { className: "px-6 pb-8", children: [
      /* @__PURE__ */ t.jsxs("div", { className: "grid gap-3.5 grid-cols-4 mb-6", children: [
        /* @__PURE__ */ t.jsx(X, { label: "Total Readings", value: String(n.length) }),
        /* @__PURE__ */ t.jsx(X, { label: "Issues Surfaced", value: String(Q) }),
        /* @__PURE__ */ t.jsx(
          X,
          {
            label: "Latest Reading",
            value: y ? ((K = y.reading) == null ? void 0 : K.date) ?? y.ran_at.slice(0, 10) : "None yet",
            accent: !0
          }
        ),
        /* @__PURE__ */ t.jsx(X, { label: "Schedule", value: Or(b) })
      ] }),
      /* @__PURE__ */ t.jsxs("div", { className: "flex items-center gap-3 mb-6", children: [
        /* @__PURE__ */ t.jsx(
          "button",
          {
            type: "button",
            onClick: () => void Z(),
            disabled: C || v || !!w,
            className: "px-4 py-2 rounded bg-indigo-700 text-white text-sm font-semibold hover:bg-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed",
            children: C ? "Drawing…" : "🔮 Draw now"
          }
        ),
        (b == null ? void 0 : b.project_path) && /* @__PURE__ */ t.jsxs("span", { className: "text-xs text-gray-500 font-mono break-all", children: [
          "Reading ",
          b.project_path
        ] })
      ] }),
      T && /* @__PURE__ */ t.jsx("div", { className: "mb-4 p-3 rounded border border-indigo-800 bg-indigo-950/30 text-sm text-indigo-200", children: T }),
      v && b && /* @__PURE__ */ t.jsxs("div", { className: "mb-4 p-3 rounded border border-yellow-800 bg-yellow-950/30 text-sm text-yellow-200", children: [
        "Point the readings at a repository first:",
        " ",
        /* @__PURE__ */ t.jsxs("code", { className: "bg-gray-800 px-1 rounded", children: [
          "kirocrew cron update ",
          b.id,
          " --project-path /absolute/path/to/repo"
        ] })
      ] }),
      w && /* @__PURE__ */ t.jsx("div", { className: "mb-4 p-3 rounded border border-red-800 bg-red-950/30 text-sm text-red-200", children: w }),
      O && /* @__PURE__ */ t.jsxs("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ t.jsx("p", { className: "text-2xl mb-2", children: "🔮" }),
        /* @__PURE__ */ t.jsx("p", { children: "Consulting the cards..." })
      ] }),
      !O && !w && !y && /* @__PURE__ */ t.jsxs("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ t.jsx("p", { className: "text-4xl mb-4", children: "🃏" }),
        /* @__PURE__ */ t.jsx("p", { className: "text-lg mb-2", children: "No readings yet" }),
        /* @__PURE__ */ t.jsx("p", { className: "text-sm", children: "Draw one now, or wait for the scheduled reading." })
      ] }),
      !O && y && /* @__PURE__ */ t.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ t.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ t.jsxs("h2", { className: "text-xl font-semibold text-gray-200", children: [
            "Latest ",
            y.kind === "weekly" ? "weekly " : "",
            "reading — ",
            Me(y.ran_at)
          ] }),
          y.reading && /* @__PURE__ */ t.jsxs("span", { className: "text-xs text-gray-500 font-mono", children: [
            y.reading.repository,
            " • ",
            y.reading.commits_analysed,
            " commits"
          ] })
        ] }),
        y.reading ? /* @__PURE__ */ t.jsx(Cr, { reading: y.reading }) : /* @__PURE__ */ t.jsx(Ue, { children: /* @__PURE__ */ t.jsx("pre", { className: "p-4 text-sm text-gray-300 whitespace-pre-wrap font-mono", children: y.text }) })
      ] }),
      !O && n.length > 1 && /* @__PURE__ */ t.jsxs("div", { className: "mt-8", children: [
        /* @__PURE__ */ t.jsx("h2", { className: "text-lg font-semibold text-gray-200 mb-3", children: "Past Readings" }),
        /* @__PURE__ */ t.jsx("div", { className: "space-y-2", children: n.slice(1).map((p) => /* @__PURE__ */ t.jsxs(
          "div",
          {
            className: "flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700",
            children: [
              /* @__PURE__ */ t.jsx("span", { className: "text-sm text-gray-400 whitespace-nowrap", children: Me(p.ran_at) }),
              p.kind === "weekly" && /* @__PURE__ */ t.jsx(Ve, { variant: "muted", children: "weekly" }),
              p.reading ? /* @__PURE__ */ t.jsxs(t.Fragment, { children: [
                /* @__PURE__ */ t.jsx("div", { className: "flex gap-1", children: p.reading.cards.map((d) => /* @__PURE__ */ t.jsx("span", { title: d.name, children: Je(d) }, d.position)) }),
                /* @__PURE__ */ t.jsx("span", { className: "text-xs text-gray-500", children: p.reading.cards.map((d) => d.name).join(" • ") }),
                p.reading.top_priority && /* @__PURE__ */ t.jsxs("span", { className: "text-xs text-red-400 ml-auto max-w-[240px] text-right truncate", children: [
                  "🎯 ",
                  p.reading.top_priority
                ] })
              ] }) : /* @__PURE__ */ t.jsx("span", { className: "text-xs text-gray-500 truncate", children: p.text.split(`
`)[0] })
            ]
          },
          p.id
        )) })
      ] })
    ] })
  ] });
}
export {
  Dr as default
};
