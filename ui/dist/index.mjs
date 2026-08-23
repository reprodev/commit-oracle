import Pe, { useState as Te, useEffect as dr } from "react";
import { useAppApi as pr } from "@kirocrew/app-sdk";
import { PageHeader as vr, StatCard as U, Card as mr, Badge as gr } from "@kirocrew/app-sdk/ui";
var Z = { exports: {} }, I = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Se;
function hr() {
  if (Se) return I;
  Se = 1;
  var A = Pe, y = Symbol.for("react.element"), P = Symbol.for("react.fragment"), R = Object.prototype.hasOwnProperty, O = A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, v = { key: !0, ref: !0, __self: !0, __source: !0 };
  function T(_, p, j) {
    var i, u = {}, x = null, W = null;
    j !== void 0 && (x = "" + j), p.key !== void 0 && (x = "" + p.key), p.ref !== void 0 && (W = p.ref);
    for (i in p) R.call(p, i) && !v.hasOwnProperty(i) && (u[i] = p[i]);
    if (_ && _.defaultProps) for (i in p = _.defaultProps, p) u[i] === void 0 && (u[i] = p[i]);
    return { $$typeof: y, type: _, key: x, ref: W, props: u, _owner: O.current };
  }
  return I.Fragment = P, I.jsx = T, I.jsxs = T, I;
}
var $ = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var we;
function xr() {
  return we || (we = 1, process.env.NODE_ENV !== "production" && function() {
    var A = Pe, y = Symbol.for("react.element"), P = Symbol.for("react.portal"), R = Symbol.for("react.fragment"), O = Symbol.for("react.strict_mode"), v = Symbol.for("react.profiler"), T = Symbol.for("react.provider"), _ = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), j = Symbol.for("react.suspense"), i = Symbol.for("react.suspense_list"), u = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), W = Symbol.for("react.offscreen"), Q = Symbol.iterator, Oe = "@@iterator";
    function Ce(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = Q && e[Q] || e[Oe];
      return typeof r == "function" ? r : null;
    }
    var C = A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function m(e) {
      {
        for (var r = arguments.length, t = new Array(r > 1 ? r - 1 : 0), n = 1; n < r; n++)
          t[n - 1] = arguments[n];
        Ne("error", e, t);
      }
    }
    function Ne(e, r, t) {
      {
        var n = C.ReactDebugCurrentFrame, l = n.getStackAddendum();
        l !== "" && (r += "%s", t = t.concat([l]));
        var c = t.map(function(o) {
          return String(o);
        });
        c.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, c);
      }
    }
    var ke = !1, Ae = !1, De = !1, Fe = !1, Ie = !1, ee;
    ee = Symbol.for("react.module.reference");
    function $e(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === R || e === v || Ie || e === O || e === j || e === i || Fe || e === W || ke || Ae || De || typeof e == "object" && e !== null && (e.$$typeof === x || e.$$typeof === u || e.$$typeof === T || e.$$typeof === _ || e.$$typeof === p || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === ee || e.getModuleId !== void 0));
    }
    function We(e, r, t) {
      var n = e.displayName;
      if (n)
        return n;
      var l = r.displayName || r.name || "";
      return l !== "" ? t + "(" + l + ")" : t;
    }
    function re(e) {
      return e.displayName || "Context";
    }
    function E(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && m("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case R:
          return "Fragment";
        case P:
          return "Portal";
        case v:
          return "Profiler";
        case O:
          return "StrictMode";
        case j:
          return "Suspense";
        case i:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case _:
            var r = e;
            return re(r) + ".Consumer";
          case T:
            var t = e;
            return re(t._context) + ".Provider";
          case p:
            return We(e, e.render, "ForwardRef");
          case u:
            var n = e.displayName || null;
            return n !== null ? n : E(e.type) || "Memo";
          case x: {
            var l = e, c = l._payload, o = l._init;
            try {
              return E(o(c));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var S = Object.assign, D = 0, te, ae, ne, se, ie, oe, le;
    function ce() {
    }
    ce.__reactDisabledLog = !0;
    function Ye() {
      {
        if (D === 0) {
          te = console.log, ae = console.info, ne = console.warn, se = console.error, ie = console.group, oe = console.groupCollapsed, le = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: ce,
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
        D++;
      }
    }
    function Me() {
      {
        if (D--, D === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: S({}, e, {
              value: te
            }),
            info: S({}, e, {
              value: ae
            }),
            warn: S({}, e, {
              value: ne
            }),
            error: S({}, e, {
              value: se
            }),
            group: S({}, e, {
              value: ie
            }),
            groupCollapsed: S({}, e, {
              value: oe
            }),
            groupEnd: S({}, e, {
              value: le
            })
          });
        }
        D < 0 && m("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var J = C.ReactCurrentDispatcher, B;
    function Y(e, r, t) {
      {
        if (B === void 0)
          try {
            throw Error();
          } catch (l) {
            var n = l.stack.trim().match(/\n( *(at )?)/);
            B = n && n[1] || "";
          }
        return `
` + B + e;
      }
    }
    var K = !1, M;
    {
      var Le = typeof WeakMap == "function" ? WeakMap : Map;
      M = new Le();
    }
    function ue(e, r) {
      if (!e || K)
        return "";
      {
        var t = M.get(e);
        if (t !== void 0)
          return t;
      }
      var n;
      K = !0;
      var l = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var c;
      c = J.current, J.current = null, Ye();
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
            } catch (h) {
              n = h;
            }
            Reflect.construct(e, [], o);
          } else {
            try {
              o.call();
            } catch (h) {
              n = h;
            }
            e.call(o.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (h) {
            n = h;
          }
          e();
        }
      } catch (h) {
        if (h && n && typeof h.stack == "string") {
          for (var s = h.stack.split(`
`), g = n.stack.split(`
`), f = s.length - 1, d = g.length - 1; f >= 1 && d >= 0 && s[f] !== g[d]; )
            d--;
          for (; f >= 1 && d >= 0; f--, d--)
            if (s[f] !== g[d]) {
              if (f !== 1 || d !== 1)
                do
                  if (f--, d--, d < 0 || s[f] !== g[d]) {
                    var b = `
` + s[f].replace(" at new ", " at ");
                    return e.displayName && b.includes("<anonymous>") && (b = b.replace("<anonymous>", e.displayName)), typeof e == "function" && M.set(e, b), b;
                  }
                while (f >= 1 && d >= 0);
              break;
            }
        }
      } finally {
        K = !1, J.current = c, Me(), Error.prepareStackTrace = l;
      }
      var k = e ? e.displayName || e.name : "", w = k ? Y(k) : "";
      return typeof e == "function" && M.set(e, w), w;
    }
    function Ve(e, r, t) {
      return ue(e, !1);
    }
    function Ue(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function L(e, r, t) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return ue(e, Ue(e));
      if (typeof e == "string")
        return Y(e);
      switch (e) {
        case j:
          return Y("Suspense");
        case i:
          return Y("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case p:
            return Ve(e.render);
          case u:
            return L(e.type, r, t);
          case x: {
            var n = e, l = n._payload, c = n._init;
            try {
              return L(c(l), r, t);
            } catch {
            }
          }
        }
      return "";
    }
    var F = Object.prototype.hasOwnProperty, fe = {}, de = C.ReactDebugCurrentFrame;
    function V(e) {
      if (e) {
        var r = e._owner, t = L(e.type, e._source, r ? r.type : null);
        de.setExtraStackFrame(t);
      } else
        de.setExtraStackFrame(null);
    }
    function Je(e, r, t, n, l) {
      {
        var c = Function.call.bind(F);
        for (var o in e)
          if (c(e, o)) {
            var s = void 0;
            try {
              if (typeof e[o] != "function") {
                var g = Error((n || "React class") + ": " + t + " type `" + o + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[o] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw g.name = "Invariant Violation", g;
              }
              s = e[o](r, o, n, t, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (f) {
              s = f;
            }
            s && !(s instanceof Error) && (V(l), m("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", n || "React class", t, o, typeof s), V(null)), s instanceof Error && !(s.message in fe) && (fe[s.message] = !0, V(l), m("Failed %s type: %s", t, s.message), V(null));
          }
      }
    }
    var Be = Array.isArray;
    function q(e) {
      return Be(e);
    }
    function Ke(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, t = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return t;
      }
    }
    function qe(e) {
      try {
        return pe(e), !1;
      } catch {
        return !0;
      }
    }
    function pe(e) {
      return "" + e;
    }
    function ve(e) {
      if (qe(e))
        return m("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ke(e)), pe(e);
    }
    var me = C.ReactCurrentOwner, He = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, ge, he;
    function Ge(e) {
      if (F.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function ze(e) {
      if (F.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function Xe(e, r) {
      typeof e.ref == "string" && me.current;
    }
    function Ze(e, r) {
      {
        var t = function() {
          ge || (ge = !0, m("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        t.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: t,
          configurable: !0
        });
      }
    }
    function Qe(e, r) {
      {
        var t = function() {
          he || (he = !0, m("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        t.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: t,
          configurable: !0
        });
      }
    }
    var er = function(e, r, t, n, l, c, o) {
      var s = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: y,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: t,
        props: o,
        // Record the component responsible for creating this element.
        _owner: c
      };
      return s._store = {}, Object.defineProperty(s._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(s, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: n
      }), Object.defineProperty(s, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: l
      }), Object.freeze && (Object.freeze(s.props), Object.freeze(s)), s;
    };
    function rr(e, r, t, n, l) {
      {
        var c, o = {}, s = null, g = null;
        t !== void 0 && (ve(t), s = "" + t), ze(r) && (ve(r.key), s = "" + r.key), Ge(r) && (g = r.ref, Xe(r, l));
        for (c in r)
          F.call(r, c) && !He.hasOwnProperty(c) && (o[c] = r[c]);
        if (e && e.defaultProps) {
          var f = e.defaultProps;
          for (c in f)
            o[c] === void 0 && (o[c] = f[c]);
        }
        if (s || g) {
          var d = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          s && Ze(o, d), g && Qe(o, d);
        }
        return er(e, s, g, l, n, me.current, o);
      }
    }
    var H = C.ReactCurrentOwner, xe = C.ReactDebugCurrentFrame;
    function N(e) {
      if (e) {
        var r = e._owner, t = L(e.type, e._source, r ? r.type : null);
        xe.setExtraStackFrame(t);
      } else
        xe.setExtraStackFrame(null);
    }
    var G;
    G = !1;
    function z(e) {
      return typeof e == "object" && e !== null && e.$$typeof === y;
    }
    function be() {
      {
        if (H.current) {
          var e = E(H.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function tr(e) {
      return "";
    }
    var ye = {};
    function ar(e) {
      {
        var r = be();
        if (!r) {
          var t = typeof e == "string" ? e : e.displayName || e.name;
          t && (r = `

Check the top-level render call using <` + t + ">.");
        }
        return r;
      }
    }
    function Re(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var t = ar(r);
        if (ye[t])
          return;
        ye[t] = !0;
        var n = "";
        e && e._owner && e._owner !== H.current && (n = " It was passed a child from " + E(e._owner.type) + "."), N(e), m('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', t, n), N(null);
      }
    }
    function _e(e, r) {
      {
        if (typeof e != "object")
          return;
        if (q(e))
          for (var t = 0; t < e.length; t++) {
            var n = e[t];
            z(n) && Re(n, r);
          }
        else if (z(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var l = Ce(e);
          if (typeof l == "function" && l !== e.entries)
            for (var c = l.call(e), o; !(o = c.next()).done; )
              z(o.value) && Re(o.value, r);
        }
      }
    }
    function nr(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var t;
        if (typeof r == "function")
          t = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === p || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === u))
          t = r.propTypes;
        else
          return;
        if (t) {
          var n = E(r);
          Je(t, e.props, "prop", n, e);
        } else if (r.PropTypes !== void 0 && !G) {
          G = !0;
          var l = E(r);
          m("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", l || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && m("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function sr(e) {
      {
        for (var r = Object.keys(e.props), t = 0; t < r.length; t++) {
          var n = r[t];
          if (n !== "children" && n !== "key") {
            N(e), m("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", n), N(null);
            break;
          }
        }
        e.ref !== null && (N(e), m("Invalid attribute `ref` supplied to `React.Fragment`."), N(null));
      }
    }
    var je = {};
    function Ee(e, r, t, n, l, c) {
      {
        var o = $e(e);
        if (!o) {
          var s = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (s += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var g = tr();
          g ? s += g : s += be();
          var f;
          e === null ? f = "null" : q(e) ? f = "array" : e !== void 0 && e.$$typeof === y ? (f = "<" + (E(e.type) || "Unknown") + " />", s = " Did you accidentally export a JSX literal instead of a component?") : f = typeof e, m("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", f, s);
        }
        var d = rr(e, r, t, l, c);
        if (d == null)
          return d;
        if (o) {
          var b = r.children;
          if (b !== void 0)
            if (n)
              if (q(b)) {
                for (var k = 0; k < b.length; k++)
                  _e(b[k], e);
                Object.freeze && Object.freeze(b);
              } else
                m("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              _e(b, e);
        }
        if (F.call(r, "key")) {
          var w = E(e), h = Object.keys(r).filter(function(fr) {
            return fr !== "key";
          }), X = h.length > 0 ? "{key: someKey, " + h.join(": ..., ") + ": ...}" : "{key: someKey}";
          if (!je[w + X]) {
            var ur = h.length > 0 ? "{" + h.join(": ..., ") + ": ...}" : "{}";
            m(`A props object containing a "key" prop is being spread into JSX:
  let props = %s;
  <%s {...props} />
React keys must be passed directly to JSX without using spread:
  let props = %s;
  <%s key={someKey} {...props} />`, X, w, ur, w), je[w + X] = !0;
          }
        }
        return e === R ? sr(d) : nr(d), d;
      }
    }
    function ir(e, r, t) {
      return Ee(e, r, t, !0);
    }
    function or(e, r, t) {
      return Ee(e, r, t, !1);
    }
    var lr = or, cr = ir;
    $.Fragment = R, $.jsx = lr, $.jsxs = cr;
  }()), $;
}
process.env.NODE_ENV === "production" ? Z.exports = hr() : Z.exports = xr();
var a = Z.exports;
function _r() {
  const A = pr(), [y, P] = Te([]), [R, O] = Te(!0);
  dr(() => {
    A.get("/api/apps/commit-oracle/readings").then((i) => P(i)).catch(() => P([])).finally(() => O(!1));
  }, []);
  const v = y[0], T = y.length, _ = y.reduce(
    (i, u) => i + u.cards.filter((x) => x.trend_status === "escalating").length,
    0
  ), p = {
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
  }, j = {
    escalating: "bg-red-900/30 text-red-300 border-red-800",
    new: "bg-indigo-900/30 text-indigo-300 border-indigo-800",
    improving: "bg-green-900/30 text-green-300 border-green-800",
    stable: "bg-gray-800/30 text-gray-300 border-gray-700"
  };
  return /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
    /* @__PURE__ */ a.jsx(
      vr,
      {
        title: "🔮 Repo Tarot Reader",
        subtitle: "The cards reveal what the commit history whispers..."
      }
    ),
    /* @__PURE__ */ a.jsxs("div", { className: "px-6 pb-8", children: [
      /* @__PURE__ */ a.jsxs("div", { className: "grid gap-3.5 grid-cols-4 mb-6", children: [
        /* @__PURE__ */ a.jsx(U, { label: "Total Readings", value: String(T) }),
        /* @__PURE__ */ a.jsx(U, { label: "Issues Surfaced", value: String(_) }),
        /* @__PURE__ */ a.jsx(
          U,
          {
            label: "Latest Reading",
            value: v ? v.date : "None yet",
            accent: !0
          }
        ),
        /* @__PURE__ */ a.jsx(U, { label: "Next Reading", value: "Mon 9:00 AM" })
      ] }),
      R && /* @__PURE__ */ a.jsxs("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-2xl mb-2", children: "🔮" }),
        /* @__PURE__ */ a.jsx("p", { children: "Consulting the cards..." })
      ] }),
      !R && !v && /* @__PURE__ */ a.jsxs("div", { className: "text-center py-12 text-gray-400", children: [
        /* @__PURE__ */ a.jsx("p", { className: "text-4xl mb-4", children: "🃏" }),
        /* @__PURE__ */ a.jsx("p", { className: "text-lg mb-2", children: "No readings yet" }),
        /* @__PURE__ */ a.jsx("p", { className: "text-sm", children: "Ask the tarot reader to perform a reading, or wait for the daily cron at 9 AM." }),
        /* @__PURE__ */ a.jsx("p", { className: "text-sm mt-2 text-gray-500", children: 'Try: "Read my tarot" or "Perform a tarot reading on this repo"' })
      ] }),
      !R && v && /* @__PURE__ */ a.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ a.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ a.jsxs("h2", { className: "text-xl font-semibold text-gray-200", children: [
            "Latest Reading — ",
            v.date
          ] }),
          /* @__PURE__ */ a.jsxs("span", { className: "text-xs text-gray-500 font-mono", children: [
            v.repository,
            " •",
            " ",
            v.commits_analysed,
            " commits"
          ] })
        ] }),
        /* @__PURE__ */ a.jsx("div", { className: "grid gap-4 grid-cols-3", children: v.cards.map((i) => /* @__PURE__ */ a.jsx(mr, { children: /* @__PURE__ */ a.jsxs("div", { className: "p-4", children: [
          /* @__PURE__ */ a.jsx("div", { className: "flex items-center gap-2 mb-2", children: /* @__PURE__ */ a.jsx(gr, { variant: "outline", children: i.position }) }),
          /* @__PURE__ */ a.jsx("p", { className: "text-2xl mb-1", children: p[i.name] || "🔮" }),
          /* @__PURE__ */ a.jsx("h3", { className: "text-lg font-bold text-gray-100", children: i.name }),
          /* @__PURE__ */ a.jsx("p", { className: "text-sm text-gray-400 mb-3 font-mono", children: i.file }),
          /* @__PURE__ */ a.jsxs("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-gray-800", children: [
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-gray-500 uppercase tracking-wide mb-2", children: "📊 Metrics" }),
            /* @__PURE__ */ a.jsx("ul", { className: "space-y-1", children: i.metrics.map((u, x) => /* @__PURE__ */ a.jsxs(
              "li",
              {
                className: `text-xs ${u.highlight ? "text-red-400 font-semibold" : "text-gray-300"}`,
                children: [
                  "• ",
                  u.label
                ]
              },
              x
            )) })
          ] }),
          /* @__PURE__ */ a.jsxs("p", { className: "text-sm text-gray-300 mb-3 italic font-serif", children: [
            "🔮 ",
            i.reading
          ] }),
          /* @__PURE__ */ a.jsxs("div", { className: "bg-gray-900 rounded p-3 mb-3 border border-green-900/50", children: [
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-green-400 uppercase tracking-wide mb-2", children: "⚡ Actions" }),
            /* @__PURE__ */ a.jsx("ol", { className: "space-y-1 list-decimal list-inside", children: i.actions.map((u, x) => /* @__PURE__ */ a.jsx("li", { className: "text-xs text-gray-300", children: u.command ? /* @__PURE__ */ a.jsxs(a.Fragment, { children: [
              u.text,
              " ",
              /* @__PURE__ */ a.jsx("code", { className: "bg-gray-800 px-1 rounded text-blue-300", children: u.command })
            ] }) : u.text }, x)) })
          ] }),
          /* @__PURE__ */ a.jsxs(
            "span",
            {
              className: `text-xs px-2 py-1 rounded border inline-flex items-center gap-1 ${j[i.trend_status] || ""}`,
              children: [
                "📈 ",
                i.trend
              ]
            }
          )
        ] }) }, i.position)) }),
        v.spread_message && /* @__PURE__ */ a.jsxs("div", { className: "mt-4 p-4 bg-gray-800 rounded-lg border border-indigo-800", children: [
          /* @__PURE__ */ a.jsx("p", { className: "text-sm text-indigo-300 tracking-wide mb-1", children: "━━━ THE SPREAD SPEAKS ━━━" }),
          /* @__PURE__ */ a.jsx("p", { className: "text-sm text-gray-200 italic font-serif", children: v.spread_message })
        ] }),
        v.top_priority && /* @__PURE__ */ a.jsxs("div", { className: "mt-3 p-4 bg-red-950/30 rounded-lg border border-red-800 flex items-start gap-3", children: [
          /* @__PURE__ */ a.jsx("span", { className: "text-xl", children: "🎯" }),
          /* @__PURE__ */ a.jsxs("div", { children: [
            /* @__PURE__ */ a.jsx("p", { className: "text-xs text-red-400 uppercase tracking-wide font-semibold mb-1", children: "Top Priority Today" }),
            /* @__PURE__ */ a.jsx("p", { className: "text-sm text-red-200", children: v.top_priority })
          ] })
        ] })
      ] }),
      !R && y.length > 1 && /* @__PURE__ */ a.jsxs("div", { className: "mt-8", children: [
        /* @__PURE__ */ a.jsx("h2", { className: "text-lg font-semibold text-gray-200 mb-3", children: "Past Readings" }),
        /* @__PURE__ */ a.jsx("div", { className: "space-y-2", children: y.slice(1).map((i) => /* @__PURE__ */ a.jsxs(
          "div",
          {
            className: "flex items-center gap-3 p-3 bg-gray-800 rounded border border-gray-700",
            children: [
              /* @__PURE__ */ a.jsx("span", { className: "text-sm text-gray-400", children: i.date }),
              /* @__PURE__ */ a.jsx("div", { className: "flex gap-1", children: i.cards.map((u) => /* @__PURE__ */ a.jsx("span", { title: u.name, children: p[u.name] || "🔮" }, u.position)) }),
              /* @__PURE__ */ a.jsx("span", { className: "text-xs text-gray-500", children: i.cards.map((u) => u.name).join(" • ") }),
              i.top_priority && /* @__PURE__ */ a.jsxs("span", { className: "text-xs text-red-400 ml-auto max-w-[200px] text-right truncate", children: [
                "🎯 ",
                i.top_priority
              ] })
            ]
          },
          i.id
        )) })
      ] })
    ] })
  ] });
}
export {
  _r as default
};
