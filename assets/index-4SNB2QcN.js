const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./EventDetailPage-Y2QxD8tQ.js",
      "./arrow-left-CXUNlvt-.js",
      "./clock-3-DhIIKU9X.js",
      "./TicketPage-BmFyJfF3.js",
      "./index-D834uxWO.js",
      "./TransactionDetailPage-DvCGHYCb.js",
    ]),
) => i.map((i) => d[i]);
var gp = Object.defineProperty;
var vp = (e, t, n) =>
  t in e
    ? gp(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n })
    : (e[t] = n);
var bt = (e, t, n) => vp(e, typeof t != "symbol" ? t + "" : t, n);
function kp(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const a in r)
        if (a !== "default" && !(a in e)) {
          const i = Object.getOwnPropertyDescriptor(r, a);
          i &&
            Object.defineProperty(
              e,
              a,
              i.get ? i : { enumerable: !0, get: () => r[a] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) r(a);
  new MutationObserver((a) => {
    for (const i of a)
      if (i.type === "childList")
        for (const l of i.addedNodes)
          l.tagName === "LINK" && l.rel === "modulepreload" && r(l);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(a) {
    const i = {};
    return (
      a.integrity && (i.integrity = a.integrity),
      a.referrerPolicy && (i.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : a.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function r(a) {
    if (a.ep) return;
    a.ep = !0;
    const i = n(a);
    fetch(a.href, i);
  }
})();
function wp(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var hc = { exports: {} },
  ai = {},
  mc = { exports: {} },
  L = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var zr = Symbol.for("react.element"),
  xp = Symbol.for("react.portal"),
  Sp = Symbol.for("react.fragment"),
  Pp = Symbol.for("react.strict_mode"),
  Cp = Symbol.for("react.profiler"),
  jp = Symbol.for("react.provider"),
  Ep = Symbol.for("react.context"),
  _p = Symbol.for("react.forward_ref"),
  Tp = Symbol.for("react.suspense"),
  Np = Symbol.for("react.memo"),
  Rp = Symbol.for("react.lazy"),
  Is = Symbol.iterator;
function Ip(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Is && e[Is]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var yc = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  gc = Object.assign,
  vc = {};
function zn(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = vc),
    (this.updater = n || yc));
}
zn.prototype.isReactComponent = {};
zn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
zn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function kc() {}
kc.prototype = zn.prototype;
function Po(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = vc),
    (this.updater = n || yc));
}
var Co = (Po.prototype = new kc());
Co.constructor = Po;
gc(Co, zn.prototype);
Co.isPureReactComponent = !0;
var Ms = Array.isArray,
  wc = Object.prototype.hasOwnProperty,
  jo = { current: null },
  xc = { key: !0, ref: !0, __self: !0, __source: !0 };
function Sc(e, t, n) {
  var r,
    a = {},
    i = null,
    l = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (l = t.ref),
    t.key !== void 0 && (i = "" + t.key),
    t))
      wc.call(t, r) && !xc.hasOwnProperty(r) && (a[r] = t[r]);
  var o = arguments.length - 2;
  if (o === 1) a.children = n;
  else if (1 < o) {
    for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
    a.children = s;
  }
  if (e && e.defaultProps)
    for (r in ((o = e.defaultProps), o)) a[r] === void 0 && (a[r] = o[r]);
  return {
    $$typeof: zr,
    type: e,
    key: i,
    ref: l,
    props: a,
    _owner: jo.current,
  };
}
function Mp(e, t) {
  return {
    $$typeof: zr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function Eo(e) {
  return typeof e == "object" && e !== null && e.$$typeof === zr;
}
function zp(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var zs = /\/+/g;
function Mi(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? zp("" + e.key)
    : t.toString(36);
}
function ua(e, t, n, r, a) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var l = !1;
  if (e === null) l = !0;
  else
    switch (i) {
      case "string":
      case "number":
        l = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case zr:
          case xp:
            l = !0;
        }
    }
  if (l)
    return (
      (l = e),
      (a = a(l)),
      (e = r === "" ? "." + Mi(l, 0) : r),
      Ms(a)
        ? ((n = ""),
          e != null && (n = e.replace(zs, "$&/") + "/"),
          ua(a, t, n, "", function (c) {
            return c;
          }))
        : a != null &&
          (Eo(a) &&
            (a = Mp(
              a,
              n +
                (!a.key || (l && l.key === a.key)
                  ? ""
                  : ("" + a.key).replace(zs, "$&/") + "/") +
                e,
            )),
          t.push(a)),
      1
    );
  if (((l = 0), (r = r === "" ? "." : r + ":"), Ms(e)))
    for (var o = 0; o < e.length; o++) {
      i = e[o];
      var s = r + Mi(i, o);
      l += ua(i, t, n, s, a);
    }
  else if (((s = Ip(e)), typeof s == "function"))
    for (e = s.call(e), o = 0; !(i = e.next()).done; )
      ((i = i.value), (s = r + Mi(i, o++)), (l += ua(i, t, n, s, a)));
  else if (i === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return l;
}
function Ur(e, t, n) {
  if (e == null) return e;
  var r = [],
    a = 0;
  return (
    ua(e, r, "", "", function (i) {
      return t.call(n, i, a++);
    }),
    r
  );
}
function Lp(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var fe = { current: null },
  ca = { transition: null },
  Dp = {
    ReactCurrentDispatcher: fe,
    ReactCurrentBatchConfig: ca,
    ReactCurrentOwner: jo,
  };
function Pc() {
  throw Error("act(...) is not supported in production builds of React.");
}
L.Children = {
  map: Ur,
  forEach: function (e, t, n) {
    Ur(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Ur(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Ur(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!Eo(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
L.Component = zn;
L.Fragment = Sp;
L.Profiler = Cp;
L.PureComponent = Po;
L.StrictMode = Pp;
L.Suspense = Tp;
L.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Dp;
L.act = Pc;
L.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = gc({}, e.props),
    a = e.key,
    i = e.ref,
    l = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (l = jo.current)),
      t.key !== void 0 && (a = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var o = e.type.defaultProps;
    for (s in t)
      wc.call(t, s) &&
        !xc.hasOwnProperty(s) &&
        (r[s] = t[s] === void 0 && o !== void 0 ? o[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    o = Array(s);
    for (var c = 0; c < s; c++) o[c] = arguments[c + 2];
    r.children = o;
  }
  return { $$typeof: zr, type: e.type, key: a, ref: i, props: r, _owner: l };
};
L.createContext = function (e) {
  return (
    (e = {
      $$typeof: Ep,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: jp, _context: e }),
    (e.Consumer = e)
  );
};
L.createElement = Sc;
L.createFactory = function (e) {
  var t = Sc.bind(null, e);
  return ((t.type = e), t);
};
L.createRef = function () {
  return { current: null };
};
L.forwardRef = function (e) {
  return { $$typeof: _p, render: e };
};
L.isValidElement = Eo;
L.lazy = function (e) {
  return { $$typeof: Rp, _payload: { _status: -1, _result: e }, _init: Lp };
};
L.memo = function (e, t) {
  return { $$typeof: Np, type: e, compare: t === void 0 ? null : t };
};
L.startTransition = function (e) {
  var t = ca.transition;
  ca.transition = {};
  try {
    e();
  } finally {
    ca.transition = t;
  }
};
L.unstable_act = Pc;
L.useCallback = function (e, t) {
  return fe.current.useCallback(e, t);
};
L.useContext = function (e) {
  return fe.current.useContext(e);
};
L.useDebugValue = function () {};
L.useDeferredValue = function (e) {
  return fe.current.useDeferredValue(e);
};
L.useEffect = function (e, t) {
  return fe.current.useEffect(e, t);
};
L.useId = function () {
  return fe.current.useId();
};
L.useImperativeHandle = function (e, t, n) {
  return fe.current.useImperativeHandle(e, t, n);
};
L.useInsertionEffect = function (e, t) {
  return fe.current.useInsertionEffect(e, t);
};
L.useLayoutEffect = function (e, t) {
  return fe.current.useLayoutEffect(e, t);
};
L.useMemo = function (e, t) {
  return fe.current.useMemo(e, t);
};
L.useReducer = function (e, t, n) {
  return fe.current.useReducer(e, t, n);
};
L.useRef = function (e) {
  return fe.current.useRef(e);
};
L.useState = function (e) {
  return fe.current.useState(e);
};
L.useSyncExternalStore = function (e, t, n) {
  return fe.current.useSyncExternalStore(e, t, n);
};
L.useTransition = function () {
  return fe.current.useTransition();
};
L.version = "18.3.1";
mc.exports = L;
var x = mc.exports;
const Ln = wp(x),
  Ap = kp({ __proto__: null, default: Ln }, [x]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Op = x,
  bp = Symbol.for("react.element"),
  Qp = Symbol.for("react.fragment"),
  Fp = Object.prototype.hasOwnProperty,
  Vp = Op.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  Up = { key: !0, ref: !0, __self: !0, __source: !0 };
function Cc(e, t, n) {
  var r,
    a = {},
    i = null,
    l = null;
  (n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (l = t.ref));
  for (r in t) Fp.call(t, r) && !Up.hasOwnProperty(r) && (a[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) a[r] === void 0 && (a[r] = t[r]);
  return {
    $$typeof: bp,
    type: e,
    key: i,
    ref: l,
    props: a,
    _owner: Vp.current,
  };
}
ai.Fragment = Qp;
ai.jsx = Cc;
ai.jsxs = Cc;
hc.exports = ai;
var u = hc.exports,
  ml = {},
  jc = { exports: {} },
  Ee = {},
  Ec = { exports: {} },
  _c = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(N, I) {
    var M = N.length;
    N.push(I);
    e: for (; 0 < M; ) {
      var W = (M - 1) >>> 1,
        Y = N[W];
      if (0 < a(Y, I)) ((N[W] = I), (N[M] = Y), (M = W));
      else break e;
    }
  }
  function n(N) {
    return N.length === 0 ? null : N[0];
  }
  function r(N) {
    if (N.length === 0) return null;
    var I = N[0],
      M = N.pop();
    if (M !== I) {
      N[0] = M;
      e: for (var W = 0, Y = N.length, Fr = Y >>> 1; W < Fr; ) {
        var At = 2 * (W + 1) - 1,
          Ii = N[At],
          Ot = At + 1,
          Vr = N[Ot];
        if (0 > a(Ii, M))
          Ot < Y && 0 > a(Vr, Ii)
            ? ((N[W] = Vr), (N[Ot] = M), (W = Ot))
            : ((N[W] = Ii), (N[At] = M), (W = At));
        else if (Ot < Y && 0 > a(Vr, M)) ((N[W] = Vr), (N[Ot] = M), (W = Ot));
        else break e;
      }
    }
    return I;
  }
  function a(N, I) {
    var M = N.sortIndex - I.sortIndex;
    return M !== 0 ? M : N.id - I.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var l = Date,
      o = l.now();
    e.unstable_now = function () {
      return l.now() - o;
    };
  }
  var s = [],
    c = [],
    d = 1,
    f = null,
    m = 3,
    g = !1,
    v = !1,
    w = !1,
    S = typeof setTimeout == "function" ? setTimeout : null,
    h = typeof clearTimeout == "function" ? clearTimeout : null,
    p = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function y(N) {
    for (var I = n(c); I !== null; ) {
      if (I.callback === null) r(c);
      else if (I.startTime <= N)
        (r(c), (I.sortIndex = I.expirationTime), t(s, I));
      else break;
      I = n(c);
    }
  }
  function k(N) {
    if (((w = !1), y(N), !v))
      if (n(s) !== null) ((v = !0), Ni(P));
      else {
        var I = n(c);
        I !== null && Ri(k, I.startTime - N);
      }
  }
  function P(N, I) {
    ((v = !1), w && ((w = !1), h(E), (E = -1)), (g = !0));
    var M = m;
    try {
      for (
        y(I), f = n(s);
        f !== null && (!(f.expirationTime > I) || (N && !we()));
      ) {
        var W = f.callback;
        if (typeof W == "function") {
          ((f.callback = null), (m = f.priorityLevel));
          var Y = W(f.expirationTime <= I);
          ((I = e.unstable_now()),
            typeof Y == "function" ? (f.callback = Y) : f === n(s) && r(s),
            y(I));
        } else r(s);
        f = n(s);
      }
      if (f !== null) var Fr = !0;
      else {
        var At = n(c);
        (At !== null && Ri(k, At.startTime - I), (Fr = !1));
      }
      return Fr;
    } finally {
      ((f = null), (m = M), (g = !1));
    }
  }
  var j = !1,
    _ = null,
    E = -1,
    R = 5,
    z = -1;
  function we() {
    return !(e.unstable_now() - z < R);
  }
  function Qn() {
    if (_ !== null) {
      var N = e.unstable_now();
      z = N;
      var I = !0;
      try {
        I = _(!0, N);
      } finally {
        I ? Fn() : ((j = !1), (_ = null));
      }
    } else j = !1;
  }
  var Fn;
  if (typeof p == "function")
    Fn = function () {
      p(Qn);
    };
  else if (typeof MessageChannel < "u") {
    var Rs = new MessageChannel(),
      yp = Rs.port2;
    ((Rs.port1.onmessage = Qn),
      (Fn = function () {
        yp.postMessage(null);
      }));
  } else
    Fn = function () {
      S(Qn, 0);
    };
  function Ni(N) {
    ((_ = N), j || ((j = !0), Fn()));
  }
  function Ri(N, I) {
    E = S(function () {
      N(e.unstable_now());
    }, I);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (N) {
      N.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      v || g || ((v = !0), Ni(P));
    }),
    (e.unstable_forceFrameRate = function (N) {
      0 > N || 125 < N
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (R = 0 < N ? Math.floor(1e3 / N) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return m;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(s);
    }),
    (e.unstable_next = function (N) {
      switch (m) {
        case 1:
        case 2:
        case 3:
          var I = 3;
          break;
        default:
          I = m;
      }
      var M = m;
      m = I;
      try {
        return N();
      } finally {
        m = M;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (N, I) {
      switch (N) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          N = 3;
      }
      var M = m;
      m = N;
      try {
        return I();
      } finally {
        m = M;
      }
    }),
    (e.unstable_scheduleCallback = function (N, I, M) {
      var W = e.unstable_now();
      switch (
        (typeof M == "object" && M !== null
          ? ((M = M.delay), (M = typeof M == "number" && 0 < M ? W + M : W))
          : (M = W),
        N)
      ) {
        case 1:
          var Y = -1;
          break;
        case 2:
          Y = 250;
          break;
        case 5:
          Y = 1073741823;
          break;
        case 4:
          Y = 1e4;
          break;
        default:
          Y = 5e3;
      }
      return (
        (Y = M + Y),
        (N = {
          id: d++,
          callback: I,
          priorityLevel: N,
          startTime: M,
          expirationTime: Y,
          sortIndex: -1,
        }),
        M > W
          ? ((N.sortIndex = M),
            t(c, N),
            n(s) === null &&
              N === n(c) &&
              (w ? (h(E), (E = -1)) : (w = !0), Ri(k, M - W)))
          : ((N.sortIndex = Y), t(s, N), v || g || ((v = !0), Ni(P))),
        N
      );
    }),
    (e.unstable_shouldYield = we),
    (e.unstable_wrapCallback = function (N) {
      var I = m;
      return function () {
        var M = m;
        m = I;
        try {
          return N.apply(this, arguments);
        } finally {
          m = M;
        }
      };
    }));
})(_c);
Ec.exports = _c;
var Bp = Ec.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Hp = x,
  je = Bp;
function C(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Tc = new Set(),
  dr = {};
function Yt(e, t) {
  (jn(e, t), jn(e + "Capture", t));
}
function jn(e, t) {
  for (dr[e] = t, e = 0; e < t.length; e++) Tc.add(t[e]);
}
var it = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  yl = Object.prototype.hasOwnProperty,
  $p =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Ls = {},
  Ds = {};
function Wp(e) {
  return yl.call(Ds, e)
    ? !0
    : yl.call(Ls, e)
      ? !1
      : $p.test(e)
        ? (Ds[e] = !0)
        : ((Ls[e] = !0), !1);
}
function Kp(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function qp(e, t, n, r) {
  if (t === null || typeof t > "u" || Kp(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function pe(e, t, n, r, a, i, l) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = a),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = l));
}
var ae = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ae[e] = new pe(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ae[t] = new pe(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ae[e] = new pe(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ae[e] = new pe(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ae[e] = new pe(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ae[e] = new pe(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ae[e] = new pe(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ae[e] = new pe(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ae[e] = new pe(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var _o = /[\-:]([a-z])/g;
function To(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(_o, To);
    ae[t] = new pe(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(_o, To);
    ae[t] = new pe(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(_o, To);
  ae[t] = new pe(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ae[e] = new pe(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ae.xlinkHref = new pe(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ae[e] = new pe(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function No(e, t, n, r) {
  var a = ae.hasOwnProperty(t) ? ae[t] : null;
  (a !== null
    ? a.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (qp(t, n, a, r) && (n = null),
    r || a === null
      ? Wp(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : a.mustUseProperty
        ? (e[a.propertyName] = n === null ? (a.type === 3 ? !1 : "") : n)
        : ((t = a.attributeName),
          (r = a.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((a = a.type),
              (n = a === 3 || (a === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var ct = Hp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Br = Symbol.for("react.element"),
  ln = Symbol.for("react.portal"),
  on = Symbol.for("react.fragment"),
  Ro = Symbol.for("react.strict_mode"),
  gl = Symbol.for("react.profiler"),
  Nc = Symbol.for("react.provider"),
  Rc = Symbol.for("react.context"),
  Io = Symbol.for("react.forward_ref"),
  vl = Symbol.for("react.suspense"),
  kl = Symbol.for("react.suspense_list"),
  Mo = Symbol.for("react.memo"),
  pt = Symbol.for("react.lazy"),
  Ic = Symbol.for("react.offscreen"),
  As = Symbol.iterator;
function Vn(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (As && e[As]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var B = Object.assign,
  zi;
function Gn(e) {
  if (zi === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      zi = (t && t[1]) || "";
    }
  return (
    `
` +
    zi +
    e
  );
}
var Li = !1;
function Di(e, t) {
  if (!e || Li) return "";
  Li = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var a = c.stack.split(`
`),
          i = r.stack.split(`
`),
          l = a.length - 1,
          o = i.length - 1;
        1 <= l && 0 <= o && a[l] !== i[o];
      )
        o--;
      for (; 1 <= l && 0 <= o; l--, o--)
        if (a[l] !== i[o]) {
          if (l !== 1 || o !== 1)
            do
              if ((l--, o--, 0 > o || a[l] !== i[o])) {
                var s =
                  `
` + a[l].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    s.includes("<anonymous>") &&
                    (s = s.replace("<anonymous>", e.displayName)),
                  s
                );
              }
            while (1 <= l && 0 <= o);
          break;
        }
    }
  } finally {
    ((Li = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? Gn(e) : "";
}
function Gp(e) {
  switch (e.tag) {
    case 5:
      return Gn(e.type);
    case 16:
      return Gn("Lazy");
    case 13:
      return Gn("Suspense");
    case 19:
      return Gn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = Di(e.type, !1)), e);
    case 11:
      return ((e = Di(e.type.render, !1)), e);
    case 1:
      return ((e = Di(e.type, !0)), e);
    default:
      return "";
  }
}
function wl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case on:
      return "Fragment";
    case ln:
      return "Portal";
    case gl:
      return "Profiler";
    case Ro:
      return "StrictMode";
    case vl:
      return "Suspense";
    case kl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Rc:
        return (e.displayName || "Context") + ".Consumer";
      case Nc:
        return (e._context.displayName || "Context") + ".Provider";
      case Io:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Mo:
        return (
          (t = e.displayName || null),
          t !== null ? t : wl(e.type) || "Memo"
        );
      case pt:
        ((t = e._payload), (e = e._init));
        try {
          return wl(e(t));
        } catch {}
    }
  return null;
}
function Zp(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return wl(t);
    case 8:
      return t === Ro ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Nt(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Mc(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Jp(e) {
  var t = Mc(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var a = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return a.call(this);
        },
        set: function (l) {
          ((r = "" + l), i.call(this, l));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (l) {
          r = "" + l;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function Hr(e) {
  e._valueTracker || (e._valueTracker = Jp(e));
}
function zc(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Mc(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function ja(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function xl(e, t) {
  var n = t.checked;
  return B({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Os(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Nt(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function Lc(e, t) {
  ((t = t.checked), t != null && No(e, "checked", t, !1));
}
function Sl(e, t) {
  Lc(e, t);
  var n = Nt(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? Pl(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Pl(e, t.type, Nt(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function bs(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (
      !(
        (r !== "submit" && r !== "reset") ||
        (t.value !== void 0 && t.value !== null)
      )
    )
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function Pl(e, t, n) {
  (t !== "number" || ja(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Zn = Array.isArray;
function vn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var a = 0; a < n.length; a++) t["$" + n[a]] = !0;
    for (n = 0; n < e.length; n++)
      ((a = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== a && (e[n].selected = a),
        a && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Nt(n), t = null, a = 0; a < e.length; a++) {
      if (e[a].value === n) {
        ((e[a].selected = !0), r && (e[a].defaultSelected = !0));
        return;
      }
      t !== null || e[a].disabled || (t = e[a]);
    }
    t !== null && (t.selected = !0);
  }
}
function Cl(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(C(91));
  return B({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Qs(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(C(92));
      if (Zn(n)) {
        if (1 < n.length) throw Error(C(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Nt(n) };
}
function Dc(e, t) {
  var n = Nt(t.value),
    r = Nt(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function Fs(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Ac(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function jl(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Ac(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var $r,
  Oc = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, a) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, a);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        $r = $r || document.createElement("div"),
          $r.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = $r.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
function fr(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var er = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  Yp = ["Webkit", "ms", "Moz", "O"];
Object.keys(er).forEach(function (e) {
  Yp.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (er[t] = er[e]));
  });
});
function bc(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (er.hasOwnProperty(e) && er[e])
      ? ("" + t).trim()
      : t + "px";
}
function Qc(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        a = bc(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, a) : (e[n] = a));
    }
}
var Xp = B(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function El(e, t) {
  if (t) {
    if (Xp[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(C(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(C(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(C(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(C(62));
  }
}
function _l(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Tl = null;
function zo(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Nl = null,
  kn = null,
  wn = null;
function Vs(e) {
  if ((e = Ar(e))) {
    if (typeof Nl != "function") throw Error(C(280));
    var t = e.stateNode;
    t && ((t = ui(t)), Nl(e.stateNode, e.type, t));
  }
}
function Fc(e) {
  kn ? (wn ? wn.push(e) : (wn = [e])) : (kn = e);
}
function Vc() {
  if (kn) {
    var e = kn,
      t = wn;
    if (((wn = kn = null), Vs(e), t)) for (e = 0; e < t.length; e++) Vs(t[e]);
  }
}
function Uc(e, t) {
  return e(t);
}
function Bc() {}
var Ai = !1;
function Hc(e, t, n) {
  if (Ai) return e(t, n);
  Ai = !0;
  try {
    return Uc(e, t, n);
  } finally {
    ((Ai = !1), (kn !== null || wn !== null) && (Bc(), Vc()));
  }
}
function pr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = ui(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(C(231, t, typeof n));
  return n;
}
var Rl = !1;
if (it)
  try {
    var Un = {};
    (Object.defineProperty(Un, "passive", {
      get: function () {
        Rl = !0;
      },
    }),
      window.addEventListener("test", Un, Un),
      window.removeEventListener("test", Un, Un));
  } catch {
    Rl = !1;
  }
function eh(e, t, n, r, a, i, l, o, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (d) {
    this.onError(d);
  }
}
var tr = !1,
  Ea = null,
  _a = !1,
  Il = null,
  th = {
    onError: function (e) {
      ((tr = !0), (Ea = e));
    },
  };
function nh(e, t, n, r, a, i, l, o, s) {
  ((tr = !1), (Ea = null), eh.apply(th, arguments));
}
function rh(e, t, n, r, a, i, l, o, s) {
  if ((nh.apply(this, arguments), tr)) {
    if (tr) {
      var c = Ea;
      ((tr = !1), (Ea = null));
    } else throw Error(C(198));
    _a || ((_a = !0), (Il = c));
  }
}
function Xt(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return; ) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function $c(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Us(e) {
  if (Xt(e) !== e) throw Error(C(188));
}
function ah(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Xt(e)), t === null)) throw Error(C(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ; ) {
    var a = n.return;
    if (a === null) break;
    var i = a.alternate;
    if (i === null) {
      if (((r = a.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (a.child === i.child) {
      for (i = a.child; i; ) {
        if (i === n) return (Us(a), e);
        if (i === r) return (Us(a), t);
        i = i.sibling;
      }
      throw Error(C(188));
    }
    if (n.return !== r.return) ((n = a), (r = i));
    else {
      for (var l = !1, o = a.child; o; ) {
        if (o === n) {
          ((l = !0), (n = a), (r = i));
          break;
        }
        if (o === r) {
          ((l = !0), (r = a), (n = i));
          break;
        }
        o = o.sibling;
      }
      if (!l) {
        for (o = i.child; o; ) {
          if (o === n) {
            ((l = !0), (n = i), (r = a));
            break;
          }
          if (o === r) {
            ((l = !0), (r = i), (n = a));
            break;
          }
          o = o.sibling;
        }
        if (!l) throw Error(C(189));
      }
    }
    if (n.alternate !== r) throw Error(C(190));
  }
  if (n.tag !== 3) throw Error(C(188));
  return n.stateNode.current === n ? e : t;
}
function Wc(e) {
  return ((e = ah(e)), e !== null ? Kc(e) : null);
}
function Kc(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null; ) {
    var t = Kc(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var qc = je.unstable_scheduleCallback,
  Bs = je.unstable_cancelCallback,
  ih = je.unstable_shouldYield,
  lh = je.unstable_requestPaint,
  K = je.unstable_now,
  oh = je.unstable_getCurrentPriorityLevel,
  Lo = je.unstable_ImmediatePriority,
  Gc = je.unstable_UserBlockingPriority,
  Ta = je.unstable_NormalPriority,
  sh = je.unstable_LowPriority,
  Zc = je.unstable_IdlePriority,
  ii = null,
  Ge = null;
function uh(e) {
  if (Ge && typeof Ge.onCommitFiberRoot == "function")
    try {
      Ge.onCommitFiberRoot(ii, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Ue = Math.clz32 ? Math.clz32 : fh,
  ch = Math.log,
  dh = Math.LN2;
function fh(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((ch(e) / dh) | 0)) | 0);
}
var Wr = 64,
  Kr = 4194304;
function Jn(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Na(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    a = e.suspendedLanes,
    i = e.pingedLanes,
    l = n & 268435455;
  if (l !== 0) {
    var o = l & ~a;
    o !== 0 ? (r = Jn(o)) : ((i &= l), i !== 0 && (r = Jn(i)));
  } else ((l = n & ~a), l !== 0 ? (r = Jn(l)) : i !== 0 && (r = Jn(i)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & a) &&
    ((a = r & -r), (i = t & -t), a >= i || (a === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t; )
      ((n = 31 - Ue(t)), (a = 1 << n), (r |= e[n]), (t &= ~a));
  return r;
}
function ph(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function hh(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      a = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;
  ) {
    var l = 31 - Ue(i),
      o = 1 << l,
      s = a[l];
    (s === -1
      ? (!(o & n) || o & r) && (a[l] = ph(o, t))
      : s <= t && (e.expiredLanes |= o),
      (i &= ~o));
  }
}
function Ml(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Jc() {
  var e = Wr;
  return ((Wr <<= 1), !(Wr & 4194240) && (Wr = 64), e);
}
function Oi(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function Lr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Ue(t)),
    (e[t] = n));
}
function mh(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n; ) {
    var a = 31 - Ue(n),
      i = 1 << a;
    ((t[a] = 0), (r[a] = -1), (e[a] = -1), (n &= ~i));
  }
}
function Do(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n; ) {
    var r = 31 - Ue(n),
      a = 1 << r;
    ((a & t) | (e[r] & t) && (e[r] |= t), (n &= ~a));
  }
}
var A = 0;
function Yc(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var Xc,
  Ao,
  ed,
  td,
  nd,
  zl = !1,
  qr = [],
  wt = null,
  xt = null,
  St = null,
  hr = new Map(),
  mr = new Map(),
  mt = [],
  yh =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Hs(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      wt = null;
      break;
    case "dragenter":
    case "dragleave":
      xt = null;
      break;
    case "mouseover":
    case "mouseout":
      St = null;
      break;
    case "pointerover":
    case "pointerout":
      hr.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      mr.delete(t.pointerId);
  }
}
function Bn(e, t, n, r, a, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [a],
      }),
      t !== null && ((t = Ar(t)), t !== null && Ao(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      a !== null && t.indexOf(a) === -1 && t.push(a),
      e);
}
function gh(e, t, n, r, a) {
  switch (t) {
    case "focusin":
      return ((wt = Bn(wt, e, t, n, r, a)), !0);
    case "dragenter":
      return ((xt = Bn(xt, e, t, n, r, a)), !0);
    case "mouseover":
      return ((St = Bn(St, e, t, n, r, a)), !0);
    case "pointerover":
      var i = a.pointerId;
      return (hr.set(i, Bn(hr.get(i) || null, e, t, n, r, a)), !0);
    case "gotpointercapture":
      return (
        (i = a.pointerId),
        mr.set(i, Bn(mr.get(i) || null, e, t, n, r, a)),
        !0
      );
  }
  return !1;
}
function rd(e) {
  var t = Vt(e.target);
  if (t !== null) {
    var n = Xt(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = $c(n)), t !== null)) {
          ((e.blockedOn = t),
            nd(e.priority, function () {
              ed(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function da(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length; ) {
    var n = Ll(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Tl = r), n.target.dispatchEvent(r), (Tl = null));
    } else return ((t = Ar(n)), t !== null && Ao(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function $s(e, t, n) {
  da(e) && n.delete(t);
}
function vh() {
  ((zl = !1),
    wt !== null && da(wt) && (wt = null),
    xt !== null && da(xt) && (xt = null),
    St !== null && da(St) && (St = null),
    hr.forEach($s),
    mr.forEach($s));
}
function Hn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    zl ||
      ((zl = !0),
      je.unstable_scheduleCallback(je.unstable_NormalPriority, vh)));
}
function yr(e) {
  function t(a) {
    return Hn(a, e);
  }
  if (0 < qr.length) {
    Hn(qr[0], e);
    for (var n = 1; n < qr.length; n++) {
      var r = qr[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    wt !== null && Hn(wt, e),
      xt !== null && Hn(xt, e),
      St !== null && Hn(St, e),
      hr.forEach(t),
      mr.forEach(t),
      n = 0;
    n < mt.length;
    n++
  )
    ((r = mt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < mt.length && ((n = mt[0]), n.blockedOn === null); )
    (rd(n), n.blockedOn === null && mt.shift());
}
var xn = ct.ReactCurrentBatchConfig,
  Ra = !0;
function kh(e, t, n, r) {
  var a = A,
    i = xn.transition;
  xn.transition = null;
  try {
    ((A = 1), Oo(e, t, n, r));
  } finally {
    ((A = a), (xn.transition = i));
  }
}
function wh(e, t, n, r) {
  var a = A,
    i = xn.transition;
  xn.transition = null;
  try {
    ((A = 4), Oo(e, t, n, r));
  } finally {
    ((A = a), (xn.transition = i));
  }
}
function Oo(e, t, n, r) {
  if (Ra) {
    var a = Ll(e, t, n, r);
    if (a === null) (Ki(e, t, r, Ia, n), Hs(e, r));
    else if (gh(a, e, t, n, r)) r.stopPropagation();
    else if ((Hs(e, r), t & 4 && -1 < yh.indexOf(e))) {
      for (; a !== null; ) {
        var i = Ar(a);
        if (
          (i !== null && Xc(i),
          (i = Ll(e, t, n, r)),
          i === null && Ki(e, t, r, Ia, n),
          i === a)
        )
          break;
        a = i;
      }
      a !== null && r.stopPropagation();
    } else Ki(e, t, r, null, n);
  }
}
var Ia = null;
function Ll(e, t, n, r) {
  if (((Ia = null), (e = zo(r)), (e = Vt(e)), e !== null))
    if (((t = Xt(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = $c(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((Ia = e), null);
}
function ad(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (oh()) {
        case Lo:
          return 1;
        case Gc:
          return 4;
        case Ta:
        case sh:
          return 16;
        case Zc:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var gt = null,
  bo = null,
  fa = null;
function id() {
  if (fa) return fa;
  var e,
    t = bo,
    n = t.length,
    r,
    a = "value" in gt ? gt.value : gt.textContent,
    i = a.length;
  for (e = 0; e < n && t[e] === a[e]; e++);
  var l = n - e;
  for (r = 1; r <= l && t[n - r] === a[i - r]; r++);
  return (fa = a.slice(e, 1 < r ? 1 - r : void 0));
}
function pa(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Gr() {
  return !0;
}
function Ws() {
  return !1;
}
function _e(e) {
  function t(n, r, a, i, l) {
    ((this._reactName = n),
      (this._targetInst = a),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = l),
      (this.currentTarget = null));
    for (var o in e)
      e.hasOwnProperty(o) && ((n = e[o]), (this[o] = n ? n(i) : i[o]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Gr
        : Ws),
      (this.isPropagationStopped = Ws),
      this
    );
  }
  return (
    B(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Gr));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Gr));
      },
      persist: function () {},
      isPersistent: Gr,
    }),
    t
  );
}
var Dn = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Qo = _e(Dn),
  Dr = B({}, Dn, { view: 0, detail: 0 }),
  xh = _e(Dr),
  bi,
  Qi,
  $n,
  li = B({}, Dr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Fo,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== $n &&
            ($n && e.type === "mousemove"
              ? ((bi = e.screenX - $n.screenX), (Qi = e.screenY - $n.screenY))
              : (Qi = bi = 0),
            ($n = e)),
          bi);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Qi;
    },
  }),
  Ks = _e(li),
  Sh = B({}, li, { dataTransfer: 0 }),
  Ph = _e(Sh),
  Ch = B({}, Dr, { relatedTarget: 0 }),
  Fi = _e(Ch),
  jh = B({}, Dn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Eh = _e(jh),
  _h = B({}, Dn, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  Th = _e(_h),
  Nh = B({}, Dn, { data: 0 }),
  qs = _e(Nh),
  Rh = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Ih = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Mh = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function zh(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Mh[e]) ? !!t[e] : !1;
}
function Fo() {
  return zh;
}
var Lh = B({}, Dr, {
    key: function (e) {
      if (e.key) {
        var t = Rh[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = pa(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Ih[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Fo,
    charCode: function (e) {
      return e.type === "keypress" ? pa(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? pa(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  Dh = _e(Lh),
  Ah = B({}, li, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  Gs = _e(Ah),
  Oh = B({}, Dr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Fo,
  }),
  bh = _e(Oh),
  Qh = B({}, Dn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Fh = _e(Qh),
  Vh = B({}, li, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Uh = _e(Vh),
  Bh = [9, 13, 27, 32],
  Vo = it && "CompositionEvent" in window,
  nr = null;
it && "documentMode" in document && (nr = document.documentMode);
var Hh = it && "TextEvent" in window && !nr,
  ld = it && (!Vo || (nr && 8 < nr && 11 >= nr)),
  Zs = " ",
  Js = !1;
function od(e, t) {
  switch (e) {
    case "keyup":
      return Bh.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function sd(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var sn = !1;
function $h(e, t) {
  switch (e) {
    case "compositionend":
      return sd(t);
    case "keypress":
      return t.which !== 32 ? null : ((Js = !0), Zs);
    case "textInput":
      return ((e = t.data), e === Zs && Js ? null : e);
    default:
      return null;
  }
}
function Wh(e, t) {
  if (sn)
    return e === "compositionend" || (!Vo && od(e, t))
      ? ((e = id()), (fa = bo = gt = null), (sn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return ld && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Kh = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function Ys(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Kh[e.type] : t === "textarea";
}
function ud(e, t, n, r) {
  (Fc(r),
    (t = Ma(t, "onChange")),
    0 < t.length &&
      ((n = new Qo("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var rr = null,
  gr = null;
function qh(e) {
  wd(e, 0);
}
function oi(e) {
  var t = dn(e);
  if (zc(t)) return e;
}
function Gh(e, t) {
  if (e === "change") return t;
}
var cd = !1;
if (it) {
  var Vi;
  if (it) {
    var Ui = "oninput" in document;
    if (!Ui) {
      var Xs = document.createElement("div");
      (Xs.setAttribute("oninput", "return;"),
        (Ui = typeof Xs.oninput == "function"));
    }
    Vi = Ui;
  } else Vi = !1;
  cd = Vi && (!document.documentMode || 9 < document.documentMode);
}
function eu() {
  rr && (rr.detachEvent("onpropertychange", dd), (gr = rr = null));
}
function dd(e) {
  if (e.propertyName === "value" && oi(gr)) {
    var t = [];
    (ud(t, gr, e, zo(e)), Hc(qh, t));
  }
}
function Zh(e, t, n) {
  e === "focusin"
    ? (eu(), (rr = t), (gr = n), rr.attachEvent("onpropertychange", dd))
    : e === "focusout" && eu();
}
function Jh(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return oi(gr);
}
function Yh(e, t) {
  if (e === "click") return oi(t);
}
function Xh(e, t) {
  if (e === "input" || e === "change") return oi(t);
}
function em(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var He = typeof Object.is == "function" ? Object.is : em;
function vr(e, t) {
  if (He(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var a = n[r];
    if (!yl.call(t, a) || !He(e[a], t[a])) return !1;
  }
  return !0;
}
function tu(e) {
  for (; e && e.firstChild; ) e = e.firstChild;
  return e;
}
function nu(e, t) {
  var n = tu(e);
  e = 0;
  for (var r; n; ) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n; ) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = tu(n);
  }
}
function fd(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? fd(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function pd() {
  for (var e = window, t = ja(); t instanceof e.HTMLIFrameElement; ) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ja(e.document);
  }
  return t;
}
function Uo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function tm(e) {
  var t = pd(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    fd(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && Uo(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var a = n.textContent.length,
          i = Math.min(r.start, a);
        ((r = r.end === void 0 ? i : Math.min(r.end, a)),
          !e.extend && i > r && ((a = r), (r = i), (i = a)),
          (a = nu(n, i)));
        var l = nu(n, r);
        a &&
          l &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== a.node ||
            e.anchorOffset !== a.offset ||
            e.focusNode !== l.node ||
            e.focusOffset !== l.offset) &&
          ((t = t.createRange()),
          t.setStart(a.node, a.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(l.node, l.offset))
            : (t.setEnd(l.node, l.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode); )
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var nm = it && "documentMode" in document && 11 >= document.documentMode,
  un = null,
  Dl = null,
  ar = null,
  Al = !1;
function ru(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  Al ||
    un == null ||
    un !== ja(r) ||
    ((r = un),
    "selectionStart" in r && Uo(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (ar && vr(ar, r)) ||
      ((ar = r),
      (r = Ma(Dl, "onSelect")),
      0 < r.length &&
        ((t = new Qo("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = un))));
}
function Zr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var cn = {
    animationend: Zr("Animation", "AnimationEnd"),
    animationiteration: Zr("Animation", "AnimationIteration"),
    animationstart: Zr("Animation", "AnimationStart"),
    transitionend: Zr("Transition", "TransitionEnd"),
  },
  Bi = {},
  hd = {};
it &&
  ((hd = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete cn.animationend.animation,
    delete cn.animationiteration.animation,
    delete cn.animationstart.animation),
  "TransitionEvent" in window || delete cn.transitionend.transition);
function si(e) {
  if (Bi[e]) return Bi[e];
  if (!cn[e]) return e;
  var t = cn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in hd) return (Bi[e] = t[n]);
  return e;
}
var md = si("animationend"),
  yd = si("animationiteration"),
  gd = si("animationstart"),
  vd = si("transitionend"),
  kd = new Map(),
  au =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Mt(e, t) {
  (kd.set(e, t), Yt(t, [e]));
}
for (var Hi = 0; Hi < au.length; Hi++) {
  var $i = au[Hi],
    rm = $i.toLowerCase(),
    am = $i[0].toUpperCase() + $i.slice(1);
  Mt(rm, "on" + am);
}
Mt(md, "onAnimationEnd");
Mt(yd, "onAnimationIteration");
Mt(gd, "onAnimationStart");
Mt("dblclick", "onDoubleClick");
Mt("focusin", "onFocus");
Mt("focusout", "onBlur");
Mt(vd, "onTransitionEnd");
jn("onMouseEnter", ["mouseout", "mouseover"]);
jn("onMouseLeave", ["mouseout", "mouseover"]);
jn("onPointerEnter", ["pointerout", "pointerover"]);
jn("onPointerLeave", ["pointerout", "pointerover"]);
Yt(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
Yt(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
Yt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Yt(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
Yt(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
Yt(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var Yn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  im = new Set("cancel close invalid load scroll toggle".split(" ").concat(Yn));
function iu(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), rh(r, t, void 0, e), (e.currentTarget = null));
}
function wd(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      a = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var l = r.length - 1; 0 <= l; l--) {
          var o = r[l],
            s = o.instance,
            c = o.currentTarget;
          if (((o = o.listener), s !== i && a.isPropagationStopped())) break e;
          (iu(a, o, c), (i = s));
        }
      else
        for (l = 0; l < r.length; l++) {
          if (
            ((o = r[l]),
            (s = o.instance),
            (c = o.currentTarget),
            (o = o.listener),
            s !== i && a.isPropagationStopped())
          )
            break e;
          (iu(a, o, c), (i = s));
        }
    }
  }
  if (_a) throw ((e = Il), (_a = !1), (Il = null), e);
}
function b(e, t) {
  var n = t[Vl];
  n === void 0 && (n = t[Vl] = new Set());
  var r = e + "__bubble";
  n.has(r) || (xd(t, e, 2, !1), n.add(r));
}
function Wi(e, t, n) {
  var r = 0;
  (t && (r |= 4), xd(n, e, r, t));
}
var Jr = "_reactListening" + Math.random().toString(36).slice(2);
function kr(e) {
  if (!e[Jr]) {
    ((e[Jr] = !0),
      Tc.forEach(function (n) {
        n !== "selectionchange" && (im.has(n) || Wi(n, !1, e), Wi(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Jr] || ((t[Jr] = !0), Wi("selectionchange", !1, t));
  }
}
function xd(e, t, n, r) {
  switch (ad(t)) {
    case 1:
      var a = kh;
      break;
    case 4:
      a = wh;
      break;
    default:
      a = Oo;
  }
  ((n = a.bind(null, t, n, e)),
    (a = void 0),
    !Rl ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (a = !0),
    r
      ? a !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: a })
        : e.addEventListener(t, n, !0)
      : a !== void 0
        ? e.addEventListener(t, n, { passive: a })
        : e.addEventListener(t, n, !1));
}
function Ki(e, t, n, r, a) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var l = r.tag;
      if (l === 3 || l === 4) {
        var o = r.stateNode.containerInfo;
        if (o === a || (o.nodeType === 8 && o.parentNode === a)) break;
        if (l === 4)
          for (l = r.return; l !== null; ) {
            var s = l.tag;
            if (
              (s === 3 || s === 4) &&
              ((s = l.stateNode.containerInfo),
              s === a || (s.nodeType === 8 && s.parentNode === a))
            )
              return;
            l = l.return;
          }
        for (; o !== null; ) {
          if (((l = Vt(o)), l === null)) return;
          if (((s = l.tag), s === 5 || s === 6)) {
            r = i = l;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
  Hc(function () {
    var c = i,
      d = zo(n),
      f = [];
    e: {
      var m = kd.get(e);
      if (m !== void 0) {
        var g = Qo,
          v = e;
        switch (e) {
          case "keypress":
            if (pa(n) === 0) break e;
          case "keydown":
          case "keyup":
            g = Dh;
            break;
          case "focusin":
            ((v = "focus"), (g = Fi));
            break;
          case "focusout":
            ((v = "blur"), (g = Fi));
            break;
          case "beforeblur":
          case "afterblur":
            g = Fi;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            g = Ks;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            g = Ph;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            g = bh;
            break;
          case md:
          case yd:
          case gd:
            g = Eh;
            break;
          case vd:
            g = Fh;
            break;
          case "scroll":
            g = xh;
            break;
          case "wheel":
            g = Uh;
            break;
          case "copy":
          case "cut":
          case "paste":
            g = Th;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            g = Gs;
        }
        var w = (t & 4) !== 0,
          S = !w && e === "scroll",
          h = w ? (m !== null ? m + "Capture" : null) : m;
        w = [];
        for (var p = c, y; p !== null; ) {
          y = p;
          var k = y.stateNode;
          if (
            (y.tag === 5 &&
              k !== null &&
              ((y = k),
              h !== null && ((k = pr(p, h)), k != null && w.push(wr(p, k, y)))),
            S)
          )
            break;
          p = p.return;
        }
        0 < w.length &&
          ((m = new g(m, v, null, n, d)), f.push({ event: m, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((m = e === "mouseover" || e === "pointerover"),
          (g = e === "mouseout" || e === "pointerout"),
          m &&
            n !== Tl &&
            (v = n.relatedTarget || n.fromElement) &&
            (Vt(v) || v[lt]))
        )
          break e;
        if (
          (g || m) &&
          ((m =
            d.window === d
              ? d
              : (m = d.ownerDocument)
                ? m.defaultView || m.parentWindow
                : window),
          g
            ? ((v = n.relatedTarget || n.toElement),
              (g = c),
              (v = v ? Vt(v) : null),
              v !== null &&
                ((S = Xt(v)), v !== S || (v.tag !== 5 && v.tag !== 6)) &&
                (v = null))
            : ((g = null), (v = c)),
          g !== v)
        ) {
          if (
            ((w = Ks),
            (k = "onMouseLeave"),
            (h = "onMouseEnter"),
            (p = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((w = Gs),
              (k = "onPointerLeave"),
              (h = "onPointerEnter"),
              (p = "pointer")),
            (S = g == null ? m : dn(g)),
            (y = v == null ? m : dn(v)),
            (m = new w(k, p + "leave", g, n, d)),
            (m.target = S),
            (m.relatedTarget = y),
            (k = null),
            Vt(d) === c &&
              ((w = new w(h, p + "enter", v, n, d)),
              (w.target = y),
              (w.relatedTarget = S),
              (k = w)),
            (S = k),
            g && v)
          )
            t: {
              for (w = g, h = v, p = 0, y = w; y; y = nn(y)) p++;
              for (y = 0, k = h; k; k = nn(k)) y++;
              for (; 0 < p - y; ) ((w = nn(w)), p--);
              for (; 0 < y - p; ) ((h = nn(h)), y--);
              for (; p--; ) {
                if (w === h || (h !== null && w === h.alternate)) break t;
                ((w = nn(w)), (h = nn(h)));
              }
              w = null;
            }
          else w = null;
          (g !== null && lu(f, m, g, w, !1),
            v !== null && S !== null && lu(f, S, v, w, !0));
        }
      }
      e: {
        if (
          ((m = c ? dn(c) : window),
          (g = m.nodeName && m.nodeName.toLowerCase()),
          g === "select" || (g === "input" && m.type === "file"))
        )
          var P = Gh;
        else if (Ys(m))
          if (cd) P = Xh;
          else {
            P = Jh;
            var j = Zh;
          }
        else
          (g = m.nodeName) &&
            g.toLowerCase() === "input" &&
            (m.type === "checkbox" || m.type === "radio") &&
            (P = Yh);
        if (P && (P = P(e, c))) {
          ud(f, P, n, d);
          break e;
        }
        (j && j(e, m, c),
          e === "focusout" &&
            (j = m._wrapperState) &&
            j.controlled &&
            m.type === "number" &&
            Pl(m, "number", m.value));
      }
      switch (((j = c ? dn(c) : window), e)) {
        case "focusin":
          (Ys(j) || j.contentEditable === "true") &&
            ((un = j), (Dl = c), (ar = null));
          break;
        case "focusout":
          ar = Dl = un = null;
          break;
        case "mousedown":
          Al = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((Al = !1), ru(f, n, d));
          break;
        case "selectionchange":
          if (nm) break;
        case "keydown":
        case "keyup":
          ru(f, n, d);
      }
      var _;
      if (Vo)
        e: {
          switch (e) {
            case "compositionstart":
              var E = "onCompositionStart";
              break e;
            case "compositionend":
              E = "onCompositionEnd";
              break e;
            case "compositionupdate":
              E = "onCompositionUpdate";
              break e;
          }
          E = void 0;
        }
      else
        sn
          ? od(e, n) && (E = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (E = "onCompositionStart");
      (E &&
        (ld &&
          n.locale !== "ko" &&
          (sn || E !== "onCompositionStart"
            ? E === "onCompositionEnd" && sn && (_ = id())
            : ((gt = d),
              (bo = "value" in gt ? gt.value : gt.textContent),
              (sn = !0))),
        (j = Ma(c, E)),
        0 < j.length &&
          ((E = new qs(E, e, null, n, d)),
          f.push({ event: E, listeners: j }),
          _ ? (E.data = _) : ((_ = sd(n)), _ !== null && (E.data = _)))),
        (_ = Hh ? $h(e, n) : Wh(e, n)) &&
          ((c = Ma(c, "onBeforeInput")),
          0 < c.length &&
            ((d = new qs("onBeforeInput", "beforeinput", null, n, d)),
            f.push({ event: d, listeners: c }),
            (d.data = _))));
    }
    wd(f, t);
  });
}
function wr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function Ma(e, t) {
  for (var n = t + "Capture", r = []; e !== null; ) {
    var a = e,
      i = a.stateNode;
    (a.tag === 5 &&
      i !== null &&
      ((a = i),
      (i = pr(e, n)),
      i != null && r.unshift(wr(e, i, a)),
      (i = pr(e, t)),
      i != null && r.push(wr(e, i, a))),
      (e = e.return));
  }
  return r;
}
function nn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function lu(e, t, n, r, a) {
  for (var i = t._reactName, l = []; n !== null && n !== r; ) {
    var o = n,
      s = o.alternate,
      c = o.stateNode;
    if (s !== null && s === r) break;
    (o.tag === 5 &&
      c !== null &&
      ((o = c),
      a
        ? ((s = pr(n, i)), s != null && l.unshift(wr(n, s, o)))
        : a || ((s = pr(n, i)), s != null && l.push(wr(n, s, o)))),
      (n = n.return));
  }
  l.length !== 0 && e.push({ event: t, listeners: l });
}
var lm = /\r\n?/g,
  om = /\u0000|\uFFFD/g;
function ou(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      lm,
      `
`,
    )
    .replace(om, "");
}
function Yr(e, t, n) {
  if (((t = ou(t)), ou(e) !== t && n)) throw Error(C(425));
}
function za() {}
var Ol = null,
  bl = null;
function Ql(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var Fl = typeof setTimeout == "function" ? setTimeout : void 0,
  sm = typeof clearTimeout == "function" ? clearTimeout : void 0,
  su = typeof Promise == "function" ? Promise : void 0,
  um =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof su < "u"
        ? function (e) {
            return su.resolve(null).then(e).catch(cm);
          }
        : Fl;
function cm(e) {
  setTimeout(function () {
    throw e;
  });
}
function qi(e, t) {
  var n = t,
    r = 0;
  do {
    var a = n.nextSibling;
    if ((e.removeChild(n), a && a.nodeType === 8))
      if (((n = a.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(a), yr(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = a;
  } while (n);
  yr(t);
}
function Pt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function uu(e) {
  e = e.previousSibling;
  for (var t = 0; e; ) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var An = Math.random().toString(36).slice(2),
  qe = "__reactFiber$" + An,
  xr = "__reactProps$" + An,
  lt = "__reactContainer$" + An,
  Vl = "__reactEvents$" + An,
  dm = "__reactListeners$" + An,
  fm = "__reactHandles$" + An;
function Vt(e) {
  var t = e[qe];
  if (t) return t;
  for (var n = e.parentNode; n; ) {
    if ((t = n[lt] || n[qe])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = uu(e); e !== null; ) {
          if ((n = e[qe])) return n;
          e = uu(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function Ar(e) {
  return (
    (e = e[qe] || e[lt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function dn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(C(33));
}
function ui(e) {
  return e[xr] || null;
}
var Ul = [],
  fn = -1;
function zt(e) {
  return { current: e };
}
function Q(e) {
  0 > fn || ((e.current = Ul[fn]), (Ul[fn] = null), fn--);
}
function O(e, t) {
  (fn++, (Ul[fn] = e.current), (e.current = t));
}
var Rt = {},
  se = zt(Rt),
  ge = zt(!1),
  Wt = Rt;
function En(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Rt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var a = {},
    i;
  for (i in n) a[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = a)),
    a
  );
}
function ve(e) {
  return ((e = e.childContextTypes), e != null);
}
function La() {
  (Q(ge), Q(se));
}
function cu(e, t, n) {
  if (se.current !== Rt) throw Error(C(168));
  (O(se, t), O(ge, n));
}
function Sd(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var a in r) if (!(a in t)) throw Error(C(108, Zp(e) || "Unknown", a));
  return B({}, n, r);
}
function Da(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Rt),
    (Wt = se.current),
    O(se, e),
    O(ge, ge.current),
    !0
  );
}
function du(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(C(169));
  (n
    ? ((e = Sd(e, t, Wt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      Q(ge),
      Q(se),
      O(se, e))
    : Q(ge),
    O(ge, n));
}
var et = null,
  ci = !1,
  Gi = !1;
function Pd(e) {
  et === null ? (et = [e]) : et.push(e);
}
function pm(e) {
  ((ci = !0), Pd(e));
}
function Lt() {
  if (!Gi && et !== null) {
    Gi = !0;
    var e = 0,
      t = A;
    try {
      var n = et;
      for (A = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((et = null), (ci = !1));
    } catch (a) {
      throw (et !== null && (et = et.slice(e + 1)), qc(Lo, Lt), a);
    } finally {
      ((A = t), (Gi = !1));
    }
  }
  return null;
}
var pn = [],
  hn = 0,
  Aa = null,
  Oa = 0,
  Re = [],
  Ie = 0,
  Kt = null,
  nt = 1,
  rt = "";
function Qt(e, t) {
  ((pn[hn++] = Oa), (pn[hn++] = Aa), (Aa = e), (Oa = t));
}
function Cd(e, t, n) {
  ((Re[Ie++] = nt), (Re[Ie++] = rt), (Re[Ie++] = Kt), (Kt = e));
  var r = nt;
  e = rt;
  var a = 32 - Ue(r) - 1;
  ((r &= ~(1 << a)), (n += 1));
  var i = 32 - Ue(t) + a;
  if (30 < i) {
    var l = a - (a % 5);
    ((i = (r & ((1 << l) - 1)).toString(32)),
      (r >>= l),
      (a -= l),
      (nt = (1 << (32 - Ue(t) + a)) | (n << a) | r),
      (rt = i + e));
  } else ((nt = (1 << i) | (n << a) | r), (rt = e));
}
function Bo(e) {
  e.return !== null && (Qt(e, 1), Cd(e, 1, 0));
}
function Ho(e) {
  for (; e === Aa; )
    ((Aa = pn[--hn]), (pn[hn] = null), (Oa = pn[--hn]), (pn[hn] = null));
  for (; e === Kt; )
    ((Kt = Re[--Ie]),
      (Re[Ie] = null),
      (rt = Re[--Ie]),
      (Re[Ie] = null),
      (nt = Re[--Ie]),
      (Re[Ie] = null));
}
var Ce = null,
  Se = null,
  F = !1,
  Fe = null;
function jd(e, t) {
  var n = Me(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function fu(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Ce = e), (Se = Pt(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Ce = e), (Se = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Kt !== null ? { id: nt, overflow: rt } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Me(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Ce = e),
            (Se = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Bl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Hl(e) {
  if (F) {
    var t = Se;
    if (t) {
      var n = t;
      if (!fu(e, t)) {
        if (Bl(e)) throw Error(C(418));
        t = Pt(n.nextSibling);
        var r = Ce;
        t && fu(e, t)
          ? jd(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (F = !1), (Ce = e));
      }
    } else {
      if (Bl(e)) throw Error(C(418));
      ((e.flags = (e.flags & -4097) | 2), (F = !1), (Ce = e));
    }
  }
}
function pu(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
    e = e.return;
  Ce = e;
}
function Xr(e) {
  if (e !== Ce) return !1;
  if (!F) return (pu(e), (F = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !Ql(e.type, e.memoizedProps))),
    t && (t = Se))
  ) {
    if (Bl(e)) throw (Ed(), Error(C(418)));
    for (; t; ) (jd(e, t), (t = Pt(t.nextSibling)));
  }
  if ((pu(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(C(317));
    e: {
      for (e = e.nextSibling, t = 0; e; ) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Se = Pt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Se = null;
    }
  } else Se = Ce ? Pt(e.stateNode.nextSibling) : null;
  return !0;
}
function Ed() {
  for (var e = Se; e; ) e = Pt(e.nextSibling);
}
function _n() {
  ((Se = Ce = null), (F = !1));
}
function $o(e) {
  Fe === null ? (Fe = [e]) : Fe.push(e);
}
var hm = ct.ReactCurrentBatchConfig;
function Wn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(C(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(C(147, e));
      var a = r,
        i = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === i
        ? t.ref
        : ((t = function (l) {
            var o = a.refs;
            l === null ? delete o[i] : (o[i] = l);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != "string") throw Error(C(284));
    if (!n._owner) throw Error(C(290, e));
  }
  return e;
}
function ea(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      C(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function hu(e) {
  var t = e._init;
  return t(e._payload);
}
function _d(e) {
  function t(h, p) {
    if (e) {
      var y = h.deletions;
      y === null ? ((h.deletions = [p]), (h.flags |= 16)) : y.push(p);
    }
  }
  function n(h, p) {
    if (!e) return null;
    for (; p !== null; ) (t(h, p), (p = p.sibling));
    return null;
  }
  function r(h, p) {
    for (h = new Map(); p !== null; )
      (p.key !== null ? h.set(p.key, p) : h.set(p.index, p), (p = p.sibling));
    return h;
  }
  function a(h, p) {
    return ((h = _t(h, p)), (h.index = 0), (h.sibling = null), h);
  }
  function i(h, p, y) {
    return (
      (h.index = y),
      e
        ? ((y = h.alternate),
          y !== null
            ? ((y = y.index), y < p ? ((h.flags |= 2), p) : y)
            : ((h.flags |= 2), p))
        : ((h.flags |= 1048576), p)
    );
  }
  function l(h) {
    return (e && h.alternate === null && (h.flags |= 2), h);
  }
  function o(h, p, y, k) {
    return p === null || p.tag !== 6
      ? ((p = nl(y, h.mode, k)), (p.return = h), p)
      : ((p = a(p, y)), (p.return = h), p);
  }
  function s(h, p, y, k) {
    var P = y.type;
    return P === on
      ? d(h, p, y.props.children, k, y.key)
      : p !== null &&
          (p.elementType === P ||
            (typeof P == "object" &&
              P !== null &&
              P.$$typeof === pt &&
              hu(P) === p.type))
        ? ((k = a(p, y.props)), (k.ref = Wn(h, p, y)), (k.return = h), k)
        : ((k = wa(y.type, y.key, y.props, null, h.mode, k)),
          (k.ref = Wn(h, p, y)),
          (k.return = h),
          k);
  }
  function c(h, p, y, k) {
    return p === null ||
      p.tag !== 4 ||
      p.stateNode.containerInfo !== y.containerInfo ||
      p.stateNode.implementation !== y.implementation
      ? ((p = rl(y, h.mode, k)), (p.return = h), p)
      : ((p = a(p, y.children || [])), (p.return = h), p);
  }
  function d(h, p, y, k, P) {
    return p === null || p.tag !== 7
      ? ((p = $t(y, h.mode, k, P)), (p.return = h), p)
      : ((p = a(p, y)), (p.return = h), p);
  }
  function f(h, p, y) {
    if ((typeof p == "string" && p !== "") || typeof p == "number")
      return ((p = nl("" + p, h.mode, y)), (p.return = h), p);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case Br:
          return (
            (y = wa(p.type, p.key, p.props, null, h.mode, y)),
            (y.ref = Wn(h, null, p)),
            (y.return = h),
            y
          );
        case ln:
          return ((p = rl(p, h.mode, y)), (p.return = h), p);
        case pt:
          var k = p._init;
          return f(h, k(p._payload), y);
      }
      if (Zn(p) || Vn(p))
        return ((p = $t(p, h.mode, y, null)), (p.return = h), p);
      ea(h, p);
    }
    return null;
  }
  function m(h, p, y, k) {
    var P = p !== null ? p.key : null;
    if ((typeof y == "string" && y !== "") || typeof y == "number")
      return P !== null ? null : o(h, p, "" + y, k);
    if (typeof y == "object" && y !== null) {
      switch (y.$$typeof) {
        case Br:
          return y.key === P ? s(h, p, y, k) : null;
        case ln:
          return y.key === P ? c(h, p, y, k) : null;
        case pt:
          return ((P = y._init), m(h, p, P(y._payload), k));
      }
      if (Zn(y) || Vn(y)) return P !== null ? null : d(h, p, y, k, null);
      ea(h, y);
    }
    return null;
  }
  function g(h, p, y, k, P) {
    if ((typeof k == "string" && k !== "") || typeof k == "number")
      return ((h = h.get(y) || null), o(p, h, "" + k, P));
    if (typeof k == "object" && k !== null) {
      switch (k.$$typeof) {
        case Br:
          return (
            (h = h.get(k.key === null ? y : k.key) || null),
            s(p, h, k, P)
          );
        case ln:
          return (
            (h = h.get(k.key === null ? y : k.key) || null),
            c(p, h, k, P)
          );
        case pt:
          var j = k._init;
          return g(h, p, y, j(k._payload), P);
      }
      if (Zn(k) || Vn(k)) return ((h = h.get(y) || null), d(p, h, k, P, null));
      ea(p, k);
    }
    return null;
  }
  function v(h, p, y, k) {
    for (
      var P = null, j = null, _ = p, E = (p = 0), R = null;
      _ !== null && E < y.length;
      E++
    ) {
      _.index > E ? ((R = _), (_ = null)) : (R = _.sibling);
      var z = m(h, _, y[E], k);
      if (z === null) {
        _ === null && (_ = R);
        break;
      }
      (e && _ && z.alternate === null && t(h, _),
        (p = i(z, p, E)),
        j === null ? (P = z) : (j.sibling = z),
        (j = z),
        (_ = R));
    }
    if (E === y.length) return (n(h, _), F && Qt(h, E), P);
    if (_ === null) {
      for (; E < y.length; E++)
        ((_ = f(h, y[E], k)),
          _ !== null &&
            ((p = i(_, p, E)),
            j === null ? (P = _) : (j.sibling = _),
            (j = _)));
      return (F && Qt(h, E), P);
    }
    for (_ = r(h, _); E < y.length; E++)
      ((R = g(_, h, E, y[E], k)),
        R !== null &&
          (e && R.alternate !== null && _.delete(R.key === null ? E : R.key),
          (p = i(R, p, E)),
          j === null ? (P = R) : (j.sibling = R),
          (j = R)));
    return (
      e &&
        _.forEach(function (we) {
          return t(h, we);
        }),
      F && Qt(h, E),
      P
    );
  }
  function w(h, p, y, k) {
    var P = Vn(y);
    if (typeof P != "function") throw Error(C(150));
    if (((y = P.call(y)), y == null)) throw Error(C(151));
    for (
      var j = (P = null), _ = p, E = (p = 0), R = null, z = y.next();
      _ !== null && !z.done;
      E++, z = y.next()
    ) {
      _.index > E ? ((R = _), (_ = null)) : (R = _.sibling);
      var we = m(h, _, z.value, k);
      if (we === null) {
        _ === null && (_ = R);
        break;
      }
      (e && _ && we.alternate === null && t(h, _),
        (p = i(we, p, E)),
        j === null ? (P = we) : (j.sibling = we),
        (j = we),
        (_ = R));
    }
    if (z.done) return (n(h, _), F && Qt(h, E), P);
    if (_ === null) {
      for (; !z.done; E++, z = y.next())
        ((z = f(h, z.value, k)),
          z !== null &&
            ((p = i(z, p, E)),
            j === null ? (P = z) : (j.sibling = z),
            (j = z)));
      return (F && Qt(h, E), P);
    }
    for (_ = r(h, _); !z.done; E++, z = y.next())
      ((z = g(_, h, E, z.value, k)),
        z !== null &&
          (e && z.alternate !== null && _.delete(z.key === null ? E : z.key),
          (p = i(z, p, E)),
          j === null ? (P = z) : (j.sibling = z),
          (j = z)));
    return (
      e &&
        _.forEach(function (Qn) {
          return t(h, Qn);
        }),
      F && Qt(h, E),
      P
    );
  }
  function S(h, p, y, k) {
    if (
      (typeof y == "object" &&
        y !== null &&
        y.type === on &&
        y.key === null &&
        (y = y.props.children),
      typeof y == "object" && y !== null)
    ) {
      switch (y.$$typeof) {
        case Br:
          e: {
            for (var P = y.key, j = p; j !== null; ) {
              if (j.key === P) {
                if (((P = y.type), P === on)) {
                  if (j.tag === 7) {
                    (n(h, j.sibling),
                      (p = a(j, y.props.children)),
                      (p.return = h),
                      (h = p));
                    break e;
                  }
                } else if (
                  j.elementType === P ||
                  (typeof P == "object" &&
                    P !== null &&
                    P.$$typeof === pt &&
                    hu(P) === j.type)
                ) {
                  (n(h, j.sibling),
                    (p = a(j, y.props)),
                    (p.ref = Wn(h, j, y)),
                    (p.return = h),
                    (h = p));
                  break e;
                }
                n(h, j);
                break;
              } else t(h, j);
              j = j.sibling;
            }
            y.type === on
              ? ((p = $t(y.props.children, h.mode, k, y.key)),
                (p.return = h),
                (h = p))
              : ((k = wa(y.type, y.key, y.props, null, h.mode, k)),
                (k.ref = Wn(h, p, y)),
                (k.return = h),
                (h = k));
          }
          return l(h);
        case ln:
          e: {
            for (j = y.key; p !== null; ) {
              if (p.key === j)
                if (
                  p.tag === 4 &&
                  p.stateNode.containerInfo === y.containerInfo &&
                  p.stateNode.implementation === y.implementation
                ) {
                  (n(h, p.sibling),
                    (p = a(p, y.children || [])),
                    (p.return = h),
                    (h = p));
                  break e;
                } else {
                  n(h, p);
                  break;
                }
              else t(h, p);
              p = p.sibling;
            }
            ((p = rl(y, h.mode, k)), (p.return = h), (h = p));
          }
          return l(h);
        case pt:
          return ((j = y._init), S(h, p, j(y._payload), k));
      }
      if (Zn(y)) return v(h, p, y, k);
      if (Vn(y)) return w(h, p, y, k);
      ea(h, y);
    }
    return (typeof y == "string" && y !== "") || typeof y == "number"
      ? ((y = "" + y),
        p !== null && p.tag === 6
          ? (n(h, p.sibling), (p = a(p, y)), (p.return = h), (h = p))
          : (n(h, p), (p = nl(y, h.mode, k)), (p.return = h), (h = p)),
        l(h))
      : n(h, p);
  }
  return S;
}
var Tn = _d(!0),
  Td = _d(!1),
  ba = zt(null),
  Qa = null,
  mn = null,
  Wo = null;
function Ko() {
  Wo = mn = Qa = null;
}
function qo(e) {
  var t = ba.current;
  (Q(ba), (e._currentValue = t));
}
function $l(e, t, n) {
  for (; e !== null; ) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Sn(e, t) {
  ((Qa = e),
    (Wo = mn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (ye = !0), (e.firstContext = null)));
}
function Le(e) {
  var t = e._currentValue;
  if (Wo !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), mn === null)) {
      if (Qa === null) throw Error(C(308));
      ((mn = e), (Qa.dependencies = { lanes: 0, firstContext: e }));
    } else mn = mn.next = e;
  return t;
}
var Ut = null;
function Go(e) {
  Ut === null ? (Ut = [e]) : Ut.push(e);
}
function Nd(e, t, n, r) {
  var a = t.interleaved;
  return (
    a === null ? ((n.next = n), Go(t)) : ((n.next = a.next), (a.next = n)),
    (t.interleaved = n),
    ot(e, r)
  );
}
function ot(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; )
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var ht = !1;
function Zo(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Rd(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function at(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Ct(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), D & 2)) {
    var a = r.pending;
    return (
      a === null ? (t.next = t) : ((t.next = a.next), (a.next = t)),
      (r.pending = t),
      ot(e, n)
    );
  }
  return (
    (a = r.interleaved),
    a === null ? ((t.next = t), Go(r)) : ((t.next = a.next), (a.next = t)),
    (r.interleaved = t),
    ot(e, n)
  );
}
function ha(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Do(e, n));
  }
}
function mu(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var a = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var l = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (i === null ? (a = i = l) : (i = i.next = l), (n = n.next));
      } while (n !== null);
      i === null ? (a = i = t) : (i = i.next = t);
    } else a = i = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: a,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function Fa(e, t, n, r) {
  var a = e.updateQueue;
  ht = !1;
  var i = a.firstBaseUpdate,
    l = a.lastBaseUpdate,
    o = a.shared.pending;
  if (o !== null) {
    a.shared.pending = null;
    var s = o,
      c = s.next;
    ((s.next = null), l === null ? (i = c) : (l.next = c), (l = s));
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (o = d.lastBaseUpdate),
      o !== l &&
        (o === null ? (d.firstBaseUpdate = c) : (o.next = c),
        (d.lastBaseUpdate = s)));
  }
  if (i !== null) {
    var f = a.baseState;
    ((l = 0), (d = c = s = null), (o = i));
    do {
      var m = o.lane,
        g = o.eventTime;
      if ((r & m) === m) {
        d !== null &&
          (d = d.next =
            {
              eventTime: g,
              lane: 0,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null,
            });
        e: {
          var v = e,
            w = o;
          switch (((m = t), (g = n), w.tag)) {
            case 1:
              if (((v = w.payload), typeof v == "function")) {
                f = v.call(g, f, m);
                break e;
              }
              f = v;
              break e;
            case 3:
              v.flags = (v.flags & -65537) | 128;
            case 0:
              if (
                ((v = w.payload),
                (m = typeof v == "function" ? v.call(g, f, m) : v),
                m == null)
              )
                break e;
              f = B({}, f, m);
              break e;
            case 2:
              ht = !0;
          }
        }
        o.callback !== null &&
          o.lane !== 0 &&
          ((e.flags |= 64),
          (m = a.effects),
          m === null ? (a.effects = [o]) : m.push(o));
      } else
        ((g = {
          eventTime: g,
          lane: m,
          tag: o.tag,
          payload: o.payload,
          callback: o.callback,
          next: null,
        }),
          d === null ? ((c = d = g), (s = f)) : (d = d.next = g),
          (l |= m));
      if (((o = o.next), o === null)) {
        if (((o = a.shared.pending), o === null)) break;
        ((m = o),
          (o = m.next),
          (m.next = null),
          (a.lastBaseUpdate = m),
          (a.shared.pending = null));
      }
    } while (!0);
    if (
      (d === null && (s = f),
      (a.baseState = s),
      (a.firstBaseUpdate = c),
      (a.lastBaseUpdate = d),
      (t = a.shared.interleaved),
      t !== null)
    ) {
      a = t;
      do ((l |= a.lane), (a = a.next));
      while (a !== t);
    } else i === null && (a.shared.lanes = 0);
    ((Gt |= l), (e.lanes = l), (e.memoizedState = f));
  }
}
function yu(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        a = r.callback;
      if (a !== null) {
        if (((r.callback = null), (r = n), typeof a != "function"))
          throw Error(C(191, a));
        a.call(r);
      }
    }
}
var Or = {},
  Ze = zt(Or),
  Sr = zt(Or),
  Pr = zt(Or);
function Bt(e) {
  if (e === Or) throw Error(C(174));
  return e;
}
function Jo(e, t) {
  switch ((O(Pr, t), O(Sr, e), O(Ze, Or), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : jl(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = jl(t, e)));
  }
  (Q(Ze), O(Ze, t));
}
function Nn() {
  (Q(Ze), Q(Sr), Q(Pr));
}
function Id(e) {
  Bt(Pr.current);
  var t = Bt(Ze.current),
    n = jl(t, e.type);
  t !== n && (O(Sr, e), O(Ze, n));
}
function Yo(e) {
  Sr.current === e && (Q(Ze), Q(Sr));
}
var V = zt(0);
function Va(e) {
  for (var t = e; t !== null; ) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null; ) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Zi = [];
function Xo() {
  for (var e = 0; e < Zi.length; e++)
    Zi[e]._workInProgressVersionPrimary = null;
  Zi.length = 0;
}
var ma = ct.ReactCurrentDispatcher,
  Ji = ct.ReactCurrentBatchConfig,
  qt = 0,
  U = null,
  Z = null,
  X = null,
  Ua = !1,
  ir = !1,
  Cr = 0,
  mm = 0;
function ie() {
  throw Error(C(321));
}
function es(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!He(e[n], t[n])) return !1;
  return !0;
}
function ts(e, t, n, r, a, i) {
  if (
    ((qt = i),
    (U = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (ma.current = e === null || e.memoizedState === null ? km : wm),
    (e = n(r, a)),
    ir)
  ) {
    i = 0;
    do {
      if (((ir = !1), (Cr = 0), 25 <= i)) throw Error(C(301));
      ((i += 1),
        (X = Z = null),
        (t.updateQueue = null),
        (ma.current = xm),
        (e = n(r, a)));
    } while (ir);
  }
  if (
    ((ma.current = Ba),
    (t = Z !== null && Z.next !== null),
    (qt = 0),
    (X = Z = U = null),
    (Ua = !1),
    t)
  )
    throw Error(C(300));
  return e;
}
function ns() {
  var e = Cr !== 0;
  return ((Cr = 0), e);
}
function Ke() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (X === null ? (U.memoizedState = X = e) : (X = X.next = e), X);
}
function De() {
  if (Z === null) {
    var e = U.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = Z.next;
  var t = X === null ? U.memoizedState : X.next;
  if (t !== null) ((X = t), (Z = e));
  else {
    if (e === null) throw Error(C(310));
    ((Z = e),
      (e = {
        memoizedState: Z.memoizedState,
        baseState: Z.baseState,
        baseQueue: Z.baseQueue,
        queue: Z.queue,
        next: null,
      }),
      X === null ? (U.memoizedState = X = e) : (X = X.next = e));
  }
  return X;
}
function jr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Yi(e) {
  var t = De(),
    n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = Z,
    a = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (a !== null) {
      var l = a.next;
      ((a.next = i.next), (i.next = l));
    }
    ((r.baseQueue = a = i), (n.pending = null));
  }
  if (a !== null) {
    ((i = a.next), (r = r.baseState));
    var o = (l = null),
      s = null,
      c = i;
    do {
      var d = c.lane;
      if ((qt & d) === d)
        (s !== null &&
          (s = s.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
      else {
        var f = {
          lane: d,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        (s === null ? ((o = s = f), (l = r)) : (s = s.next = f),
          (U.lanes |= d),
          (Gt |= d));
      }
      c = c.next;
    } while (c !== null && c !== i);
    (s === null ? (l = r) : (s.next = o),
      He(r, t.memoizedState) || (ye = !0),
      (t.memoizedState = r),
      (t.baseState = l),
      (t.baseQueue = s),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    a = e;
    do ((i = a.lane), (U.lanes |= i), (Gt |= i), (a = a.next));
    while (a !== e);
  } else a === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Xi(e) {
  var t = De(),
    n = t.queue;
  if (n === null) throw Error(C(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    a = n.pending,
    i = t.memoizedState;
  if (a !== null) {
    n.pending = null;
    var l = (a = a.next);
    do ((i = e(i, l.action)), (l = l.next));
    while (l !== a);
    (He(i, t.memoizedState) || (ye = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i));
  }
  return [i, r];
}
function Md() {}
function zd(e, t) {
  var n = U,
    r = De(),
    a = t(),
    i = !He(r.memoizedState, a);
  if (
    (i && ((r.memoizedState = a), (ye = !0)),
    (r = r.queue),
    rs(Ad.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (X !== null && X.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Er(9, Dd.bind(null, n, r, a, t), void 0, null),
      ee === null)
    )
      throw Error(C(349));
    qt & 30 || Ld(n, t, a);
  }
  return a;
}
function Ld(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = U.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (U.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Dd(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), Od(t) && bd(e));
}
function Ad(e, t, n) {
  return n(function () {
    Od(t) && bd(e);
  });
}
function Od(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !He(e, n);
  } catch {
    return !0;
  }
}
function bd(e) {
  var t = ot(e, 1);
  t !== null && Be(t, e, 1, -1);
}
function gu(e) {
  var t = Ke();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: jr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = vm.bind(null, U, e)),
    [t.memoizedState, e]
  );
}
function Er(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = U.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (U.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function Qd() {
  return De().memoizedState;
}
function ya(e, t, n, r) {
  var a = Ke();
  ((U.flags |= e),
    (a.memoizedState = Er(1 | t, n, void 0, r === void 0 ? null : r)));
}
function di(e, t, n, r) {
  var a = De();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (Z !== null) {
    var l = Z.memoizedState;
    if (((i = l.destroy), r !== null && es(r, l.deps))) {
      a.memoizedState = Er(t, n, i, r);
      return;
    }
  }
  ((U.flags |= e), (a.memoizedState = Er(1 | t, n, i, r)));
}
function vu(e, t) {
  return ya(8390656, 8, e, t);
}
function rs(e, t) {
  return di(2048, 8, e, t);
}
function Fd(e, t) {
  return di(4, 2, e, t);
}
function Vd(e, t) {
  return di(4, 4, e, t);
}
function Ud(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Bd(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    di(4, 4, Ud.bind(null, t, e), n)
  );
}
function as() {}
function Hd(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && es(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function $d(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && es(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Wd(e, t, n) {
  return qt & 21
    ? (He(n, t) || ((n = Jc()), (U.lanes |= n), (Gt |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (ye = !0)), (e.memoizedState = n));
}
function ym(e, t) {
  var n = A;
  ((A = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = Ji.transition;
  Ji.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((A = n), (Ji.transition = r));
  }
}
function Kd() {
  return De().memoizedState;
}
function gm(e, t, n) {
  var r = Et(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    qd(e))
  )
    Gd(t, n);
  else if (((n = Nd(e, t, n, r)), n !== null)) {
    var a = de();
    (Be(n, e, r, a), Zd(n, t, r));
  }
}
function vm(e, t, n) {
  var r = Et(e),
    a = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (qd(e)) Gd(t, a);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = t.lastRenderedReducer), i !== null)
    )
      try {
        var l = t.lastRenderedState,
          o = i(l, n);
        if (((a.hasEagerState = !0), (a.eagerState = o), He(o, l))) {
          var s = t.interleaved;
          (s === null
            ? ((a.next = a), Go(t))
            : ((a.next = s.next), (s.next = a)),
            (t.interleaved = a));
          return;
        }
      } catch {
      } finally {
      }
    ((n = Nd(e, t, a, r)),
      n !== null && ((a = de()), Be(n, e, r, a), Zd(n, t, r)));
  }
}
function qd(e) {
  var t = e.alternate;
  return e === U || (t !== null && t === U);
}
function Gd(e, t) {
  ir = Ua = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function Zd(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Do(e, n));
  }
}
var Ba = {
    readContext: Le,
    useCallback: ie,
    useContext: ie,
    useEffect: ie,
    useImperativeHandle: ie,
    useInsertionEffect: ie,
    useLayoutEffect: ie,
    useMemo: ie,
    useReducer: ie,
    useRef: ie,
    useState: ie,
    useDebugValue: ie,
    useDeferredValue: ie,
    useTransition: ie,
    useMutableSource: ie,
    useSyncExternalStore: ie,
    useId: ie,
    unstable_isNewReconciler: !1,
  },
  km = {
    readContext: Le,
    useCallback: function (e, t) {
      return ((Ke().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Le,
    useEffect: vu,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        ya(4194308, 4, Ud.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return ya(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return ya(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Ke();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = Ke();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = gm.bind(null, U, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Ke();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: gu,
    useDebugValue: as,
    useDeferredValue: function (e) {
      return (Ke().memoizedState = e);
    },
    useTransition: function () {
      var e = gu(!1),
        t = e[0];
      return ((e = ym.bind(null, e[1])), (Ke().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = U,
        a = Ke();
      if (F) {
        if (n === void 0) throw Error(C(407));
        n = n();
      } else {
        if (((n = t()), ee === null)) throw Error(C(349));
        qt & 30 || Ld(r, t, n);
      }
      a.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (a.queue = i),
        vu(Ad.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        Er(9, Dd.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Ke(),
        t = ee.identifierPrefix;
      if (F) {
        var n = rt,
          r = nt;
        ((n = (r & ~(1 << (32 - Ue(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Cr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = mm++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  wm = {
    readContext: Le,
    useCallback: Hd,
    useContext: Le,
    useEffect: rs,
    useImperativeHandle: Bd,
    useInsertionEffect: Fd,
    useLayoutEffect: Vd,
    useMemo: $d,
    useReducer: Yi,
    useRef: Qd,
    useState: function () {
      return Yi(jr);
    },
    useDebugValue: as,
    useDeferredValue: function (e) {
      var t = De();
      return Wd(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = Yi(jr)[0],
        t = De().memoizedState;
      return [e, t];
    },
    useMutableSource: Md,
    useSyncExternalStore: zd,
    useId: Kd,
    unstable_isNewReconciler: !1,
  },
  xm = {
    readContext: Le,
    useCallback: Hd,
    useContext: Le,
    useEffect: rs,
    useImperativeHandle: Bd,
    useInsertionEffect: Fd,
    useLayoutEffect: Vd,
    useMemo: $d,
    useReducer: Xi,
    useRef: Qd,
    useState: function () {
      return Xi(jr);
    },
    useDebugValue: as,
    useDeferredValue: function (e) {
      var t = De();
      return Z === null ? (t.memoizedState = e) : Wd(t, Z.memoizedState, e);
    },
    useTransition: function () {
      var e = Xi(jr)[0],
        t = De().memoizedState;
      return [e, t];
    },
    useMutableSource: Md,
    useSyncExternalStore: zd,
    useId: Kd,
    unstable_isNewReconciler: !1,
  };
function be(e, t) {
  if (e && e.defaultProps) {
    ((t = B({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Wl(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : B({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var fi = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Xt(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = de(),
      a = Et(e),
      i = at(r, a);
    ((i.payload = t),
      n != null && (i.callback = n),
      (t = Ct(e, i, a)),
      t !== null && (Be(t, e, a, r), ha(t, e, a)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = de(),
      a = Et(e),
      i = at(r, a);
    ((i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = Ct(e, i, a)),
      t !== null && (Be(t, e, a, r), ha(t, e, a)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = de(),
      r = Et(e),
      a = at(n, r);
    ((a.tag = 2),
      t != null && (a.callback = t),
      (t = Ct(e, a, r)),
      t !== null && (Be(t, e, r, n), ha(t, e, r)));
  },
};
function ku(e, t, n, r, a, i, l) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, l)
      : t.prototype && t.prototype.isPureReactComponent
        ? !vr(n, r) || !vr(a, i)
        : !0
  );
}
function Jd(e, t, n) {
  var r = !1,
    a = Rt,
    i = t.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = Le(i))
      : ((a = ve(t) ? Wt : se.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? En(e, a) : Rt)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = fi),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = a),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function wu(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && fi.enqueueReplaceState(t, t.state, null));
}
function Kl(e, t, n, r) {
  var a = e.stateNode;
  ((a.props = n), (a.state = e.memoizedState), (a.refs = {}), Zo(e));
  var i = t.contextType;
  (typeof i == "object" && i !== null
    ? (a.context = Le(i))
    : ((i = ve(t) ? Wt : se.current), (a.context = En(e, i))),
    (a.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == "function" && (Wl(e, t, i, n), (a.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof a.getSnapshotBeforeUpdate == "function" ||
      (typeof a.UNSAFE_componentWillMount != "function" &&
        typeof a.componentWillMount != "function") ||
      ((t = a.state),
      typeof a.componentWillMount == "function" && a.componentWillMount(),
      typeof a.UNSAFE_componentWillMount == "function" &&
        a.UNSAFE_componentWillMount(),
      t !== a.state && fi.enqueueReplaceState(a, a.state, null),
      Fa(e, n, a, r),
      (a.state = e.memoizedState)),
    typeof a.componentDidMount == "function" && (e.flags |= 4194308));
}
function Rn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += Gp(r)), (r = r.return));
    while (r);
    var a = n;
  } catch (i) {
    a =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: a, digest: null };
}
function el(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ql(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Sm = typeof WeakMap == "function" ? WeakMap : Map;
function Yd(e, t, n) {
  ((n = at(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      ($a || (($a = !0), (ao = r)), ql(e, t));
    }),
    n
  );
}
function Xd(e, t, n) {
  ((n = at(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var a = t.value;
    ((n.payload = function () {
      return r(a);
    }),
      (n.callback = function () {
        ql(e, t);
      }));
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        (ql(e, t),
          typeof r != "function" &&
            (jt === null ? (jt = new Set([this])) : jt.add(this)));
        var l = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: l !== null ? l : "",
        });
      }),
    n
  );
}
function xu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Sm();
    var a = new Set();
    r.set(t, a);
  } else ((a = r.get(t)), a === void 0 && ((a = new Set()), r.set(t, a)));
  a.has(n) || (a.add(n), (e = Am.bind(null, e, t, n)), t.then(e, e));
}
function Su(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Pu(e, t, n, r, a) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = a), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = at(-1, 1)), (t.tag = 2), Ct(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Pm = ct.ReactCurrentOwner,
  ye = !1;
function ce(e, t, n, r) {
  t.child = e === null ? Td(t, null, n, r) : Tn(t, e.child, n, r);
}
function Cu(e, t, n, r, a) {
  n = n.render;
  var i = t.ref;
  return (
    Sn(t, a),
    (r = ts(e, t, n, r, i, a)),
    (n = ns()),
    e !== null && !ye
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~a),
        st(e, t, a))
      : (F && n && Bo(t), (t.flags |= 1), ce(e, t, r, a), t.child)
  );
}
function ju(e, t, n, r, a) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" &&
      !fs(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), ef(e, t, i, r, a))
      : ((e = wa(n.type, null, r, t, t.mode, a)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((i = e.child), !(e.lanes & a))) {
    var l = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : vr), n(l, r) && e.ref === t.ref)
    )
      return st(e, t, a);
  }
  return (
    (t.flags |= 1),
    (e = _t(i, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function ef(e, t, n, r, a) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (vr(i, r) && e.ref === t.ref)
      if (((ye = !1), (t.pendingProps = r = i), (e.lanes & a) !== 0))
        e.flags & 131072 && (ye = !0);
      else return ((t.lanes = e.lanes), st(e, t, a));
  }
  return Gl(e, t, n, r, a);
}
function tf(e, t, n) {
  var r = t.pendingProps,
    a = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        O(gn, xe),
        (xe |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          O(gn, xe),
          (xe |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        O(gn, xe),
        (xe |= r));
    }
  else
    (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      O(gn, xe),
      (xe |= r));
  return (ce(e, t, a, n), t.child);
}
function nf(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Gl(e, t, n, r, a) {
  var i = ve(n) ? Wt : se.current;
  return (
    (i = En(t, i)),
    Sn(t, a),
    (n = ts(e, t, n, r, i, a)),
    (r = ns()),
    e !== null && !ye
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~a),
        st(e, t, a))
      : (F && r && Bo(t), (t.flags |= 1), ce(e, t, n, a), t.child)
  );
}
function Eu(e, t, n, r, a) {
  if (ve(n)) {
    var i = !0;
    Da(t);
  } else i = !1;
  if ((Sn(t, a), t.stateNode === null))
    (ga(e, t), Jd(t, n, r), Kl(t, n, r, a), (r = !0));
  else if (e === null) {
    var l = t.stateNode,
      o = t.memoizedProps;
    l.props = o;
    var s = l.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Le(c))
      : ((c = ve(n) ? Wt : se.current), (c = En(t, c)));
    var d = n.getDerivedStateFromProps,
      f =
        typeof d == "function" ||
        typeof l.getSnapshotBeforeUpdate == "function";
    (f ||
      (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
        typeof l.componentWillReceiveProps != "function") ||
      ((o !== r || s !== c) && wu(t, l, r, c)),
      (ht = !1));
    var m = t.memoizedState;
    ((l.state = m),
      Fa(t, r, l, a),
      (s = t.memoizedState),
      o !== r || m !== s || ge.current || ht
        ? (typeof d == "function" && (Wl(t, n, d, r), (s = t.memoizedState)),
          (o = ht || ku(t, n, o, r, m, s, c))
            ? (f ||
                (typeof l.UNSAFE_componentWillMount != "function" &&
                  typeof l.componentWillMount != "function") ||
                (typeof l.componentWillMount == "function" &&
                  l.componentWillMount(),
                typeof l.UNSAFE_componentWillMount == "function" &&
                  l.UNSAFE_componentWillMount()),
              typeof l.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = s)),
          (l.props = r),
          (l.state = s),
          (l.context = c),
          (r = o))
        : (typeof l.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((l = t.stateNode),
      Rd(e, t),
      (o = t.memoizedProps),
      (c = t.type === t.elementType ? o : be(t.type, o)),
      (l.props = c),
      (f = t.pendingProps),
      (m = l.context),
      (s = n.contextType),
      typeof s == "object" && s !== null
        ? (s = Le(s))
        : ((s = ve(n) ? Wt : se.current), (s = En(t, s))));
    var g = n.getDerivedStateFromProps;
    ((d =
      typeof g == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function") ||
      (typeof l.UNSAFE_componentWillReceiveProps != "function" &&
        typeof l.componentWillReceiveProps != "function") ||
      ((o !== f || m !== s) && wu(t, l, r, s)),
      (ht = !1),
      (m = t.memoizedState),
      (l.state = m),
      Fa(t, r, l, a));
    var v = t.memoizedState;
    o !== f || m !== v || ge.current || ht
      ? (typeof g == "function" && (Wl(t, n, g, r), (v = t.memoizedState)),
        (c = ht || ku(t, n, c, r, m, v, s) || !1)
          ? (d ||
              (typeof l.UNSAFE_componentWillUpdate != "function" &&
                typeof l.componentWillUpdate != "function") ||
              (typeof l.componentWillUpdate == "function" &&
                l.componentWillUpdate(r, v, s),
              typeof l.UNSAFE_componentWillUpdate == "function" &&
                l.UNSAFE_componentWillUpdate(r, v, s)),
            typeof l.componentDidUpdate == "function" && (t.flags |= 4),
            typeof l.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof l.componentDidUpdate != "function" ||
              (o === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 4),
            typeof l.getSnapshotBeforeUpdate != "function" ||
              (o === e.memoizedProps && m === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = v)),
        (l.props = r),
        (l.state = v),
        (l.context = s),
        (r = c))
      : (typeof l.componentDidUpdate != "function" ||
          (o === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 4),
        typeof l.getSnapshotBeforeUpdate != "function" ||
          (o === e.memoizedProps && m === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Zl(e, t, n, r, i, a);
}
function Zl(e, t, n, r, a, i) {
  nf(e, t);
  var l = (t.flags & 128) !== 0;
  if (!r && !l) return (a && du(t, n, !1), st(e, t, i));
  ((r = t.stateNode), (Pm.current = t));
  var o =
    l && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && l
      ? ((t.child = Tn(t, e.child, null, i)), (t.child = Tn(t, null, o, i)))
      : ce(e, t, o, i),
    (t.memoizedState = r.state),
    a && du(t, n, !0),
    t.child
  );
}
function rf(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? cu(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && cu(e, t.context, !1),
    Jo(e, t.containerInfo));
}
function _u(e, t, n, r, a) {
  return (_n(), $o(a), (t.flags |= 256), ce(e, t, n, r), t.child);
}
var Jl = { dehydrated: null, treeContext: null, retryLane: 0 };
function Yl(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function af(e, t, n) {
  var r = t.pendingProps,
    a = V.current,
    i = !1,
    l = (t.flags & 128) !== 0,
    o;
  if (
    ((o = l) ||
      (o = e !== null && e.memoizedState === null ? !1 : (a & 2) !== 0),
    o
      ? ((i = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (a |= 1),
    O(V, a & 1),
    e === null)
  )
    return (
      Hl(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((l = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (l = { mode: "hidden", children: l }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = l))
                : (i = mi(l, r, 0, null)),
              (e = $t(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = Yl(n)),
              (t.memoizedState = Jl),
              e)
            : is(t, l))
    );
  if (((a = e.memoizedState), a !== null && ((o = a.dehydrated), o !== null)))
    return Cm(e, t, l, r, o, a, n);
  if (i) {
    ((i = r.fallback), (l = t.mode), (a = e.child), (o = a.sibling));
    var s = { mode: "hidden", children: r.children };
    return (
      !(l & 1) && t.child !== a
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = s),
          (t.deletions = null))
        : ((r = _t(a, s)), (r.subtreeFlags = a.subtreeFlags & 14680064)),
      o !== null ? (i = _t(o, i)) : ((i = $t(i, l, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (l = e.child.memoizedState),
      (l =
        l === null
          ? Yl(n)
          : {
              baseLanes: l.baseLanes | n,
              cachePool: null,
              transitions: l.transitions,
            }),
      (i.memoizedState = l),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = Jl),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = _t(i, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function is(e, t) {
  return (
    (t = mi({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function ta(e, t, n, r) {
  return (
    r !== null && $o(r),
    Tn(t, e.child, null, n),
    (e = is(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Cm(e, t, n, r, a, i, l) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = el(Error(C(422)))), ta(e, t, l, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((i = r.fallback),
          (a = t.mode),
          (r = mi({ mode: "visible", children: r.children }, a, 0, null)),
          (i = $t(i, a, l, null)),
          (i.flags |= 2),
          (r.return = t),
          (i.return = t),
          (r.sibling = i),
          (t.child = r),
          t.mode & 1 && Tn(t, e.child, null, l),
          (t.child.memoizedState = Yl(l)),
          (t.memoizedState = Jl),
          i);
  if (!(t.mode & 1)) return ta(e, t, l, null);
  if (a.data === "$!") {
    if (((r = a.nextSibling && a.nextSibling.dataset), r)) var o = r.dgst;
    return (
      (r = o),
      (i = Error(C(419))),
      (r = el(i, r, void 0)),
      ta(e, t, l, r)
    );
  }
  if (((o = (l & e.childLanes) !== 0), ye || o)) {
    if (((r = ee), r !== null)) {
      switch (l & -l) {
        case 4:
          a = 2;
          break;
        case 16:
          a = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          a = 32;
          break;
        case 536870912:
          a = 268435456;
          break;
        default:
          a = 0;
      }
      ((a = a & (r.suspendedLanes | l) ? 0 : a),
        a !== 0 &&
          a !== i.retryLane &&
          ((i.retryLane = a), ot(e, a), Be(r, e, a, -1)));
    }
    return (ds(), (r = el(Error(C(421)))), ta(e, t, l, r));
  }
  return a.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = Om.bind(null, e)),
      (a._reactRetry = t),
      null)
    : ((e = i.treeContext),
      (Se = Pt(a.nextSibling)),
      (Ce = t),
      (F = !0),
      (Fe = null),
      e !== null &&
        ((Re[Ie++] = nt),
        (Re[Ie++] = rt),
        (Re[Ie++] = Kt),
        (nt = e.id),
        (rt = e.overflow),
        (Kt = t)),
      (t = is(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Tu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), $l(e.return, t, n));
}
function tl(e, t, n, r, a) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: a,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = a));
}
function lf(e, t, n) {
  var r = t.pendingProps,
    a = r.revealOrder,
    i = r.tail;
  if ((ce(e, t, r.children, n), (r = V.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && Tu(e, n, t);
        else if (e.tag === 19) Tu(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((O(V, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (a) {
      case "forwards":
        for (n = t.child, a = null; n !== null; )
          ((e = n.alternate),
            e !== null && Va(e) === null && (a = n),
            (n = n.sibling));
        ((n = a),
          n === null
            ? ((a = t.child), (t.child = null))
            : ((a = n.sibling), (n.sibling = null)),
          tl(t, !1, a, n, i));
        break;
      case "backwards":
        for (n = null, a = t.child, t.child = null; a !== null; ) {
          if (((e = a.alternate), e !== null && Va(e) === null)) {
            t.child = a;
            break;
          }
          ((e = a.sibling), (a.sibling = n), (n = a), (a = e));
        }
        tl(t, !0, n, null, i);
        break;
      case "together":
        tl(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function ga(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function st(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Gt |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(C(153));
  if (t.child !== null) {
    for (
      e = t.child, n = _t(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = _t(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function jm(e, t, n) {
  switch (t.tag) {
    case 3:
      (rf(t), _n());
      break;
    case 5:
      Id(t);
      break;
    case 1:
      ve(t.type) && Da(t);
      break;
    case 4:
      Jo(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        a = t.memoizedProps.value;
      (O(ba, r._currentValue), (r._currentValue = a));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (O(V, V.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? af(e, t, n)
            : (O(V, V.current & 1),
              (e = st(e, t, n)),
              e !== null ? e.sibling : null);
      O(V, V.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return lf(e, t, n);
        t.flags |= 128;
      }
      if (
        ((a = t.memoizedState),
        a !== null &&
          ((a.rendering = null), (a.tail = null), (a.lastEffect = null)),
        O(V, V.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), tf(e, t, n));
  }
  return st(e, t, n);
}
var of, Xl, sf, uf;
of = function (e, t) {
  for (var n = t.child; n !== null; ) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null; ) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
Xl = function () {};
sf = function (e, t, n, r) {
  var a = e.memoizedProps;
  if (a !== r) {
    ((e = t.stateNode), Bt(Ze.current));
    var i = null;
    switch (n) {
      case "input":
        ((a = xl(e, a)), (r = xl(e, r)), (i = []));
        break;
      case "select":
        ((a = B({}, a, { value: void 0 })),
          (r = B({}, r, { value: void 0 })),
          (i = []));
        break;
      case "textarea":
        ((a = Cl(e, a)), (r = Cl(e, r)), (i = []));
        break;
      default:
        typeof a.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = za);
    }
    El(n, r);
    var l;
    n = null;
    for (c in a)
      if (!r.hasOwnProperty(c) && a.hasOwnProperty(c) && a[c] != null)
        if (c === "style") {
          var o = a[c];
          for (l in o) o.hasOwnProperty(l) && (n || (n = {}), (n[l] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (dr.hasOwnProperty(c)
              ? i || (i = [])
              : (i = i || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (
        ((o = a != null ? a[c] : void 0),
        r.hasOwnProperty(c) && s !== o && (s != null || o != null))
      )
        if (c === "style")
          if (o) {
            for (l in o)
              !o.hasOwnProperty(l) ||
                (s && s.hasOwnProperty(l)) ||
                (n || (n = {}), (n[l] = ""));
            for (l in s)
              s.hasOwnProperty(l) &&
                o[l] !== s[l] &&
                (n || (n = {}), (n[l] = s[l]));
          } else (n || (i || (i = []), i.push(c, n)), (n = s));
        else
          c === "dangerouslySetInnerHTML"
            ? ((s = s ? s.__html : void 0),
              (o = o ? o.__html : void 0),
              s != null && o !== s && (i = i || []).push(c, s))
            : c === "children"
              ? (typeof s != "string" && typeof s != "number") ||
                (i = i || []).push(c, "" + s)
              : c !== "suppressContentEditableWarning" &&
                c !== "suppressHydrationWarning" &&
                (dr.hasOwnProperty(c)
                  ? (s != null && c === "onScroll" && b("scroll", e),
                    i || o === s || (i = []))
                  : (i = i || []).push(c, s));
    }
    n && (i = i || []).push("style", n);
    var c = i;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
uf = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Kn(e, t) {
  if (!F)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; )
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; )
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function le(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var a = e.child; a !== null; )
      ((n |= a.lanes | a.childLanes),
        (r |= a.subtreeFlags & 14680064),
        (r |= a.flags & 14680064),
        (a.return = e),
        (a = a.sibling));
  else
    for (a = e.child; a !== null; )
      ((n |= a.lanes | a.childLanes),
        (r |= a.subtreeFlags),
        (r |= a.flags),
        (a.return = e),
        (a = a.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Em(e, t, n) {
  var r = t.pendingProps;
  switch ((Ho(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (le(t), null);
    case 1:
      return (ve(t.type) && La(), le(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Nn(),
        Q(ge),
        Q(se),
        Xo(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Xr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), Fe !== null && (oo(Fe), (Fe = null)))),
        Xl(e, t),
        le(t),
        null
      );
    case 5:
      Yo(t);
      var a = Bt(Pr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (sf(e, t, n, r, a),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(C(166));
          return (le(t), null);
        }
        if (((e = Bt(Ze.current)), Xr(t))) {
          ((r = t.stateNode), (n = t.type));
          var i = t.memoizedProps;
          switch (((r[qe] = t), (r[xr] = i), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (b("cancel", r), b("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              b("load", r);
              break;
            case "video":
            case "audio":
              for (a = 0; a < Yn.length; a++) b(Yn[a], r);
              break;
            case "source":
              b("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (b("error", r), b("load", r));
              break;
            case "details":
              b("toggle", r);
              break;
            case "input":
              (Os(r, i), b("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!i.multiple }),
                b("invalid", r));
              break;
            case "textarea":
              (Qs(r, i), b("invalid", r));
          }
          (El(n, i), (a = null));
          for (var l in i)
            if (i.hasOwnProperty(l)) {
              var o = i[l];
              l === "children"
                ? typeof o == "string"
                  ? r.textContent !== o &&
                    (i.suppressHydrationWarning !== !0 &&
                      Yr(r.textContent, o, e),
                    (a = ["children", o]))
                  : typeof o == "number" &&
                    r.textContent !== "" + o &&
                    (i.suppressHydrationWarning !== !0 &&
                      Yr(r.textContent, o, e),
                    (a = ["children", "" + o]))
                : dr.hasOwnProperty(l) &&
                  o != null &&
                  l === "onScroll" &&
                  b("scroll", r);
            }
          switch (n) {
            case "input":
              (Hr(r), bs(r, i, !0));
              break;
            case "textarea":
              (Hr(r), Fs(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = za);
          }
          ((r = a), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((l = a.nodeType === 9 ? a : a.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Ac(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = l.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = l.createElement(n, { is: r.is }))
                  : ((e = l.createElement(n)),
                    n === "select" &&
                      ((l = e),
                      r.multiple
                        ? (l.multiple = !0)
                        : r.size && (l.size = r.size)))
              : (e = l.createElementNS(e, n)),
            (e[qe] = t),
            (e[xr] = r),
            of(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((l = _l(n, r)), n)) {
              case "dialog":
                (b("cancel", e), b("close", e), (a = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (b("load", e), (a = r));
                break;
              case "video":
              case "audio":
                for (a = 0; a < Yn.length; a++) b(Yn[a], e);
                a = r;
                break;
              case "source":
                (b("error", e), (a = r));
                break;
              case "img":
              case "image":
              case "link":
                (b("error", e), b("load", e), (a = r));
                break;
              case "details":
                (b("toggle", e), (a = r));
                break;
              case "input":
                (Os(e, r), (a = xl(e, r)), b("invalid", e));
                break;
              case "option":
                a = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (a = B({}, r, { value: void 0 })),
                  b("invalid", e));
                break;
              case "textarea":
                (Qs(e, r), (a = Cl(e, r)), b("invalid", e));
                break;
              default:
                a = r;
            }
            (El(n, a), (o = a));
            for (i in o)
              if (o.hasOwnProperty(i)) {
                var s = o[i];
                i === "style"
                  ? Qc(e, s)
                  : i === "dangerouslySetInnerHTML"
                    ? ((s = s ? s.__html : void 0), s != null && Oc(e, s))
                    : i === "children"
                      ? typeof s == "string"
                        ? (n !== "textarea" || s !== "") && fr(e, s)
                        : typeof s == "number" && fr(e, "" + s)
                      : i !== "suppressContentEditableWarning" &&
                        i !== "suppressHydrationWarning" &&
                        i !== "autoFocus" &&
                        (dr.hasOwnProperty(i)
                          ? s != null && i === "onScroll" && b("scroll", e)
                          : s != null && No(e, i, s, l));
              }
            switch (n) {
              case "input":
                (Hr(e), bs(e, r, !1));
                break;
              case "textarea":
                (Hr(e), Fs(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Nt(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? vn(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      vn(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof a.onClick == "function" && (e.onclick = za);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (le(t), null);
    case 6:
      if (e && t.stateNode != null) uf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(C(166));
        if (((n = Bt(Pr.current)), Bt(Ze.current), Xr(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[qe] = t),
            (i = r.nodeValue !== n) && ((e = Ce), e !== null))
          )
            switch (e.tag) {
              case 3:
                Yr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Yr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[qe] = t),
            (t.stateNode = r));
      }
      return (le(t), null);
    case 13:
      if (
        (Q(V),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (F && Se !== null && t.mode & 1 && !(t.flags & 128))
          (Ed(), _n(), (t.flags |= 98560), (i = !1));
        else if (((i = Xr(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(C(318));
            if (
              ((i = t.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(C(317));
            i[qe] = t;
          } else
            (_n(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (le(t), (i = !1));
        } else (Fe !== null && (oo(Fe), (Fe = null)), (i = !0));
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || V.current & 1 ? J === 0 && (J = 3) : ds())),
          t.updateQueue !== null && (t.flags |= 4),
          le(t),
          null);
    case 4:
      return (
        Nn(),
        Xl(e, t),
        e === null && kr(t.stateNode.containerInfo),
        le(t),
        null
      );
    case 10:
      return (qo(t.type._context), le(t), null);
    case 17:
      return (ve(t.type) && La(), le(t), null);
    case 19:
      if ((Q(V), (i = t.memoizedState), i === null)) return (le(t), null);
      if (((r = (t.flags & 128) !== 0), (l = i.rendering), l === null))
        if (r) Kn(i, !1);
        else {
          if (J !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null; ) {
              if (((l = Va(e)), l !== null)) {
                for (
                  t.flags |= 128,
                    Kn(i, !1),
                    r = l.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (l = i.alternate),
                    l === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = l.childLanes),
                        (i.lanes = l.lanes),
                        (i.child = l.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = l.memoizedProps),
                        (i.memoizedState = l.memoizedState),
                        (i.updateQueue = l.updateQueue),
                        (i.type = l.type),
                        (e = l.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (O(V, (V.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          i.tail !== null &&
            K() > In &&
            ((t.flags |= 128), (r = !0), Kn(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = Va(l)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Kn(i, !0),
              i.tail === null && i.tailMode === "hidden" && !l.alternate && !F)
            )
              return (le(t), null);
          } else
            2 * K() - i.renderingStartTime > In &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), Kn(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((l.sibling = t.child), (t.child = l))
          : ((n = i.last),
            n !== null ? (n.sibling = l) : (t.child = l),
            (i.last = l));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = K()),
          (t.sibling = null),
          (n = V.current),
          O(V, r ? (n & 1) | 2 : n & 1),
          t)
        : (le(t), null);
    case 22:
    case 23:
      return (
        cs(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? xe & 1073741824 && (le(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : le(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(C(156, t.tag));
}
function _m(e, t) {
  switch ((Ho(t), t.tag)) {
    case 1:
      return (
        ve(t.type) && La(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Nn(),
        Q(ge),
        Q(se),
        Xo(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Yo(t), null);
    case 13:
      if ((Q(V), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(C(340));
        _n();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (Q(V), null);
    case 4:
      return (Nn(), null);
    case 10:
      return (qo(t.type._context), null);
    case 22:
    case 23:
      return (cs(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var na = !1,
  oe = !1,
  Tm = typeof WeakSet == "function" ? WeakSet : Set,
  T = null;
function yn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        $(e, t, r);
      }
    else n.current = null;
}
function eo(e, t, n) {
  try {
    n();
  } catch (r) {
    $(e, t, r);
  }
}
var Nu = !1;
function Nm(e, t) {
  if (((Ol = Ra), (e = pd()), Uo(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var a = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, i.nodeType);
          } catch {
            n = null;
            break e;
          }
          var l = 0,
            o = -1,
            s = -1,
            c = 0,
            d = 0,
            f = e,
            m = null;
          t: for (;;) {
            for (
              var g;
              f !== n || (a !== 0 && f.nodeType !== 3) || (o = l + a),
                f !== i || (r !== 0 && f.nodeType !== 3) || (s = l + r),
                f.nodeType === 3 && (l += f.nodeValue.length),
                (g = f.firstChild) !== null;
            )
              ((m = f), (f = g));
            for (;;) {
              if (f === e) break t;
              if (
                (m === n && ++c === a && (o = l),
                m === i && ++d === r && (s = l),
                (g = f.nextSibling) !== null)
              )
                break;
              ((f = m), (m = f.parentNode));
            }
            f = g;
          }
          n = o === -1 || s === -1 ? null : { start: o, end: s };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (bl = { focusedElem: e, selectionRange: n }, Ra = !1, T = t; T !== null; )
    if (((t = T), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (T = e));
    else
      for (; T !== null; ) {
        t = T;
        try {
          var v = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (v !== null) {
                  var w = v.memoizedProps,
                    S = v.memoizedState,
                    h = t.stateNode,
                    p = h.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? w : be(t.type, w),
                      S,
                    );
                  h.__reactInternalSnapshotBeforeUpdate = p;
                }
                break;
              case 3:
                var y = t.stateNode.containerInfo;
                y.nodeType === 1
                  ? (y.textContent = "")
                  : y.nodeType === 9 &&
                    y.documentElement &&
                    y.removeChild(y.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(C(163));
            }
        } catch (k) {
          $(t, t.return, k);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (T = e));
          break;
        }
        T = t.return;
      }
  return ((v = Nu), (Nu = !1), v);
}
function lr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var a = (r = r.next);
    do {
      if ((a.tag & e) === e) {
        var i = a.destroy;
        ((a.destroy = void 0), i !== void 0 && eo(t, n, i));
      }
      a = a.next;
    } while (a !== r);
  }
}
function pi(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function to(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function cf(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), cf(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[qe], delete t[xr], delete t[Vl], delete t[dm], delete t[fm])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function df(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Ru(e) {
  e: for (;;) {
    for (; e.sibling === null; ) {
      if (e.return === null || df(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function no(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = za)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (no(e, t, n), e = e.sibling; e !== null; )
      (no(e, t, n), (e = e.sibling));
}
function ro(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ro(e, t, n), e = e.sibling; e !== null; )
      (ro(e, t, n), (e = e.sibling));
}
var ne = null,
  Qe = !1;
function ft(e, t, n) {
  for (n = n.child; n !== null; ) (ff(e, t, n), (n = n.sibling));
}
function ff(e, t, n) {
  if (Ge && typeof Ge.onCommitFiberUnmount == "function")
    try {
      Ge.onCommitFiberUnmount(ii, n);
    } catch {}
  switch (n.tag) {
    case 5:
      oe || yn(n, t);
    case 6:
      var r = ne,
        a = Qe;
      ((ne = null),
        ft(e, t, n),
        (ne = r),
        (Qe = a),
        ne !== null &&
          (Qe
            ? ((e = ne),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ne.removeChild(n.stateNode)));
      break;
    case 18:
      ne !== null &&
        (Qe
          ? ((e = ne),
            (n = n.stateNode),
            e.nodeType === 8
              ? qi(e.parentNode, n)
              : e.nodeType === 1 && qi(e, n),
            yr(e))
          : qi(ne, n.stateNode));
      break;
    case 4:
      ((r = ne),
        (a = Qe),
        (ne = n.stateNode.containerInfo),
        (Qe = !0),
        ft(e, t, n),
        (ne = r),
        (Qe = a));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !oe &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        a = r = r.next;
        do {
          var i = a,
            l = i.destroy;
          ((i = i.tag),
            l !== void 0 && (i & 2 || i & 4) && eo(n, t, l),
            (a = a.next));
        } while (a !== r);
      }
      ft(e, t, n);
      break;
    case 1:
      if (
        !oe &&
        (yn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (o) {
          $(n, t, o);
        }
      ft(e, t, n);
      break;
    case 21:
      ft(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((oe = (r = oe) || n.memoizedState !== null), ft(e, t, n), (oe = r))
        : ft(e, t, n);
      break;
    default:
      ft(e, t, n);
  }
}
function Iu(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new Tm()),
      t.forEach(function (r) {
        var a = bm.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(a, a));
      }));
  }
}
function Oe(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var a = n[r];
      try {
        var i = e,
          l = t,
          o = l;
        e: for (; o !== null; ) {
          switch (o.tag) {
            case 5:
              ((ne = o.stateNode), (Qe = !1));
              break e;
            case 3:
              ((ne = o.stateNode.containerInfo), (Qe = !0));
              break e;
            case 4:
              ((ne = o.stateNode.containerInfo), (Qe = !0));
              break e;
          }
          o = o.return;
        }
        if (ne === null) throw Error(C(160));
        (ff(i, l, a), (ne = null), (Qe = !1));
        var s = a.alternate;
        (s !== null && (s.return = null), (a.return = null));
      } catch (c) {
        $(a, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null; ) (pf(t, e), (t = t.sibling));
}
function pf(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Oe(t, e), We(e), r & 4)) {
        try {
          (lr(3, e, e.return), pi(3, e));
        } catch (w) {
          $(e, e.return, w);
        }
        try {
          lr(5, e, e.return);
        } catch (w) {
          $(e, e.return, w);
        }
      }
      break;
    case 1:
      (Oe(t, e), We(e), r & 512 && n !== null && yn(n, n.return));
      break;
    case 5:
      if (
        (Oe(t, e),
        We(e),
        r & 512 && n !== null && yn(n, n.return),
        e.flags & 32)
      ) {
        var a = e.stateNode;
        try {
          fr(a, "");
        } catch (w) {
          $(e, e.return, w);
        }
      }
      if (r & 4 && ((a = e.stateNode), a != null)) {
        var i = e.memoizedProps,
          l = n !== null ? n.memoizedProps : i,
          o = e.type,
          s = e.updateQueue;
        if (((e.updateQueue = null), s !== null))
          try {
            (o === "input" && i.type === "radio" && i.name != null && Lc(a, i),
              _l(o, l));
            var c = _l(o, i);
            for (l = 0; l < s.length; l += 2) {
              var d = s[l],
                f = s[l + 1];
              d === "style"
                ? Qc(a, f)
                : d === "dangerouslySetInnerHTML"
                  ? Oc(a, f)
                  : d === "children"
                    ? fr(a, f)
                    : No(a, d, f, c);
            }
            switch (o) {
              case "input":
                Sl(a, i);
                break;
              case "textarea":
                Dc(a, i);
                break;
              case "select":
                var m = a._wrapperState.wasMultiple;
                a._wrapperState.wasMultiple = !!i.multiple;
                var g = i.value;
                g != null
                  ? vn(a, !!i.multiple, g, !1)
                  : m !== !!i.multiple &&
                    (i.defaultValue != null
                      ? vn(a, !!i.multiple, i.defaultValue, !0)
                      : vn(a, !!i.multiple, i.multiple ? [] : "", !1));
            }
            a[xr] = i;
          } catch (w) {
            $(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((Oe(t, e), We(e), r & 4)) {
        if (e.stateNode === null) throw Error(C(162));
        ((a = e.stateNode), (i = e.memoizedProps));
        try {
          a.nodeValue = i;
        } catch (w) {
          $(e, e.return, w);
        }
      }
      break;
    case 3:
      if (
        (Oe(t, e), We(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          yr(t.containerInfo);
        } catch (w) {
          $(e, e.return, w);
        }
      break;
    case 4:
      (Oe(t, e), We(e));
      break;
    case 13:
      (Oe(t, e),
        We(e),
        (a = e.child),
        a.flags & 8192 &&
          ((i = a.memoizedState !== null),
          (a.stateNode.isHidden = i),
          !i ||
            (a.alternate !== null && a.alternate.memoizedState !== null) ||
            (ss = K())),
        r & 4 && Iu(e));
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((oe = (c = oe) || d), Oe(t, e), (oe = c)) : Oe(t, e),
        We(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !d && e.mode & 1)
        )
          for (T = e, d = e.child; d !== null; ) {
            for (f = T = d; T !== null; ) {
              switch (((m = T), (g = m.child), m.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  lr(4, m, m.return);
                  break;
                case 1:
                  yn(m, m.return);
                  var v = m.stateNode;
                  if (typeof v.componentWillUnmount == "function") {
                    ((r = m), (n = m.return));
                    try {
                      ((t = r),
                        (v.props = t.memoizedProps),
                        (v.state = t.memoizedState),
                        v.componentWillUnmount());
                    } catch (w) {
                      $(r, n, w);
                    }
                  }
                  break;
                case 5:
                  yn(m, m.return);
                  break;
                case 22:
                  if (m.memoizedState !== null) {
                    zu(f);
                    continue;
                  }
              }
              g !== null ? ((g.return = m), (T = g)) : zu(f);
            }
            d = d.sibling;
          }
        e: for (d = null, f = e; ; ) {
          if (f.tag === 5) {
            if (d === null) {
              d = f;
              try {
                ((a = f.stateNode),
                  c
                    ? ((i = a.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((o = f.stateNode),
                      (s = f.memoizedProps.style),
                      (l =
                        s != null && s.hasOwnProperty("display")
                          ? s.display
                          : null),
                      (o.style.display = bc("display", l))));
              } catch (w) {
                $(e, e.return, w);
              }
            }
          } else if (f.tag === 6) {
            if (d === null)
              try {
                f.stateNode.nodeValue = c ? "" : f.memoizedProps;
              } catch (w) {
                $(e, e.return, w);
              }
          } else if (
            ((f.tag !== 22 && f.tag !== 23) ||
              f.memoizedState === null ||
              f === e) &&
            f.child !== null
          ) {
            ((f.child.return = f), (f = f.child));
            continue;
          }
          if (f === e) break e;
          for (; f.sibling === null; ) {
            if (f.return === null || f.return === e) break e;
            (d === f && (d = null), (f = f.return));
          }
          (d === f && (d = null),
            (f.sibling.return = f.return),
            (f = f.sibling));
        }
      }
      break;
    case 19:
      (Oe(t, e), We(e), r & 4 && Iu(e));
      break;
    case 21:
      break;
    default:
      (Oe(t, e), We(e));
  }
}
function We(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null; ) {
          if (df(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(C(160));
      }
      switch (r.tag) {
        case 5:
          var a = r.stateNode;
          r.flags & 32 && (fr(a, ""), (r.flags &= -33));
          var i = Ru(e);
          ro(e, i, a);
          break;
        case 3:
        case 4:
          var l = r.stateNode.containerInfo,
            o = Ru(e);
          no(e, o, l);
          break;
        default:
          throw Error(C(161));
      }
    } catch (s) {
      $(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Rm(e, t, n) {
  ((T = e), hf(e));
}
function hf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; T !== null; ) {
    var a = T,
      i = a.child;
    if (a.tag === 22 && r) {
      var l = a.memoizedState !== null || na;
      if (!l) {
        var o = a.alternate,
          s = (o !== null && o.memoizedState !== null) || oe;
        o = na;
        var c = oe;
        if (((na = l), (oe = s) && !c))
          for (T = a; T !== null; )
            ((l = T),
              (s = l.child),
              l.tag === 22 && l.memoizedState !== null
                ? Lu(a)
                : s !== null
                  ? ((s.return = l), (T = s))
                  : Lu(a));
        for (; i !== null; ) ((T = i), hf(i), (i = i.sibling));
        ((T = a), (na = o), (oe = c));
      }
      Mu(e);
    } else
      a.subtreeFlags & 8772 && i !== null ? ((i.return = a), (T = i)) : Mu(e);
  }
}
function Mu(e) {
  for (; T !== null; ) {
    var t = T;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              oe || pi(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !oe)
                if (n === null) r.componentDidMount();
                else {
                  var a =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : be(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    a,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var i = t.updateQueue;
              i !== null && yu(t, i, r);
              break;
            case 3:
              var l = t.updateQueue;
              if (l !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                yu(t, l, n);
              }
              break;
            case 5:
              var o = t.stateNode;
              if (n === null && t.flags & 4) {
                n = o;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var d = c.memoizedState;
                  if (d !== null) {
                    var f = d.dehydrated;
                    f !== null && yr(f);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(C(163));
          }
        oe || (t.flags & 512 && to(t));
      } catch (m) {
        $(t, t.return, m);
      }
    }
    if (t === e) {
      T = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (T = n));
      break;
    }
    T = t.return;
  }
}
function zu(e) {
  for (; T !== null; ) {
    var t = T;
    if (t === e) {
      T = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (T = n));
      break;
    }
    T = t.return;
  }
}
function Lu(e) {
  for (; T !== null; ) {
    var t = T;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            pi(4, t);
          } catch (s) {
            $(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var a = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              $(t, a, s);
            }
          }
          var i = t.return;
          try {
            to(t);
          } catch (s) {
            $(t, i, s);
          }
          break;
        case 5:
          var l = t.return;
          try {
            to(t);
          } catch (s) {
            $(t, l, s);
          }
      }
    } catch (s) {
      $(t, t.return, s);
    }
    if (t === e) {
      T = null;
      break;
    }
    var o = t.sibling;
    if (o !== null) {
      ((o.return = t.return), (T = o));
      break;
    }
    T = t.return;
  }
}
var Im = Math.ceil,
  Ha = ct.ReactCurrentDispatcher,
  ls = ct.ReactCurrentOwner,
  ze = ct.ReactCurrentBatchConfig,
  D = 0,
  ee = null,
  G = null,
  re = 0,
  xe = 0,
  gn = zt(0),
  J = 0,
  _r = null,
  Gt = 0,
  hi = 0,
  os = 0,
  or = null,
  he = null,
  ss = 0,
  In = 1 / 0,
  Xe = null,
  $a = !1,
  ao = null,
  jt = null,
  ra = !1,
  vt = null,
  Wa = 0,
  sr = 0,
  io = null,
  va = -1,
  ka = 0;
function de() {
  return D & 6 ? K() : va !== -1 ? va : (va = K());
}
function Et(e) {
  return e.mode & 1
    ? D & 2 && re !== 0
      ? re & -re
      : hm.transition !== null
        ? (ka === 0 && (ka = Jc()), ka)
        : ((e = A),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : ad(e.type))),
          e)
    : 1;
}
function Be(e, t, n, r) {
  if (50 < sr) throw ((sr = 0), (io = null), Error(C(185)));
  (Lr(e, n, r),
    (!(D & 2) || e !== ee) &&
      (e === ee && (!(D & 2) && (hi |= n), J === 4 && yt(e, re)),
      ke(e, r),
      n === 1 && D === 0 && !(t.mode & 1) && ((In = K() + 500), ci && Lt())));
}
function ke(e, t) {
  var n = e.callbackNode;
  hh(e, t);
  var r = Na(e, e === ee ? re : 0);
  if (r === 0)
    (n !== null && Bs(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Bs(n), t === 1))
      (e.tag === 0 ? pm(Du.bind(null, e)) : Pd(Du.bind(null, e)),
        um(function () {
          !(D & 6) && Lt();
        }),
        (n = null));
    else {
      switch (Yc(r)) {
        case 1:
          n = Lo;
          break;
        case 4:
          n = Gc;
          break;
        case 16:
          n = Ta;
          break;
        case 536870912:
          n = Zc;
          break;
        default:
          n = Ta;
      }
      n = Sf(n, mf.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function mf(e, t) {
  if (((va = -1), (ka = 0), D & 6)) throw Error(C(327));
  var n = e.callbackNode;
  if (Pn() && e.callbackNode !== n) return null;
  var r = Na(e, e === ee ? re : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ka(e, r);
  else {
    t = r;
    var a = D;
    D |= 2;
    var i = gf();
    (ee !== e || re !== t) && ((Xe = null), (In = K() + 500), Ht(e, t));
    do
      try {
        Lm();
        break;
      } catch (o) {
        yf(e, o);
      }
    while (!0);
    (Ko(),
      (Ha.current = i),
      (D = a),
      G !== null ? (t = 0) : ((ee = null), (re = 0), (t = J)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((a = Ml(e)), a !== 0 && ((r = a), (t = lo(e, a)))), t === 1)
    )
      throw ((n = _r), Ht(e, 0), yt(e, r), ke(e, K()), n);
    if (t === 6) yt(e, r);
    else {
      if (
        ((a = e.current.alternate),
        !(r & 30) &&
          !Mm(a) &&
          ((t = Ka(e, r)),
          t === 2 && ((i = Ml(e)), i !== 0 && ((r = i), (t = lo(e, i)))),
          t === 1))
      )
        throw ((n = _r), Ht(e, 0), yt(e, r), ke(e, K()), n);
      switch (((e.finishedWork = a), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(C(345));
        case 2:
          Ft(e, he, Xe);
          break;
        case 3:
          if (
            (yt(e, r), (r & 130023424) === r && ((t = ss + 500 - K()), 10 < t))
          ) {
            if (Na(e, 0) !== 0) break;
            if (((a = e.suspendedLanes), (a & r) !== r)) {
              (de(), (e.pingedLanes |= e.suspendedLanes & a));
              break;
            }
            e.timeoutHandle = Fl(Ft.bind(null, e, he, Xe), t);
            break;
          }
          Ft(e, he, Xe);
          break;
        case 4:
          if ((yt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, a = -1; 0 < r; ) {
            var l = 31 - Ue(r);
            ((i = 1 << l), (l = t[l]), l > a && (a = l), (r &= ~i));
          }
          if (
            ((r = a),
            (r = K() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Im(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Fl(Ft.bind(null, e, he, Xe), r);
            break;
          }
          Ft(e, he, Xe);
          break;
        case 5:
          Ft(e, he, Xe);
          break;
        default:
          throw Error(C(329));
      }
    }
  }
  return (ke(e, K()), e.callbackNode === n ? mf.bind(null, e) : null);
}
function lo(e, t) {
  var n = or;
  return (
    e.current.memoizedState.isDehydrated && (Ht(e, t).flags |= 256),
    (e = Ka(e, t)),
    e !== 2 && ((t = he), (he = n), t !== null && oo(t)),
    e
  );
}
function oo(e) {
  he === null ? (he = e) : he.push.apply(he, e);
}
function Mm(e) {
  for (var t = e; ; ) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var a = n[r],
            i = a.getSnapshot;
          a = a.value;
          try {
            if (!He(i(), a)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function yt(e, t) {
  for (
    t &= ~os,
      t &= ~hi,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - Ue(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function Du(e) {
  if (D & 6) throw Error(C(327));
  Pn();
  var t = Na(e, 0);
  if (!(t & 1)) return (ke(e, K()), null);
  var n = Ka(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Ml(e);
    r !== 0 && ((t = r), (n = lo(e, r)));
  }
  if (n === 1) throw ((n = _r), Ht(e, 0), yt(e, t), ke(e, K()), n);
  if (n === 6) throw Error(C(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Ft(e, he, Xe),
    ke(e, K()),
    null
  );
}
function us(e, t) {
  var n = D;
  D |= 1;
  try {
    return e(t);
  } finally {
    ((D = n), D === 0 && ((In = K() + 500), ci && Lt()));
  }
}
function Zt(e) {
  vt !== null && vt.tag === 0 && !(D & 6) && Pn();
  var t = D;
  D |= 1;
  var n = ze.transition,
    r = A;
  try {
    if (((ze.transition = null), (A = 1), e)) return e();
  } finally {
    ((A = r), (ze.transition = n), (D = t), !(D & 6) && Lt());
  }
}
function cs() {
  ((xe = gn.current), Q(gn));
}
function Ht(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), sm(n)), G !== null))
    for (n = G.return; n !== null; ) {
      var r = n;
      switch ((Ho(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && La());
          break;
        case 3:
          (Nn(), Q(ge), Q(se), Xo());
          break;
        case 5:
          Yo(r);
          break;
        case 4:
          Nn();
          break;
        case 13:
          Q(V);
          break;
        case 19:
          Q(V);
          break;
        case 10:
          qo(r.type._context);
          break;
        case 22:
        case 23:
          cs();
      }
      n = n.return;
    }
  if (
    ((ee = e),
    (G = e = _t(e.current, null)),
    (re = xe = t),
    (J = 0),
    (_r = null),
    (os = hi = Gt = 0),
    (he = or = null),
    Ut !== null)
  ) {
    for (t = 0; t < Ut.length; t++)
      if (((n = Ut[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var a = r.next,
          i = n.pending;
        if (i !== null) {
          var l = i.next;
          ((i.next = a), (r.next = l));
        }
        n.pending = r;
      }
    Ut = null;
  }
  return e;
}
function yf(e, t) {
  do {
    var n = G;
    try {
      if ((Ko(), (ma.current = Ba), Ua)) {
        for (var r = U.memoizedState; r !== null; ) {
          var a = r.queue;
          (a !== null && (a.pending = null), (r = r.next));
        }
        Ua = !1;
      }
      if (
        ((qt = 0),
        (X = Z = U = null),
        (ir = !1),
        (Cr = 0),
        (ls.current = null),
        n === null || n.return === null)
      ) {
        ((J = 1), (_r = t), (G = null));
        break;
      }
      e: {
        var i = e,
          l = n.return,
          o = n,
          s = t;
        if (
          ((t = re),
          (o.flags |= 32768),
          s !== null && typeof s == "object" && typeof s.then == "function")
        ) {
          var c = s,
            d = o,
            f = d.tag;
          if (!(d.mode & 1) && (f === 0 || f === 11 || f === 15)) {
            var m = d.alternate;
            m
              ? ((d.updateQueue = m.updateQueue),
                (d.memoizedState = m.memoizedState),
                (d.lanes = m.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var g = Su(l);
          if (g !== null) {
            ((g.flags &= -257),
              Pu(g, l, o, i, t),
              g.mode & 1 && xu(i, c, t),
              (t = g),
              (s = c));
            var v = t.updateQueue;
            if (v === null) {
              var w = new Set();
              (w.add(s), (t.updateQueue = w));
            } else v.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              (xu(i, c, t), ds());
              break e;
            }
            s = Error(C(426));
          }
        } else if (F && o.mode & 1) {
          var S = Su(l);
          if (S !== null) {
            (!(S.flags & 65536) && (S.flags |= 256),
              Pu(S, l, o, i, t),
              $o(Rn(s, o)));
            break e;
          }
        }
        ((i = s = Rn(s, o)),
          J !== 4 && (J = 2),
          or === null ? (or = [i]) : or.push(i),
          (i = l));
        do {
          switch (i.tag) {
            case 3:
              ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
              var h = Yd(i, s, t);
              mu(i, h);
              break e;
            case 1:
              o = s;
              var p = i.type,
                y = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof p.getDerivedStateFromError == "function" ||
                  (y !== null &&
                    typeof y.componentDidCatch == "function" &&
                    (jt === null || !jt.has(y))))
              ) {
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var k = Xd(i, o, t);
                mu(i, k);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      kf(n);
    } catch (P) {
      ((t = P), G === n && n !== null && (G = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function gf() {
  var e = Ha.current;
  return ((Ha.current = Ba), e === null ? Ba : e);
}
function ds() {
  ((J === 0 || J === 3 || J === 2) && (J = 4),
    ee === null || (!(Gt & 268435455) && !(hi & 268435455)) || yt(ee, re));
}
function Ka(e, t) {
  var n = D;
  D |= 2;
  var r = gf();
  (ee !== e || re !== t) && ((Xe = null), Ht(e, t));
  do
    try {
      zm();
      break;
    } catch (a) {
      yf(e, a);
    }
  while (!0);
  if ((Ko(), (D = n), (Ha.current = r), G !== null)) throw Error(C(261));
  return ((ee = null), (re = 0), J);
}
function zm() {
  for (; G !== null; ) vf(G);
}
function Lm() {
  for (; G !== null && !ih(); ) vf(G);
}
function vf(e) {
  var t = xf(e.alternate, e, xe);
  ((e.memoizedProps = e.pendingProps),
    t === null ? kf(e) : (G = t),
    (ls.current = null));
}
function kf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = _m(n, t)), n !== null)) {
        ((n.flags &= 32767), (G = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((J = 6), (G = null));
        return;
      }
    } else if (((n = Em(n, t, xe)), n !== null)) {
      G = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      G = t;
      return;
    }
    G = t = e;
  } while (t !== null);
  J === 0 && (J = 5);
}
function Ft(e, t, n) {
  var r = A,
    a = ze.transition;
  try {
    ((ze.transition = null), (A = 1), Dm(e, t, n, r));
  } finally {
    ((ze.transition = a), (A = r));
  }
  return null;
}
function Dm(e, t, n, r) {
  do Pn();
  while (vt !== null);
  if (D & 6) throw Error(C(327));
  n = e.finishedWork;
  var a = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(C(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var i = n.lanes | n.childLanes;
  if (
    (mh(e, i),
    e === ee && ((G = ee = null), (re = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      ra ||
      ((ra = !0),
      Sf(Ta, function () {
        return (Pn(), null);
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    ((i = ze.transition), (ze.transition = null));
    var l = A;
    A = 1;
    var o = D;
    ((D |= 4),
      (ls.current = null),
      Nm(e, n),
      pf(n, e),
      tm(bl),
      (Ra = !!Ol),
      (bl = Ol = null),
      (e.current = n),
      Rm(n),
      lh(),
      (D = o),
      (A = l),
      (ze.transition = i));
  } else e.current = n;
  if (
    (ra && ((ra = !1), (vt = e), (Wa = a)),
    (i = e.pendingLanes),
    i === 0 && (jt = null),
    uh(n.stateNode),
    ke(e, K()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((a = t[n]), r(a.value, { componentStack: a.stack, digest: a.digest }));
  if ($a) throw (($a = !1), (e = ao), (ao = null), e);
  return (
    Wa & 1 && e.tag !== 0 && Pn(),
    (i = e.pendingLanes),
    i & 1 ? (e === io ? sr++ : ((sr = 0), (io = e))) : (sr = 0),
    Lt(),
    null
  );
}
function Pn() {
  if (vt !== null) {
    var e = Yc(Wa),
      t = ze.transition,
      n = A;
    try {
      if (((ze.transition = null), (A = 16 > e ? 16 : e), vt === null))
        var r = !1;
      else {
        if (((e = vt), (vt = null), (Wa = 0), D & 6)) throw Error(C(331));
        var a = D;
        for (D |= 4, T = e.current; T !== null; ) {
          var i = T,
            l = i.child;
          if (T.flags & 16) {
            var o = i.deletions;
            if (o !== null) {
              for (var s = 0; s < o.length; s++) {
                var c = o[s];
                for (T = c; T !== null; ) {
                  var d = T;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      lr(8, d, i);
                  }
                  var f = d.child;
                  if (f !== null) ((f.return = d), (T = f));
                  else
                    for (; T !== null; ) {
                      d = T;
                      var m = d.sibling,
                        g = d.return;
                      if ((cf(d), d === c)) {
                        T = null;
                        break;
                      }
                      if (m !== null) {
                        ((m.return = g), (T = m));
                        break;
                      }
                      T = g;
                    }
                }
              }
              var v = i.alternate;
              if (v !== null) {
                var w = v.child;
                if (w !== null) {
                  v.child = null;
                  do {
                    var S = w.sibling;
                    ((w.sibling = null), (w = S));
                  } while (w !== null);
                }
              }
              T = i;
            }
          }
          if (i.subtreeFlags & 2064 && l !== null) ((l.return = i), (T = l));
          else
            e: for (; T !== null; ) {
              if (((i = T), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    lr(9, i, i.return);
                }
              var h = i.sibling;
              if (h !== null) {
                ((h.return = i.return), (T = h));
                break e;
              }
              T = i.return;
            }
        }
        var p = e.current;
        for (T = p; T !== null; ) {
          l = T;
          var y = l.child;
          if (l.subtreeFlags & 2064 && y !== null) ((y.return = l), (T = y));
          else
            e: for (l = p; T !== null; ) {
              if (((o = T), o.flags & 2048))
                try {
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      pi(9, o);
                  }
                } catch (P) {
                  $(o, o.return, P);
                }
              if (o === l) {
                T = null;
                break e;
              }
              var k = o.sibling;
              if (k !== null) {
                ((k.return = o.return), (T = k));
                break e;
              }
              T = o.return;
            }
        }
        if (
          ((D = a), Lt(), Ge && typeof Ge.onPostCommitFiberRoot == "function")
        )
          try {
            Ge.onPostCommitFiberRoot(ii, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((A = n), (ze.transition = t));
    }
  }
  return !1;
}
function Au(e, t, n) {
  ((t = Rn(n, t)),
    (t = Yd(e, t, 1)),
    (e = Ct(e, t, 1)),
    (t = de()),
    e !== null && (Lr(e, 1, t), ke(e, t)));
}
function $(e, t, n) {
  if (e.tag === 3) Au(e, e, n);
  else
    for (; t !== null; ) {
      if (t.tag === 3) {
        Au(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (jt === null || !jt.has(r)))
        ) {
          ((e = Rn(n, e)),
            (e = Xd(t, e, 1)),
            (t = Ct(t, e, 1)),
            (e = de()),
            t !== null && (Lr(t, 1, e), ke(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Am(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = de()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ee === e &&
      (re & n) === n &&
      (J === 4 || (J === 3 && (re & 130023424) === re && 500 > K() - ss)
        ? Ht(e, 0)
        : (os |= n)),
    ke(e, t));
}
function wf(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Kr), (Kr <<= 1), !(Kr & 130023424) && (Kr = 4194304))
      : (t = 1));
  var n = de();
  ((e = ot(e, t)), e !== null && (Lr(e, t, n), ke(e, n)));
}
function Om(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), wf(e, n));
}
function bm(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        a = e.memoizedState;
      a !== null && (n = a.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(C(314));
  }
  (r !== null && r.delete(t), wf(e, n));
}
var xf;
xf = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || ge.current) ye = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((ye = !1), jm(e, t, n));
      ye = !!(e.flags & 131072);
    }
  else ((ye = !1), F && t.flags & 1048576 && Cd(t, Oa, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (ga(e, t), (e = t.pendingProps));
      var a = En(t, se.current);
      (Sn(t, n), (a = ts(null, t, r, e, a, n)));
      var i = ns();
      return (
        (t.flags |= 1),
        typeof a == "object" &&
        a !== null &&
        typeof a.render == "function" &&
        a.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ve(r) ? ((i = !0), Da(t)) : (i = !1),
            (t.memoizedState =
              a.state !== null && a.state !== void 0 ? a.state : null),
            Zo(t),
            (a.updater = fi),
            (t.stateNode = a),
            (a._reactInternals = t),
            Kl(t, r, e, n),
            (t = Zl(null, t, r, !0, i, n)))
          : ((t.tag = 0), F && i && Bo(t), ce(null, t, a, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (ga(e, t),
          (e = t.pendingProps),
          (a = r._init),
          (r = a(r._payload)),
          (t.type = r),
          (a = t.tag = Fm(r)),
          (e = be(r, e)),
          a)
        ) {
          case 0:
            t = Gl(null, t, r, e, n);
            break e;
          case 1:
            t = Eu(null, t, r, e, n);
            break e;
          case 11:
            t = Cu(null, t, r, e, n);
            break e;
          case 14:
            t = ju(null, t, r, be(r.type, e), n);
            break e;
        }
        throw Error(C(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (a = t.pendingProps),
        (a = t.elementType === r ? a : be(r, a)),
        Gl(e, t, r, a, n)
      );
    case 1:
      return (
        (r = t.type),
        (a = t.pendingProps),
        (a = t.elementType === r ? a : be(r, a)),
        Eu(e, t, r, a, n)
      );
    case 3:
      e: {
        if ((rf(t), e === null)) throw Error(C(387));
        ((r = t.pendingProps),
          (i = t.memoizedState),
          (a = i.element),
          Rd(e, t),
          Fa(t, r, null, n));
        var l = t.memoizedState;
        if (((r = l.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: l.cache,
              pendingSuspenseBoundaries: l.pendingSuspenseBoundaries,
              transitions: l.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            ((a = Rn(Error(C(423)), t)), (t = _u(e, t, r, n, a)));
            break e;
          } else if (r !== a) {
            ((a = Rn(Error(C(424)), t)), (t = _u(e, t, r, n, a)));
            break e;
          } else
            for (
              Se = Pt(t.stateNode.containerInfo.firstChild),
                Ce = t,
                F = !0,
                Fe = null,
                n = Td(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((_n(), r === a)) {
            t = st(e, t, n);
            break e;
          }
          ce(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Id(t),
        e === null && Hl(t),
        (r = t.type),
        (a = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (l = a.children),
        Ql(r, a) ? (l = null) : i !== null && Ql(r, i) && (t.flags |= 32),
        nf(e, t),
        ce(e, t, l, n),
        t.child
      );
    case 6:
      return (e === null && Hl(t), null);
    case 13:
      return af(e, t, n);
    case 4:
      return (
        Jo(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = Tn(t, null, r, n)) : ce(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (a = t.pendingProps),
        (a = t.elementType === r ? a : be(r, a)),
        Cu(e, t, r, a, n)
      );
    case 7:
      return (ce(e, t, t.pendingProps, n), t.child);
    case 8:
      return (ce(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (ce(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (a = t.pendingProps),
          (i = t.memoizedProps),
          (l = a.value),
          O(ba, r._currentValue),
          (r._currentValue = l),
          i !== null)
        )
          if (He(i.value, l)) {
            if (i.children === a.children && !ge.current) {
              t = st(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null; ) {
              var o = i.dependencies;
              if (o !== null) {
                l = i.child;
                for (var s = o.firstContext; s !== null; ) {
                  if (s.context === r) {
                    if (i.tag === 1) {
                      ((s = at(-1, n & -n)), (s.tag = 2));
                      var c = i.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var d = c.pending;
                        (d === null
                          ? (s.next = s)
                          : ((s.next = d.next), (d.next = s)),
                          (c.pending = s));
                      }
                    }
                    ((i.lanes |= n),
                      (s = i.alternate),
                      s !== null && (s.lanes |= n),
                      $l(i.return, n, t),
                      (o.lanes |= n));
                    break;
                  }
                  s = s.next;
                }
              } else if (i.tag === 10) l = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((l = i.return), l === null)) throw Error(C(341));
                ((l.lanes |= n),
                  (o = l.alternate),
                  o !== null && (o.lanes |= n),
                  $l(l, n, t),
                  (l = i.sibling));
              } else l = i.child;
              if (l !== null) l.return = i;
              else
                for (l = i; l !== null; ) {
                  if (l === t) {
                    l = null;
                    break;
                  }
                  if (((i = l.sibling), i !== null)) {
                    ((i.return = l.return), (l = i));
                    break;
                  }
                  l = l.return;
                }
              i = l;
            }
        (ce(e, t, a.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (a = t.type),
        (r = t.pendingProps.children),
        Sn(t, n),
        (a = Le(a)),
        (r = r(a)),
        (t.flags |= 1),
        ce(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (a = be(r, t.pendingProps)),
        (a = be(r.type, a)),
        ju(e, t, r, a, n)
      );
    case 15:
      return ef(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (a = t.pendingProps),
        (a = t.elementType === r ? a : be(r, a)),
        ga(e, t),
        (t.tag = 1),
        ve(r) ? ((e = !0), Da(t)) : (e = !1),
        Sn(t, n),
        Jd(t, r, a),
        Kl(t, r, a, n),
        Zl(null, t, r, !0, e, n)
      );
    case 19:
      return lf(e, t, n);
    case 22:
      return tf(e, t, n);
  }
  throw Error(C(156, t.tag));
};
function Sf(e, t) {
  return qc(e, t);
}
function Qm(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Me(e, t, n, r) {
  return new Qm(e, t, n, r);
}
function fs(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Fm(e) {
  if (typeof e == "function") return fs(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Io)) return 11;
    if (e === Mo) return 14;
  }
  return 2;
}
function _t(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Me(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function wa(e, t, n, r, a, i) {
  var l = 2;
  if (((r = e), typeof e == "function")) fs(e) && (l = 1);
  else if (typeof e == "string") l = 5;
  else
    e: switch (e) {
      case on:
        return $t(n.children, a, i, t);
      case Ro:
        ((l = 8), (a |= 8));
        break;
      case gl:
        return (
          (e = Me(12, n, t, a | 2)),
          (e.elementType = gl),
          (e.lanes = i),
          e
        );
      case vl:
        return ((e = Me(13, n, t, a)), (e.elementType = vl), (e.lanes = i), e);
      case kl:
        return ((e = Me(19, n, t, a)), (e.elementType = kl), (e.lanes = i), e);
      case Ic:
        return mi(n, a, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Nc:
              l = 10;
              break e;
            case Rc:
              l = 9;
              break e;
            case Io:
              l = 11;
              break e;
            case Mo:
              l = 14;
              break e;
            case pt:
              ((l = 16), (r = null));
              break e;
          }
        throw Error(C(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Me(l, n, t, a)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = i),
    t
  );
}
function $t(e, t, n, r) {
  return ((e = Me(7, e, r, t)), (e.lanes = n), e);
}
function mi(e, t, n, r) {
  return (
    (e = Me(22, e, r, t)),
    (e.elementType = Ic),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function nl(e, t, n) {
  return ((e = Me(6, e, null, t)), (e.lanes = n), e);
}
function rl(e, t, n) {
  return (
    (t = Me(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function Vm(e, t, n, r, a) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Oi(0)),
    (this.expirationTimes = Oi(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Oi(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = a),
    (this.mutableSourceEagerHydrationData = null));
}
function ps(e, t, n, r, a, i, l, o, s) {
  return (
    (e = new Vm(e, t, n, o, s)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = Me(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Zo(i),
    e
  );
}
function Um(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: ln,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function Pf(e) {
  if (!e) return Rt;
  e = e._reactInternals;
  e: {
    if (Xt(e) !== e || e.tag !== 1) throw Error(C(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ve(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(C(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ve(n)) return Sd(e, n, t);
  }
  return t;
}
function Cf(e, t, n, r, a, i, l, o, s) {
  return (
    (e = ps(n, r, !0, e, a, i, l, o, s)),
    (e.context = Pf(null)),
    (n = e.current),
    (r = de()),
    (a = Et(n)),
    (i = at(r, a)),
    (i.callback = t ?? null),
    Ct(n, i, a),
    (e.current.lanes = a),
    Lr(e, a, r),
    ke(e, r),
    e
  );
}
function yi(e, t, n, r) {
  var a = t.current,
    i = de(),
    l = Et(a);
  return (
    (n = Pf(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = at(i, l)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Ct(a, t, l)),
    e !== null && (Be(e, a, l, i), ha(e, a, l)),
    l
  );
}
function qa(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Ou(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function hs(e, t) {
  (Ou(e, t), (e = e.alternate) && Ou(e, t));
}
function Bm() {
  return null;
}
var jf =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function ms(e) {
  this._internalRoot = e;
}
gi.prototype.render = ms.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(C(409));
  yi(e, t, null, null);
};
gi.prototype.unmount = ms.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (Zt(function () {
      yi(null, e, null, null);
    }),
      (t[lt] = null));
  }
};
function gi(e) {
  this._internalRoot = e;
}
gi.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = td();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < mt.length && t !== 0 && t < mt[n].priority; n++);
    (mt.splice(n, 0, e), n === 0 && rd(e));
  }
};
function ys(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function vi(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function bu() {}
function Hm(e, t, n, r, a) {
  if (a) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var c = qa(l);
        i.call(c);
      };
    }
    var l = Cf(t, r, e, 0, null, !1, !1, "", bu);
    return (
      (e._reactRootContainer = l),
      (e[lt] = l.current),
      kr(e.nodeType === 8 ? e.parentNode : e),
      Zt(),
      l
    );
  }
  for (; (a = e.lastChild); ) e.removeChild(a);
  if (typeof r == "function") {
    var o = r;
    r = function () {
      var c = qa(s);
      o.call(c);
    };
  }
  var s = ps(e, 0, !1, null, null, !1, !1, "", bu);
  return (
    (e._reactRootContainer = s),
    (e[lt] = s.current),
    kr(e.nodeType === 8 ? e.parentNode : e),
    Zt(function () {
      yi(t, s, n, r);
    }),
    s
  );
}
function ki(e, t, n, r, a) {
  var i = n._reactRootContainer;
  if (i) {
    var l = i;
    if (typeof a == "function") {
      var o = a;
      a = function () {
        var s = qa(l);
        o.call(s);
      };
    }
    yi(t, l, e, a);
  } else l = Hm(n, t, e, a, r);
  return qa(l);
}
Xc = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Jn(t.pendingLanes);
        n !== 0 &&
          (Do(t, n | 1), ke(t, K()), !(D & 6) && ((In = K() + 500), Lt()));
      }
      break;
    case 13:
      (Zt(function () {
        var r = ot(e, 1);
        if (r !== null) {
          var a = de();
          Be(r, e, 1, a);
        }
      }),
        hs(e, 1));
  }
};
Ao = function (e) {
  if (e.tag === 13) {
    var t = ot(e, 134217728);
    if (t !== null) {
      var n = de();
      Be(t, e, 134217728, n);
    }
    hs(e, 134217728);
  }
};
ed = function (e) {
  if (e.tag === 13) {
    var t = Et(e),
      n = ot(e, t);
    if (n !== null) {
      var r = de();
      Be(n, e, t, r);
    }
    hs(e, t);
  }
};
td = function () {
  return A;
};
nd = function (e, t) {
  var n = A;
  try {
    return ((A = e), t());
  } finally {
    A = n;
  }
};
Nl = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Sl(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode; ) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var a = ui(r);
            if (!a) throw Error(C(90));
            (zc(r), Sl(r, a));
          }
        }
      }
      break;
    case "textarea":
      Dc(e, n);
      break;
    case "select":
      ((t = n.value), t != null && vn(e, !!n.multiple, t, !1));
  }
};
Uc = us;
Bc = Zt;
var $m = { usingClientEntryPoint: !1, Events: [Ar, dn, ui, Fc, Vc, us] },
  qn = {
    findFiberByHostInstance: Vt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  Wm = {
    bundleType: qn.bundleType,
    version: qn.version,
    rendererPackageName: qn.rendererPackageName,
    rendererConfig: qn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: ct.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = Wc(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: qn.findFiberByHostInstance || Bm,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var aa = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!aa.isDisabled && aa.supportsFiber)
    try {
      ((ii = aa.inject(Wm)), (Ge = aa));
    } catch {}
}
Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = $m;
Ee.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ys(t)) throw Error(C(200));
  return Um(e, t, null, n);
};
Ee.createRoot = function (e, t) {
  if (!ys(e)) throw Error(C(299));
  var n = !1,
    r = "",
    a = jf;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (a = t.onRecoverableError)),
    (t = ps(e, 1, !1, null, null, n, !1, r, a)),
    (e[lt] = t.current),
    kr(e.nodeType === 8 ? e.parentNode : e),
    new ms(t)
  );
};
Ee.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(C(188))
      : ((e = Object.keys(e).join(",")), Error(C(268, e)));
  return ((e = Wc(t)), (e = e === null ? null : e.stateNode), e);
};
Ee.flushSync = function (e) {
  return Zt(e);
};
Ee.hydrate = function (e, t, n) {
  if (!vi(t)) throw Error(C(200));
  return ki(null, e, t, !0, n);
};
Ee.hydrateRoot = function (e, t, n) {
  if (!ys(e)) throw Error(C(405));
  var r = (n != null && n.hydratedSources) || null,
    a = !1,
    i = "",
    l = jf;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (a = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (l = n.onRecoverableError)),
    (t = Cf(t, null, e, 1, n ?? null, a, !1, i, l)),
    (e[lt] = t.current),
    kr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (a = n._getVersion),
        (a = a(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, a])
          : t.mutableSourceEagerHydrationData.push(n, a));
  return new gi(t);
};
Ee.render = function (e, t, n) {
  if (!vi(t)) throw Error(C(200));
  return ki(null, e, t, !1, n);
};
Ee.unmountComponentAtNode = function (e) {
  if (!vi(e)) throw Error(C(40));
  return e._reactRootContainer
    ? (Zt(function () {
        ki(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[lt] = null));
        });
      }),
      !0)
    : !1;
};
Ee.unstable_batchedUpdates = us;
Ee.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!vi(n)) throw Error(C(200));
  if (e == null || e._reactInternals === void 0) throw Error(C(38));
  return ki(e, t, n, !1, r);
};
Ee.version = "18.3.1-next-f1338f8080-20240426";
function Ef() {
  if (
    !(
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
      typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
    )
  )
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ef);
    } catch (e) {
      console.error(e);
    }
}
(Ef(), (jc.exports = Ee));
var Km = jc.exports,
  Qu = Km;
((ml.createRoot = Qu.createRoot), (ml.hydrateRoot = Qu.hydrateRoot));
var _f = { exports: {} },
  Tf = {};
/**
 * @license React
 * use-sync-external-store-with-selector.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var br = x;
function qm(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Gm = typeof Object.is == "function" ? Object.is : qm,
  Zm = br.useSyncExternalStore,
  Jm = br.useRef,
  Ym = br.useEffect,
  Xm = br.useMemo,
  e1 = br.useDebugValue;
Tf.useSyncExternalStoreWithSelector = function (e, t, n, r, a) {
  var i = Jm(null);
  if (i.current === null) {
    var l = { hasValue: !1, value: null };
    i.current = l;
  } else l = i.current;
  i = Xm(
    function () {
      function s(g) {
        if (!c) {
          if (((c = !0), (d = g), (g = r(g)), a !== void 0 && l.hasValue)) {
            var v = l.value;
            if (a(v, g)) return (f = v);
          }
          return (f = g);
        }
        if (((v = f), Gm(d, g))) return v;
        var w = r(g);
        return a !== void 0 && a(v, w) ? ((d = g), v) : ((d = g), (f = w));
      }
      var c = !1,
        d,
        f,
        m = n === void 0 ? null : n;
      return [
        function () {
          return s(t());
        },
        m === null
          ? void 0
          : function () {
              return s(m());
            },
      ];
    },
    [t, n, r, a],
  );
  var o = Zm(e, i[0], i[1]);
  return (
    Ym(
      function () {
        ((l.hasValue = !0), (l.value = o));
      },
      [o],
    ),
    e1(o),
    o
  );
};
_f.exports = Tf;
var t1 = _f.exports;
function n1(e) {
  e();
}
function r1() {
  let e = null,
    t = null;
  return {
    clear() {
      ((e = null), (t = null));
    },
    notify() {
      n1(() => {
        let n = e;
        for (; n; ) (n.callback(), (n = n.next));
      });
    },
    get() {
      const n = [];
      let r = e;
      for (; r; ) (n.push(r), (r = r.next));
      return n;
    },
    subscribe(n) {
      let r = !0;
      const a = (t = { callback: n, next: null, prev: t });
      return (
        a.prev ? (a.prev.next = a) : (e = a),
        function () {
          !r ||
            e === null ||
            ((r = !1),
            a.next ? (a.next.prev = a.prev) : (t = a.prev),
            a.prev ? (a.prev.next = a.next) : (e = a.next));
        }
      );
    },
  };
}
var Fu = { notify() {}, get: () => [] };
function a1(e, t) {
  let n,
    r = Fu,
    a = 0,
    i = !1;
  function l(w) {
    d();
    const S = r.subscribe(w);
    let h = !1;
    return () => {
      h || ((h = !0), S(), f());
    };
  }
  function o() {
    r.notify();
  }
  function s() {
    v.onStateChange && v.onStateChange();
  }
  function c() {
    return i;
  }
  function d() {
    (a++, n || ((n = e.subscribe(s)), (r = r1())));
  }
  function f() {
    (a--, n && a === 0 && (n(), (n = void 0), r.clear(), (r = Fu)));
  }
  function m() {
    i || ((i = !0), d());
  }
  function g() {
    i && ((i = !1), f());
  }
  const v = {
    addNestedSub: l,
    notifyNestedSubs: o,
    handleChangeWrapper: s,
    isSubscribed: c,
    trySubscribe: m,
    tryUnsubscribe: g,
    getListeners: () => r,
  };
  return v;
}
var i1 = () =>
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  l1 = i1(),
  o1 = () => typeof navigator < "u" && navigator.product === "ReactNative",
  s1 = o1(),
  u1 = () => (l1 || s1 ? x.useLayoutEffect : x.useEffect),
  c1 = u1(),
  al = Symbol.for("react-redux-context"),
  il = typeof globalThis < "u" ? globalThis : {};
function d1() {
  if (!x.createContext) return {};
  const e = il[al] ?? (il[al] = new Map());
  let t = e.get(x.createContext);
  return (t || ((t = x.createContext(null)), e.set(x.createContext, t)), t);
}
var It = d1();
function f1(e) {
  const { children: t, context: n, serverState: r, store: a } = e,
    i = x.useMemo(() => {
      const s = a1(a);
      return {
        store: a,
        subscription: s,
        getServerState: r ? () => r : void 0,
      };
    }, [a, r]),
    l = x.useMemo(() => a.getState(), [a]);
  c1(() => {
    const { subscription: s } = i;
    return (
      (s.onStateChange = s.notifyNestedSubs),
      s.trySubscribe(),
      l !== a.getState() && s.notifyNestedSubs(),
      () => {
        (s.tryUnsubscribe(), (s.onStateChange = void 0));
      }
    );
  }, [i, l]);
  const o = n || It;
  return x.createElement(o.Provider, { value: i }, t);
}
var p1 = f1;
function gs(e = It) {
  return function () {
    return x.useContext(e);
  };
}
var Nf = gs();
function Rf(e = It) {
  const t = e === It ? Nf : gs(e),
    n = () => {
      const { store: r } = t();
      return r;
    };
  return (Object.assign(n, { withTypes: () => n }), n);
}
var h1 = Rf();
function m1(e = It) {
  const t = e === It ? h1 : Rf(e),
    n = () => t().dispatch;
  return (Object.assign(n, { withTypes: () => n }), n);
}
var y1 = m1(),
  g1 = (e, t) => e === t;
function v1(e = It) {
  const t = e === It ? Nf : gs(e),
    n = (r, a = {}) => {
      const { equalityFn: i = g1 } =
          typeof a == "function" ? { equalityFn: a } : a,
        l = t(),
        { store: o, subscription: s, getServerState: c } = l;
      x.useRef(!0);
      const d = x.useCallback(
          {
            [r.name](m) {
              return r(m);
            },
          }[r.name],
          [r],
        ),
        f = t1.useSyncExternalStoreWithSelector(
          s.addNestedSub,
          o.getState,
          c || o.getState,
          d,
          i,
        );
      return (x.useDebugValue(f), f);
    };
  return (Object.assign(n, { withTypes: () => n }), n);
}
var k1 = v1();
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Tr() {
  return (
    (Tr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Tr.apply(null, arguments)
  );
}
var kt;
(function (e) {
  ((e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE"));
})(kt || (kt = {}));
const Vu = "popstate";
function w1(e) {
  e === void 0 && (e = {});
  function t(a, i) {
    let {
      pathname: l = "/",
      search: o = "",
      hash: s = "",
    } = en(a.location.hash.substr(1));
    return (
      !l.startsWith("/") && !l.startsWith(".") && (l = "/" + l),
      so(
        "",
        { pathname: l, search: o, hash: s },
        (i.state && i.state.usr) || null,
        (i.state && i.state.key) || "default",
      )
    );
  }
  function n(a, i) {
    let l = a.document.querySelector("base"),
      o = "";
    if (l && l.getAttribute("href")) {
      let s = a.location.href,
        c = s.indexOf("#");
      o = c === -1 ? s : s.slice(0, c);
    }
    return o + "#" + (typeof i == "string" ? i : Ga(i));
  }
  function r(a, i) {
    vs(
      a.pathname.charAt(0) === "/",
      "relative pathnames are not supported in hash history.push(" +
        JSON.stringify(i) +
        ")",
    );
  }
  return S1(t, n, r, e);
}
function q(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function vs(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function x1() {
  return Math.random().toString(36).substr(2, 8);
}
function Uu(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function so(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    Tr(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? en(t) : t,
      { state: n, key: (t && t.key) || r || x1() },
    )
  );
}
function Ga(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function en(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    (r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function S1(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: a = document.defaultView, v5Compat: i = !1 } = r,
    l = a.history,
    o = kt.Pop,
    s = null,
    c = d();
  c == null && ((c = 0), l.replaceState(Tr({}, l.state, { idx: c }), ""));
  function d() {
    return (l.state || { idx: null }).idx;
  }
  function f() {
    o = kt.Pop;
    let S = d(),
      h = S == null ? null : S - c;
    ((c = S), s && s({ action: o, location: w.location, delta: h }));
  }
  function m(S, h) {
    o = kt.Push;
    let p = so(w.location, S, h);
    (n && n(p, S), (c = d() + 1));
    let y = Uu(p, c),
      k = w.createHref(p);
    try {
      l.pushState(y, "", k);
    } catch (P) {
      if (P instanceof DOMException && P.name === "DataCloneError") throw P;
      a.location.assign(k);
    }
    i && s && s({ action: o, location: w.location, delta: 1 });
  }
  function g(S, h) {
    o = kt.Replace;
    let p = so(w.location, S, h);
    (n && n(p, S), (c = d()));
    let y = Uu(p, c),
      k = w.createHref(p);
    (l.replaceState(y, "", k),
      i && s && s({ action: o, location: w.location, delta: 0 }));
  }
  function v(S) {
    let h = a.location.origin !== "null" ? a.location.origin : a.location.href,
      p = typeof S == "string" ? S : Ga(S);
    return (
      (p = p.replace(/ $/, "%20")),
      q(
        h,
        "No window.location.(origin|href) available to create URL for href: " +
          p,
      ),
      new URL(p, h)
    );
  }
  let w = {
    get action() {
      return o;
    },
    get location() {
      return e(a, l);
    },
    listen(S) {
      if (s) throw new Error("A history only accepts one active listener");
      return (
        a.addEventListener(Vu, f),
        (s = S),
        () => {
          (a.removeEventListener(Vu, f), (s = null));
        }
      );
    },
    createHref(S) {
      return t(a, S);
    },
    createURL: v,
    encodeLocation(S) {
      let h = v(S);
      return { pathname: h.pathname, search: h.search, hash: h.hash };
    },
    push: m,
    replace: g,
    go(S) {
      return l.go(S);
    },
  };
  return w;
}
var Bu;
(function (e) {
  ((e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error"));
})(Bu || (Bu = {}));
function P1(e, t, n) {
  return (n === void 0 && (n = "/"), C1(e, t, n));
}
function C1(e, t, n, r) {
  let a = typeof t == "string" ? en(t) : t,
    i = ks(a.pathname || "/", n);
  if (i == null) return null;
  let l = If(e);
  j1(l);
  let o = null,
    s = O1(i);
  for (let c = 0; o == null && c < l.length; ++c) o = L1(l[c], s);
  return o;
}
function If(e, t, n, r) {
  (t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = ""));
  let a = (i, l, o) => {
    let s = {
      relativePath: o === void 0 ? i.path || "" : o,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: l,
      route: i,
    };
    s.relativePath.startsWith("/") &&
      (q(
        s.relativePath.startsWith(r),
        'Absolute route path "' +
          s.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (s.relativePath = s.relativePath.slice(r.length)));
    let c = Tt([r, s.relativePath]),
      d = n.concat(s);
    (i.children &&
      i.children.length > 0 &&
      (q(
        i.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".'),
      ),
      If(i.children, t, d, c)),
      !(i.path == null && !i.index) &&
        t.push({ path: c, score: M1(c, i.index), routesMeta: d }));
  };
  return (
    e.forEach((i, l) => {
      var o;
      if (i.path === "" || !((o = i.path) != null && o.includes("?"))) a(i, l);
      else for (let s of Mf(i.path)) a(i, l, s);
    }),
    t
  );
}
function Mf(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    a = n.endsWith("?"),
    i = n.replace(/\?$/, "");
  if (r.length === 0) return a ? [i, ""] : [i];
  let l = Mf(r.join("/")),
    o = [];
  return (
    o.push(...l.map((s) => (s === "" ? i : [i, s].join("/")))),
    a && o.push(...l),
    o.map((s) => (e.startsWith("/") && s === "" ? "/" : s))
  );
}
function j1(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : z1(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
const E1 = /^:[\w-]+$/,
  _1 = 3,
  T1 = 2,
  N1 = 1,
  R1 = 10,
  I1 = -2,
  Hu = (e) => e === "*";
function M1(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Hu) && (r += I1),
    t && (r += T1),
    n
      .filter((a) => !Hu(a))
      .reduce((a, i) => a + (E1.test(i) ? _1 : i === "" ? N1 : R1), r)
  );
}
function z1(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, a) => r === t[a])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function L1(e, t, n) {
  let { routesMeta: r } = e,
    a = {},
    i = "/",
    l = [];
  for (let o = 0; o < r.length; ++o) {
    let s = r[o],
      c = o === r.length - 1,
      d = i === "/" ? t : t.slice(i.length) || "/",
      f = D1(
        { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
        d,
      ),
      m = s.route;
    if (!f) return null;
    (Object.assign(a, f.params),
      l.push({
        params: a,
        pathname: Tt([i, f.pathname]),
        pathnameBase: F1(Tt([i, f.pathnameBase])),
        route: m,
      }),
      f.pathnameBase !== "/" && (i = Tt([i, f.pathnameBase])));
  }
  return l;
}
function D1(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = A1(e.path, e.caseSensitive, e.end),
    a = t.match(n);
  if (!a) return null;
  let i = a[0],
    l = i.replace(/(.)\/+$/, "$1"),
    o = a.slice(1);
  return {
    params: r.reduce((c, d, f) => {
      let { paramName: m, isOptional: g } = d;
      if (m === "*") {
        let w = o[f] || "";
        l = i.slice(0, i.length - w.length).replace(/(.)\/+$/, "$1");
      }
      const v = o[f];
      return (
        g && !v ? (c[m] = void 0) : (c[m] = (v || "").replace(/%2F/g, "/")),
        c
      );
    }, {}),
    pathname: i,
    pathnameBase: l,
    pattern: e,
  };
}
function A1(e, t, n) {
  (t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    vs(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'),
    ));
  let r = [],
    a =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (l, o, s) => (
            r.push({ paramName: o, isOptional: s != null }),
            s ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (a += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
        ? (a += "\\/*$")
        : e !== "" && e !== "/" && (a += "(?:(?=\\/|$))"),
    [new RegExp(a, t ? void 0 : "i"), r]
  );
}
function O1(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      vs(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ")."),
      ),
      e
    );
  }
}
function ks(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function b1(e, t) {
  t === void 0 && (t = "/");
  let {
      pathname: n,
      search: r = "",
      hash: a = "",
    } = typeof e == "string" ? en(e) : e,
    i;
  return (
    n
      ? ((n = zf(n)),
        n.startsWith("/") ? (i = $u(n.substring(1), "/")) : (i = $u(n, t)))
      : (i = t),
    { pathname: i, search: V1(r), hash: U1(a) }
  );
}
function $u(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((a) => {
      a === ".." ? n.length > 1 && n.pop() : a !== "." && n.push(a);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function ll(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function Q1(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function ws(e, t) {
  let n = Q1(e);
  return t
    ? n.map((r, a) => (a === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function xs(e, t, n, r) {
  r === void 0 && (r = !1);
  let a;
  typeof e == "string"
    ? (a = en(e))
    : ((a = Tr({}, e)),
      q(
        !a.pathname || !a.pathname.includes("?"),
        ll("?", "pathname", "search", a),
      ),
      q(
        !a.pathname || !a.pathname.includes("#"),
        ll("#", "pathname", "hash", a),
      ),
      q(!a.search || !a.search.includes("#"), ll("#", "search", "hash", a)));
  let i = e === "" || a.pathname === "",
    l = i ? "/" : a.pathname,
    o;
  if (l == null) o = n;
  else {
    let f = t.length - 1;
    if (!r && l.startsWith("..")) {
      let m = l.split("/");
      for (; m[0] === ".."; ) (m.shift(), (f -= 1));
      a.pathname = m.join("/");
    }
    o = f >= 0 ? t[f] : "/";
  }
  let s = b1(a, o),
    c = l && l !== "/" && l.endsWith("/"),
    d = (i || l === ".") && n.endsWith("/");
  return (!s.pathname.endsWith("/") && (c || d) && (s.pathname += "/"), s);
}
const zf = (e) => e.replace(/\/\/+/g, "/"),
  Tt = (e) => zf(e.join("/")),
  F1 = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  V1 = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  U1 = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function B1(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Lf = ["post", "put", "patch", "delete"];
new Set(Lf);
const H1 = ["get", ...Lf];
new Set(H1);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Nr() {
  return (
    (Nr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Nr.apply(null, arguments)
  );
}
const Ss = x.createContext(null),
  $1 = x.createContext(null),
  Dt = x.createContext(null),
  wi = x.createContext(null),
  dt = x.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  Df = x.createContext(null);
function W1(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  On() || q(!1);
  let { basename: r, navigator: a } = x.useContext(Dt),
    { hash: i, pathname: l, search: o } = Of(e, { relative: n }),
    s = l;
  return (
    r !== "/" && (s = l === "/" ? r : Tt([r, l])),
    a.createHref({ pathname: s, search: o, hash: i })
  );
}
function On() {
  return x.useContext(wi) != null;
}
function tn() {
  return (On() || q(!1), x.useContext(wi).location);
}
function Af(e) {
  x.useContext(Dt).static || x.useLayoutEffect(e);
}
function Ps() {
  let { isDataRoute: e } = x.useContext(dt);
  return e ? iy() : K1();
}
function K1() {
  On() || q(!1);
  let e = x.useContext(Ss),
    { basename: t, future: n, navigator: r } = x.useContext(Dt),
    { matches: a } = x.useContext(dt),
    { pathname: i } = tn(),
    l = JSON.stringify(ws(a, n.v7_relativeSplatPath)),
    o = x.useRef(!1);
  return (
    Af(() => {
      o.current = !0;
    }),
    x.useCallback(
      function (c, d) {
        if ((d === void 0 && (d = {}), !o.current)) return;
        if (typeof c == "number") {
          r.go(c);
          return;
        }
        let f = xs(c, JSON.parse(l), i, d.relative === "path");
        (e == null &&
          t !== "/" &&
          (f.pathname = f.pathname === "/" ? t : Tt([t, f.pathname])),
          (d.replace ? r.replace : r.push)(f, d.state, d));
      },
      [t, r, l, i, e],
    )
  );
}
function z0() {
  let { matches: e } = x.useContext(dt),
    t = e[e.length - 1];
  return t ? t.params : {};
}
function Of(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = x.useContext(Dt),
    { matches: a } = x.useContext(dt),
    { pathname: i } = tn(),
    l = JSON.stringify(ws(a, r.v7_relativeSplatPath));
  return x.useMemo(() => xs(e, JSON.parse(l), i, n === "path"), [e, l, i, n]);
}
function q1(e, t) {
  return G1(e, t);
}
function G1(e, t, n, r) {
  On() || q(!1);
  let { navigator: a } = x.useContext(Dt),
    { matches: i } = x.useContext(dt),
    l = i[i.length - 1],
    o = l ? l.params : {};
  l && l.pathname;
  let s = l ? l.pathnameBase : "/";
  l && l.route;
  let c = tn(),
    d;
  if (t) {
    var f;
    let S = typeof t == "string" ? en(t) : t;
    (s === "/" || ((f = S.pathname) != null && f.startsWith(s)) || q(!1),
      (d = S));
  } else d = c;
  let m = d.pathname || "/",
    g = m;
  if (s !== "/") {
    let S = s.replace(/^\//, "").split("/");
    g = "/" + m.replace(/^\//, "").split("/").slice(S.length).join("/");
  }
  let v = P1(e, { pathname: g }),
    w = ey(
      v &&
        v.map((S) =>
          Object.assign({}, S, {
            params: Object.assign({}, o, S.params),
            pathname: Tt([
              s,
              a.encodeLocation
                ? a.encodeLocation(S.pathname).pathname
                : S.pathname,
            ]),
            pathnameBase:
              S.pathnameBase === "/"
                ? s
                : Tt([
                    s,
                    a.encodeLocation
                      ? a.encodeLocation(S.pathnameBase).pathname
                      : S.pathnameBase,
                  ]),
          }),
        ),
      i,
      n,
      r,
    );
  return t && w
    ? x.createElement(
        wi.Provider,
        {
          value: {
            location: Nr(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              d,
            ),
            navigationType: kt.Pop,
          },
        },
        w,
      )
    : w;
}
function Z1() {
  let e = ay(),
    t = B1(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    a = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return x.createElement(
    x.Fragment,
    null,
    x.createElement("h2", null, "Unexpected Application Error!"),
    x.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? x.createElement("pre", { style: a }, n) : null,
    null,
  );
}
const J1 = x.createElement(Z1, null);
class Y1 extends x.Component {
  constructor(t) {
    (super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      }));
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n,
    );
  }
  render() {
    return this.state.error !== void 0
      ? x.createElement(
          dt.Provider,
          { value: this.props.routeContext },
          x.createElement(Df.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function X1(e) {
  let { routeContext: t, match: n, children: r } = e,
    a = x.useContext(Ss);
  return (
    a &&
      a.static &&
      a.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (a.staticContext._deepestRenderedBoundaryId = n.route.id),
    x.createElement(dt.Provider, { value: t }, r)
  );
}
function ey(e, t, n, r) {
  var a;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var i;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (i = r) != null &&
      i.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let l = e,
    o = (a = n) == null ? void 0 : a.errors;
  if (o != null) {
    let d = l.findIndex(
      (f) => f.route.id && (o == null ? void 0 : o[f.route.id]) !== void 0,
    );
    (d >= 0 || q(!1), (l = l.slice(0, Math.min(l.length, d + 1))));
  }
  let s = !1,
    c = -1;
  if (n && r && r.v7_partialHydration)
    for (let d = 0; d < l.length; d++) {
      let f = l[d];
      if (
        ((f.route.HydrateFallback || f.route.hydrateFallbackElement) && (c = d),
        f.route.id)
      ) {
        let { loaderData: m, errors: g } = n,
          v =
            f.route.loader &&
            m[f.route.id] === void 0 &&
            (!g || g[f.route.id] === void 0);
        if (f.route.lazy || v) {
          ((s = !0), c >= 0 ? (l = l.slice(0, c + 1)) : (l = [l[0]]));
          break;
        }
      }
    }
  return l.reduceRight((d, f, m) => {
    let g,
      v = !1,
      w = null,
      S = null;
    n &&
      ((g = o && f.route.id ? o[f.route.id] : void 0),
      (w = f.route.errorElement || J1),
      s &&
        (c < 0 && m === 0
          ? (ly("route-fallback"), (v = !0), (S = null))
          : c === m &&
            ((v = !0), (S = f.route.hydrateFallbackElement || null))));
    let h = t.concat(l.slice(0, m + 1)),
      p = () => {
        let y;
        return (
          g
            ? (y = w)
            : v
              ? (y = S)
              : f.route.Component
                ? (y = x.createElement(f.route.Component, null))
                : f.route.element
                  ? (y = f.route.element)
                  : (y = d),
          x.createElement(X1, {
            match: f,
            routeContext: { outlet: d, matches: h, isDataRoute: n != null },
            children: y,
          })
        );
      };
    return n && (f.route.ErrorBoundary || f.route.errorElement || m === 0)
      ? x.createElement(Y1, {
          location: n.location,
          revalidation: n.revalidation,
          component: w,
          error: g,
          children: p(),
          routeContext: { outlet: null, matches: h, isDataRoute: !0 },
        })
      : p();
  }, null);
}
var bf = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(bf || {}),
  Qf = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Qf || {});
function ty(e) {
  let t = x.useContext(Ss);
  return (t || q(!1), t);
}
function ny(e) {
  let t = x.useContext($1);
  return (t || q(!1), t);
}
function ry(e) {
  let t = x.useContext(dt);
  return (t || q(!1), t);
}
function Ff(e) {
  let t = ry(),
    n = t.matches[t.matches.length - 1];
  return (n.route.id || q(!1), n.route.id);
}
function ay() {
  var e;
  let t = x.useContext(Df),
    n = ny(),
    r = Ff();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function iy() {
  let { router: e } = ty(bf.UseNavigateStable),
    t = Ff(Qf.UseNavigateStable),
    n = x.useRef(!1);
  return (
    Af(() => {
      n.current = !0;
    }),
    x.useCallback(
      function (a, i) {
        (i === void 0 && (i = {}),
          n.current &&
            (typeof a == "number"
              ? e.navigate(a)
              : e.navigate(a, Nr({ fromRouteId: t }, i))));
      },
      [e, t],
    )
  );
}
const Wu = {};
function ly(e, t, n) {
  Wu[e] || (Wu[e] = !0);
}
function oy(e, t) {
  (e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath);
}
function sy(e) {
  let { to: t, replace: n, state: r, relative: a } = e;
  On() || q(!1);
  let { future: i, static: l } = x.useContext(Dt),
    { matches: o } = x.useContext(dt),
    { pathname: s } = tn(),
    c = Ps(),
    d = xs(t, ws(o, i.v7_relativeSplatPath), s, a === "path"),
    f = JSON.stringify(d);
  return (
    x.useEffect(
      () => c(JSON.parse(f), { replace: n, state: r, relative: a }),
      [c, f, a, n, r],
    ),
    null
  );
}
function rn(e) {
  q(!1);
}
function uy(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: a = kt.Pop,
    navigator: i,
    static: l = !1,
    future: o,
  } = e;
  On() && q(!1);
  let s = t.replace(/^\/*/, "/"),
    c = x.useMemo(
      () => ({
        basename: s,
        navigator: i,
        static: l,
        future: Nr({ v7_relativeSplatPath: !1 }, o),
      }),
      [s, o, i, l],
    );
  typeof r == "string" && (r = en(r));
  let {
      pathname: d = "/",
      search: f = "",
      hash: m = "",
      state: g = null,
      key: v = "default",
    } = r,
    w = x.useMemo(() => {
      let S = ks(d, s);
      return S == null
        ? null
        : {
            location: { pathname: S, search: f, hash: m, state: g, key: v },
            navigationType: a,
          };
    }, [s, d, f, m, g, v, a]);
  return w == null
    ? null
    : x.createElement(
        Dt.Provider,
        { value: c },
        x.createElement(wi.Provider, { children: n, value: w }),
      );
}
function cy(e) {
  let { children: t, location: n } = e;
  return q1(uo(t), n);
}
new Promise(() => {});
function uo(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    x.Children.forEach(e, (r, a) => {
      if (!x.isValidElement(r)) return;
      let i = [...t, a];
      if (r.type === x.Fragment) {
        n.push.apply(n, uo(r.props.children, i));
        return;
      }
      (r.type !== rn && q(!1), !r.props.index || !r.props.children || q(!1));
      let l = {
        id: r.props.id || i.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (l.children = uo(r.props.children, i)), n.push(l));
    }),
    n
  );
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function co() {
  return (
    (co = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    co.apply(null, arguments)
  );
}
function dy(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function fy(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function py(e, t) {
  return e.button === 0 && (!t || t === "_self") && !fy(e);
}
function fo(e) {
  return (
    e === void 0 && (e = ""),
    new URLSearchParams(
      typeof e == "string" || Array.isArray(e) || e instanceof URLSearchParams
        ? e
        : Object.keys(e).reduce((t, n) => {
            let r = e[n];
            return t.concat(Array.isArray(r) ? r.map((a) => [n, a]) : [[n, r]]);
          }, []),
    )
  );
}
function hy(e, t) {
  let n = fo(e);
  return (
    t &&
      t.forEach((r, a) => {
        n.has(a) ||
          t.getAll(a).forEach((i) => {
            n.append(a, i);
          });
      }),
    n
  );
}
const my = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  yy = "6";
try {
  window.__reactRouterVersion = yy;
} catch {}
const gy = "startTransition",
  Ku = Ap[gy];
function vy(e) {
  let { basename: t, children: n, future: r, window: a } = e,
    i = x.useRef();
  i.current == null && (i.current = w1({ window: a, v5Compat: !0 }));
  let l = i.current,
    [o, s] = x.useState({ action: l.action, location: l.location }),
    { v7_startTransition: c } = r || {},
    d = x.useCallback(
      (f) => {
        c && Ku ? Ku(() => s(f)) : s(f);
      },
      [s, c],
    );
  return (
    x.useLayoutEffect(() => l.listen(d), [l, d]),
    x.useEffect(() => oy(r), [r]),
    x.createElement(uy, {
      basename: t,
      children: n,
      location: o.location,
      navigationType: o.action,
      navigator: l,
      future: r,
    })
  );
}
const ky =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  wy = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  me = x.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: a,
        reloadDocument: i,
        replace: l,
        state: o,
        target: s,
        to: c,
        preventScrollReset: d,
        viewTransition: f,
      } = t,
      m = dy(t, my),
      { basename: g } = x.useContext(Dt),
      v,
      w = !1;
    if (typeof c == "string" && wy.test(c) && ((v = c), ky))
      try {
        let y = new URL(window.location.href),
          k = c.startsWith("//") ? new URL(y.protocol + c) : new URL(c),
          P = ks(k.pathname, g);
        k.origin === y.origin && P != null
          ? (c = P + k.search + k.hash)
          : (w = !0);
      } catch {}
    let S = W1(c, { relative: a }),
      h = xy(c, {
        replace: l,
        state: o,
        target: s,
        preventScrollReset: d,
        relative: a,
        viewTransition: f,
      });
    function p(y) {
      (r && r(y), y.defaultPrevented || h(y));
    }
    return x.createElement(
      "a",
      co({}, m, { href: v || S, onClick: w || i ? r : p, ref: n, target: s }),
    );
  });
var qu;
(function (e) {
  ((e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState"));
})(qu || (qu = {}));
var Gu;
(function (e) {
  ((e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration"));
})(Gu || (Gu = {}));
function xy(e, t) {
  let {
      target: n,
      replace: r,
      state: a,
      preventScrollReset: i,
      relative: l,
      viewTransition: o,
    } = t === void 0 ? {} : t,
    s = Ps(),
    c = tn(),
    d = Of(e, { relative: l });
  return x.useCallback(
    (f) => {
      if (py(f, n)) {
        f.preventDefault();
        let m = r !== void 0 ? r : Ga(c) === Ga(d);
        s(e, {
          replace: m,
          state: a,
          preventScrollReset: i,
          relative: l,
          viewTransition: o,
        });
      }
    },
    [c, s, d, r, a, n, e, i, l, o],
  );
}
function L0(e) {
  let t = x.useRef(fo(e)),
    n = x.useRef(!1),
    r = tn(),
    a = x.useMemo(() => hy(r.search, n.current ? null : t.current), [r.search]),
    i = Ps(),
    l = x.useCallback(
      (o, s) => {
        const c = fo(typeof o == "function" ? o(a) : o);
        ((n.current = !0), i("?" + c, s));
      },
      [i, a],
    );
  return [a, l];
}
const Sy = "modulepreload",
  Py = function (e, t) {
    return new URL(e, t).href;
  },
  Zu = {},
  xi = function (t, n, r) {
    let a = Promise.resolve();
    if (n && n.length > 0) {
      const l = document.getElementsByTagName("link"),
        o = document.querySelector("meta[property=csp-nonce]"),
        s =
          (o == null ? void 0 : o.nonce) ||
          (o == null ? void 0 : o.getAttribute("nonce"));
      a = Promise.allSettled(
        n.map((c) => {
          if (((c = Py(c, r)), c in Zu)) return;
          Zu[c] = !0;
          const d = c.endsWith(".css"),
            f = d ? '[rel="stylesheet"]' : "";
          if (!!r)
            for (let v = l.length - 1; v >= 0; v--) {
              const w = l[v];
              if (w.href === c && (!d || w.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${c}"]${f}`)) return;
          const g = document.createElement("link");
          if (
            ((g.rel = d ? "stylesheet" : Sy),
            d || (g.as = "script"),
            (g.crossOrigin = ""),
            (g.href = c),
            s && g.setAttribute("nonce", s),
            document.head.appendChild(g),
            d)
          )
            return new Promise((v, w) => {
              (g.addEventListener("load", v),
                g.addEventListener("error", () =>
                  w(new Error(`Unable to preload CSS for ${c}`)),
                ));
            });
        }),
      );
    }
    function i(l) {
      const o = new Event("vite:preloadError", { cancelable: !0 });
      if (((o.payload = l), window.dispatchEvent(o), !o.defaultPrevented))
        throw l;
    }
    return a.then((l) => {
      for (const o of l || []) o.status === "rejected" && i(o.reason);
      return t().catch(i);
    });
  };
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cy = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Vf = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var jy = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ey = x.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: a = "",
      children: i,
      iconNode: l,
      ...o
    },
    s,
  ) =>
    x.createElement(
      "svg",
      {
        ref: s,
        ...jy,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: Vf("lucide", a),
        ...o,
      },
      [
        ...l.map(([c, d]) => x.createElement(c, d)),
        ...(Array.isArray(i) ? i : [i]),
      ],
    ),
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const H = (e, t) => {
  const n = x.forwardRef(({ className: r, ...a }, i) =>
    x.createElement(Ey, {
      ref: i,
      iconNode: t,
      className: Vf(`lucide-${Cy(e)}`, r),
      ...a,
    }),
  );
  return ((n.displayName = `${e}`), n);
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const po = H("ArrowRight", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _y = H("ArrowUpRight", [
  ["path", { d: "M7 7h10v10", key: "1tivn9" }],
  ["path", { d: "M7 17 17 7", key: "1vkiza" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ty = H("CalendarDays", [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  [
    "rect",
    { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" },
  ],
  ["path", { d: "M3 10h18", key: "8toen8" }],
  ["path", { d: "M8 14h.01", key: "6423bh" }],
  ["path", { d: "M12 14h.01", key: "1etili" }],
  ["path", { d: "M16 14h.01", key: "1gbofw" }],
  ["path", { d: "M8 18h.01", key: "lrp35t" }],
  ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ["path", { d: "M16 18h.01", key: "kzsmim" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Uf = H("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bf = H("ChevronLeft", [
  ["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Hf = H("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ny = H("Droplets", [
  [
    "path",
    {
      d: "M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-1.14 2.84-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z",
      key: "1ptgy4",
    },
  ],
  [
    "path",
    {
      d: "M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97",
      key: "1sl1rz",
    },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ry = H("Earth", [
  ["path", { d: "M21.54 15H17a2 2 0 0 0-2 2v4.54", key: "1djwo0" }],
  [
    "path",
    {
      d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
      key: "1tzkfa",
    },
  ],
  [
    "path",
    {
      d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
      key: "14pb5j",
    },
  ],
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Iy = H("Instagram", [
  [
    "rect",
    {
      width: "20",
      height: "20",
      x: "2",
      y: "2",
      rx: "5",
      ry: "5",
      key: "2e1cvw",
    },
  ],
  [
    "path",
    { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" },
  ],
  ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const My = H("Mail", [
  [
    "rect",
    { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" },
  ],
  ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Cn = H("MapPin", [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z",
    },
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const zy = H("Megaphone", [
  ["path", { d: "m3 11 18-5v12L3 14v-3z", key: "n962bs" }],
  ["path", { d: "M11.6 16.8a3 3 0 1 1-5.8-1.6", key: "1yl0tm" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ly = H("Menu", [
  ["line", { x1: "4", x2: "20", y1: "12", y2: "12", key: "1e0a9i" }],
  ["line", { x1: "4", x2: "20", y1: "6", y2: "6", key: "1owob3" }],
  ["line", { x1: "4", x2: "20", y1: "18", y2: "18", key: "yk5zj1" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Dy = H("MessageCircle", [
  ["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $f = H("Music2", [
  ["circle", { cx: "8", cy: "18", r: "4", key: "1fc0mg" }],
  ["path", { d: "M12 18V2l7 4", key: "g04rme" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wf = H("Pause", [
  [
    "rect",
    { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" },
  ],
  [
    "rect",
    { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" },
  ],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ho = H("Play", [
  ["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Ay = H("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y",
    },
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Oy = H("ShowerHead", [
  ["path", { d: "m4 4 2.5 2.5", key: "uv2vmf" }],
  ["path", { d: "M13.5 6.5a4.95 4.95 0 0 0-7 7", key: "frdkwv" }],
  ["path", { d: "M15 5 5 15", key: "1ag8rq" }],
  ["path", { d: "M14 17v.01", key: "eokfpp" }],
  ["path", { d: "M10 16v.01", key: "14uyyl" }],
  ["path", { d: "M13 13v.01", key: "1v1k97" }],
  ["path", { d: "M16 10v.01", key: "5169yg" }],
  ["path", { d: "M11 20v.01", key: "cj92p8" }],
  ["path", { d: "M17 14v.01", key: "11cswd" }],
  ["path", { d: "M20 11v.01", key: "19e0od" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kf = H("Ticket", [
  [
    "path",
    {
      d: "M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z",
      key: "qn84l0",
    },
  ],
  ["path", { d: "M13 5v2", key: "dyzc3o" }],
  ["path", { d: "M13 17v2", key: "1ont0d" }],
  ["path", { d: "M13 11v2", key: "1wjjxi" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const by = H("Volume2", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw",
    },
  ],
  ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
  ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qy = H("VolumeX", [
  [
    "path",
    {
      d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
      key: "uqj9uw",
    },
  ],
  ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
  ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qf = H("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
]);
function Gf() {
  return u.jsx("span", {
    className: "f-mark",
    children: u.jsx("img", {
      src: "./images/brand/logo.jpg",
      width: "68",
      height: "68",
      alt: "Dii Sabai BBQ Bar & Lounge",
    }),
  });
}
function te(e) {
  return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Fy = (typeof Symbol == "function" && Symbol.observable) || "@@observable",
  Ju = Fy,
  ol = () => Math.random().toString(36).substring(7).split("").join("."),
  Vy = {
    INIT: `@@redux/INIT${ol()}`,
    REPLACE: `@@redux/REPLACE${ol()}`,
    PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${ol()}`,
  },
  Za = Vy;
function Cs(e) {
  if (typeof e != "object" || e === null) return !1;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Zf(e, t, n) {
  if (typeof e != "function") throw new Error(te(2));
  if (
    (typeof t == "function" && typeof n == "function") ||
    (typeof n == "function" && typeof arguments[3] == "function")
  )
    throw new Error(te(0));
  if (
    (typeof t == "function" && typeof n > "u" && ((n = t), (t = void 0)),
    typeof n < "u")
  ) {
    if (typeof n != "function") throw new Error(te(1));
    return n(Zf)(e, t);
  }
  let r = e,
    a = t,
    i = new Map(),
    l = i,
    o = 0,
    s = !1;
  function c() {
    l === i &&
      ((l = new Map()),
      i.forEach((S, h) => {
        l.set(h, S);
      }));
  }
  function d() {
    if (s) throw new Error(te(3));
    return a;
  }
  function f(S) {
    if (typeof S != "function") throw new Error(te(4));
    if (s) throw new Error(te(5));
    let h = !0;
    c();
    const p = o++;
    return (
      l.set(p, S),
      function () {
        if (h) {
          if (s) throw new Error(te(6));
          ((h = !1), c(), l.delete(p), (i = null));
        }
      }
    );
  }
  function m(S) {
    if (!Cs(S)) throw new Error(te(7));
    if (typeof S.type > "u") throw new Error(te(8));
    if (typeof S.type != "string") throw new Error(te(17));
    if (s) throw new Error(te(9));
    try {
      ((s = !0), (a = r(a, S)));
    } finally {
      s = !1;
    }
    return (
      (i = l).forEach((p) => {
        p();
      }),
      S
    );
  }
  function g(S) {
    if (typeof S != "function") throw new Error(te(10));
    ((r = S), m({ type: Za.REPLACE }));
  }
  function v() {
    const S = f;
    return {
      subscribe(h) {
        if (typeof h != "object" || h === null) throw new Error(te(11));
        function p() {
          const k = h;
          k.next && k.next(d());
        }
        return (p(), { unsubscribe: S(p) });
      },
      [Ju]() {
        return this;
      },
    };
  }
  return (
    m({ type: Za.INIT }),
    { dispatch: m, subscribe: f, getState: d, replaceReducer: g, [Ju]: v }
  );
}
function Uy(e) {
  Object.keys(e).forEach((t) => {
    const n = e[t];
    if (typeof n(void 0, { type: Za.INIT }) > "u") throw new Error(te(12));
    if (typeof n(void 0, { type: Za.PROBE_UNKNOWN_ACTION() }) > "u")
      throw new Error(te(13));
  });
}
function By(e) {
  const t = Object.keys(e),
    n = {};
  for (let i = 0; i < t.length; i++) {
    const l = t[i];
    typeof e[l] == "function" && (n[l] = e[l]);
  }
  const r = Object.keys(n);
  let a;
  try {
    Uy(n);
  } catch (i) {
    a = i;
  }
  return function (l = {}, o) {
    if (a) throw a;
    let s = !1;
    const c = {};
    for (let d = 0; d < r.length; d++) {
      const f = r[d],
        m = n[f],
        g = l[f],
        v = m(g, o);
      if (typeof v > "u") throw (o && o.type, new Error(te(14)));
      ((c[f] = v), (s = s || v !== g));
    }
    return ((s = s || r.length !== Object.keys(l).length), s ? c : l);
  };
}
function Ja(...e) {
  return e.length === 0
    ? (t) => t
    : e.length === 1
      ? e[0]
      : e.reduce(
          (t, n) =>
            (...r) =>
              t(n(...r)),
        );
}
function Hy(...e) {
  return (t) => (n, r) => {
    const a = t(n, r);
    let i = () => {
      throw new Error(te(15));
    };
    const l = { getState: a.getState, dispatch: (s, ...c) => i(s, ...c) },
      o = e.map((s) => s(l));
    return ((i = Ja(...o)(a.dispatch)), { ...a, dispatch: i });
  };
}
function $y(e) {
  return Cs(e) && "type" in e && typeof e.type == "string";
}
var Jf = Symbol.for("immer-nothing"),
  Yu = Symbol.for("immer-draftable"),
  ue = Symbol.for("immer-state");
function Ve(e, ...t) {
  throw new Error(
    `[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`,
  );
}
var Pe = Object,
  Mn = Pe.getPrototypeOf,
  Ya = "constructor",
  Si = "prototype",
  mo = "configurable",
  Xa = "enumerable",
  xa = "writable",
  Rr = "value",
  ut = (e) => !!e && !!e[ue];
function Ae(e) {
  var t;
  return e
    ? Yf(e) ||
        Ci(e) ||
        !!e[Yu] ||
        !!((t = e[Ya]) != null && t[Yu]) ||
        ji(e) ||
        Ei(e)
    : !1;
}
var Wy = Pe[Si][Ya].toString(),
  Xu = new WeakMap();
function Yf(e) {
  if (!e || !js(e)) return !1;
  const t = Mn(e);
  if (t === null || t === Pe[Si]) return !0;
  const n = Pe.hasOwnProperty.call(t, Ya) && t[Ya];
  if (n === Object) return !0;
  if (!an(n)) return !1;
  let r = Xu.get(n);
  return (
    r === void 0 && ((r = Function.toString.call(n)), Xu.set(n, r)),
    r === Wy
  );
}
function Pi(e, t, n = !0) {
  Qr(e) === 0
    ? (n ? Reflect.ownKeys(e) : Pe.keys(e)).forEach((a) => {
        t(a, e[a], e);
      })
    : e.forEach((r, a) => t(a, r, e));
}
function Qr(e) {
  const t = e[ue];
  return t ? t.type_ : Ci(e) ? 1 : ji(e) ? 2 : Ei(e) ? 3 : 0;
}
var sl = (e, t, n = Qr(e)) =>
    n === 2 ? e.has(t) : Pe[Si].hasOwnProperty.call(e, t),
  yo = (e, t, n = Qr(e)) => (n === 2 ? e.get(t) : e[t]),
  ei = (e, t, n, r = Qr(e)) => {
    r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : (e[t] = n);
  };
function Ky(e, t) {
  return e === t ? e !== 0 || 1 / e === 1 / t : e !== e && t !== t;
}
var Ci = Array.isArray,
  ji = (e) => e instanceof Map,
  Ei = (e) => e instanceof Set,
  js = (e) => typeof e == "object",
  an = (e) => typeof e == "function",
  ul = (e) => typeof e == "boolean";
function qy(e) {
  const t = +e;
  return Number.isInteger(t) && String(t) === e;
}
var tt = (e) => e.copy_ || e.base_,
  Es = (e) => (e.modified_ ? e.copy_ : e.base_);
function go(e, t) {
  if (ji(e)) return new Map(e);
  if (Ei(e)) return new Set(e);
  if (Ci(e)) return Array[Si].slice.call(e);
  const n = Yf(e);
  if (t === !0 || (t === "class_only" && !n)) {
    const r = Pe.getOwnPropertyDescriptors(e);
    delete r[ue];
    let a = Reflect.ownKeys(r);
    for (let i = 0; i < a.length; i++) {
      const l = a[i],
        o = r[l];
      (o[xa] === !1 && ((o[xa] = !0), (o[mo] = !0)),
        (o.get || o.set) &&
          (r[l] = { [mo]: !0, [xa]: !0, [Xa]: o[Xa], [Rr]: e[l] }));
    }
    return Pe.create(Mn(e), r);
  } else {
    const r = Mn(e);
    if (r !== null && n) return { ...e };
    const a = Pe.create(r);
    return Pe.assign(a, e);
  }
}
function _s(e, t = !1) {
  return (
    _i(e) ||
      ut(e) ||
      !Ae(e) ||
      (Qr(e) > 1 &&
        Pe.defineProperties(e, { set: ia, add: ia, clear: ia, delete: ia }),
      Pe.freeze(e),
      t &&
        Pi(
          e,
          (n, r) => {
            _s(r, !0);
          },
          !1,
        )),
    e
  );
}
function Gy() {
  Ve(2);
}
var ia = { [Rr]: Gy };
function _i(e) {
  return e === null || !js(e) ? !0 : Pe.isFrozen(e);
}
var ti = "MapSet",
  vo = "Patches",
  ec = "ArrayMethods",
  Xf = {};
function Jt(e) {
  const t = Xf[e];
  return (t || Ve(0, e), t);
}
var tc = (e) => !!Xf[e],
  Ir,
  ep = () => Ir,
  Zy = (e, t) => ({
    drafts_: [],
    parent_: e,
    immer_: t,
    canAutoFreeze_: !0,
    unfinalizedDrafts_: 0,
    handledSet_: new Set(),
    processedForPatches_: new Set(),
    mapSetPlugin_: tc(ti) ? Jt(ti) : void 0,
    arrayMethodsPlugin_: tc(ec) ? Jt(ec) : void 0,
  });
function nc(e, t) {
  t &&
    ((e.patchPlugin_ = Jt(vo)),
    (e.patches_ = []),
    (e.inversePatches_ = []),
    (e.patchListener_ = t));
}
function ko(e) {
  (wo(e), e.drafts_.forEach(Jy), (e.drafts_ = null));
}
function wo(e) {
  e === Ir && (Ir = e.parent_);
}
var rc = (e) => (Ir = Zy(Ir, e));
function Jy(e) {
  const t = e[ue];
  t.type_ === 0 || t.type_ === 1 ? t.revoke_() : (t.revoked_ = !0);
}
function ac(e, t) {
  t.unfinalizedDrafts_ = t.drafts_.length;
  const n = t.drafts_[0];
  if (e !== void 0 && e !== n) {
    (n[ue].modified_ && (ko(t), Ve(4)), Ae(e) && (e = ic(t, e)));
    const { patchPlugin_: a } = t;
    a && a.generateReplacementPatches_(n[ue].base_, e, t);
  } else e = ic(t, n);
  return (
    Yy(t, e, !0),
    ko(t),
    t.patches_ && t.patchListener_(t.patches_, t.inversePatches_),
    e !== Jf ? e : void 0
  );
}
function ic(e, t) {
  if (_i(t)) return t;
  const n = t[ue];
  if (!n) return ni(t, e.handledSet_, e);
  if (!Ti(n, e)) return t;
  if (!n.modified_) return n.base_;
  if (!n.finalized_) {
    const { callbacks_: r } = n;
    if (r) for (; r.length > 0; ) r.pop()(e);
    rp(n, e);
  }
  return n.copy_;
}
function Yy(e, t, n = !1) {
  !e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && _s(t, n);
}
function tp(e) {
  ((e.finalized_ = !0), e.scope_.unfinalizedDrafts_--);
}
var Ti = (e, t) => e.scope_ === t,
  Xy = [];
function np(e, t, n, r) {
  const a = tt(e),
    i = e.type_;
  if (r !== void 0 && yo(a, r, i) === t) {
    ei(a, r, n, i);
    return;
  }
  if (!e.draftLocations_) {
    const o = (e.draftLocations_ = new Map());
    Pi(a, (s, c) => {
      if (ut(c)) {
        const d = o.get(c) || [];
        (d.push(s), o.set(c, d));
      }
    });
  }
  const l = e.draftLocations_.get(t) ?? Xy;
  for (const o of l) ei(a, o, n, i);
}
function eg(e, t, n) {
  e.callbacks_.push(function (a) {
    var o;
    const i = t;
    if (!i || !Ti(i, a)) return;
    (o = a.mapSetPlugin_) == null || o.fixSetContents(i);
    const l = Es(i);
    (np(e, i.draft_ ?? i, l, n), rp(i, a));
  });
}
function rp(e, t) {
  var r;
  if (
    e.modified_ &&
    !e.finalized_ &&
    (e.type_ === 3 ||
      (e.type_ === 1 && e.allIndicesReassigned_) ||
      (((r = e.assigned_) == null ? void 0 : r.size) ?? 0) > 0)
  ) {
    const { patchPlugin_: a } = t;
    if (a) {
      const i = a.getPath(e);
      i && a.generatePatches_(e, i, t);
    }
    tp(e);
  }
}
function tg(e, t, n) {
  const { scope_: r } = e;
  if (ut(n)) {
    const a = n[ue];
    Ti(a, r) &&
      a.callbacks_.push(function () {
        Sa(e);
        const l = Es(a);
        np(e, n, l, t);
      });
  } else
    Ae(n) &&
      e.callbacks_.push(function () {
        const i = tt(e);
        e.type_ === 3
          ? i.has(n) && ni(n, r.handledSet_, r)
          : yo(i, t, e.type_) === n &&
            r.drafts_.length > 1 &&
            (e.assigned_.get(t) ?? !1) === !0 &&
            e.copy_ &&
            ni(yo(e.copy_, t, e.type_), r.handledSet_, r);
      });
}
function ni(e, t, n) {
  return (
    (!n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1) ||
      ut(e) ||
      t.has(e) ||
      !Ae(e) ||
      _i(e) ||
      (t.add(e),
      Pi(e, (r, a) => {
        if (ut(a)) {
          const i = a[ue];
          if (Ti(i, n)) {
            const l = Es(i);
            (ei(e, r, l, e.type_), tp(i));
          }
        } else Ae(a) && ni(a, t, n);
      })),
    e
  );
}
function ng(e, t) {
  const n = Ci(e),
    r = {
      type_: n ? 1 : 0,
      scope_: t ? t.scope_ : ep(),
      modified_: !1,
      finalized_: !1,
      assigned_: void 0,
      parent_: t,
      base_: e,
      draft_: null,
      copy_: null,
      revoke_: null,
      isManual_: !1,
      callbacks_: void 0,
    };
  let a = r,
    i = ri;
  n && ((a = [r]), (i = Mr));
  const { revoke: l, proxy: o } = Proxy.revocable(a, i);
  return ((r.draft_ = o), (r.revoke_ = l), [o, r]);
}
var ri = {
    get(e, t) {
      if (t === ue) return e;
      let n = e.scope_.arrayMethodsPlugin_;
      const r = e.type_ === 1 && typeof t == "string";
      if (r && n != null && n.isArrayOperationMethod(t))
        return n.createMethodInterceptor(e, t);
      const a = tt(e);
      if (!sl(a, t, e.type_)) return ag(e, a, t);
      const i = a[t];
      if (
        e.finalized_ ||
        !Ae(i) ||
        (r &&
          e.operationMethod &&
          n != null &&
          n.isMutatingArrayMethod(e.operationMethod) &&
          qy(t))
      )
        return i;
      if (i === cl(e.base_, t) || rg(e, t, i)) {
        Sa(e);
        const l = e.type_ === 1 ? +t : t,
          o = So(e.scope_, i, e, l);
        return (e.copy_[l] = o);
      }
      return i;
    },
    has(e, t) {
      return t in tt(e);
    },
    ownKeys(e) {
      return Reflect.ownKeys(tt(e));
    },
    set(e, t, n) {
      const r = ap(tt(e), t);
      if (r != null && r.set) return (r.set.call(e.draft_, n), !0);
      if (!e.modified_) {
        const a = cl(tt(e), t),
          i = a == null ? void 0 : a[ue];
        if (i && i.base_ === n)
          return ((e.copy_[t] = n), e.assigned_.delete(t), !0);
        if (Ky(n, a) && (n !== void 0 || sl(e.base_, t, e.type_))) return !0;
        (Sa(e), xo(e));
      }
      return (
        (e.copy_[t] === n && (n !== void 0 || sl(e.copy_, t, e.type_))) ||
          (Number.isNaN(n) && Number.isNaN(e.copy_[t])) ||
          ((e.copy_[t] = n), e.assigned_.set(t, !0), tg(e, t, n)),
        !0
      );
    },
    deleteProperty(e, t) {
      return (
        Sa(e),
        cl(e.base_, t) !== void 0 || t in e.base_
          ? (e.assigned_.set(t, !1), xo(e))
          : e.assigned_.delete(t),
        e.copy_ && delete e.copy_[t],
        !0
      );
    },
    getOwnPropertyDescriptor(e, t) {
      const n = tt(e),
        r = Reflect.getOwnPropertyDescriptor(n, t);
      return (
        r && {
          [xa]: !0,
          [mo]: e.type_ !== 1 || t !== "length",
          [Xa]: r[Xa],
          [Rr]: n[t],
        }
      );
    },
    defineProperty() {
      Ve(11);
    },
    getPrototypeOf(e) {
      return Mn(e.base_);
    },
    setPrototypeOf() {
      Ve(12);
    },
  },
  Mr = {};
for (let e in ri) {
  let t = ri[e];
  Mr[e] = function () {
    const n = arguments;
    return ((n[0] = n[0][0]), t.apply(this, n));
  };
}
Mr.deleteProperty = function (e, t) {
  return Mr.set.call(this, e, t, void 0);
};
Mr.set = function (e, t, n) {
  return ri.set.call(this, e[0], t, n, e[0]);
};
function cl(e, t) {
  const n = e[ue];
  return (n ? tt(n) : e)[t];
}
function rg(e, t, n) {
  var r;
  return e.type_ !== 1 ||
    !e.allIndicesReassigned_ ||
    ((r = e.assigned_) != null && r.get(t)) ||
    !Ae(n) ||
    n[ue]
    ? !1
    : e.baseRefs_.has(n);
}
function ag(e, t, n) {
  var a;
  const r = ap(t, n);
  return r
    ? Rr in r
      ? r[Rr]
      : (a = r.get) == null
        ? void 0
        : a.call(e.draft_)
    : void 0;
}
function ap(e, t) {
  if (!(t in e)) return;
  let n = Mn(e);
  for (; n; ) {
    const r = Object.getOwnPropertyDescriptor(n, t);
    if (r) return r;
    n = Mn(n);
  }
}
function xo(e) {
  e.modified_ || ((e.modified_ = !0), e.parent_ && xo(e.parent_));
}
function Sa(e) {
  e.copy_ ||
    ((e.assigned_ = new Map()),
    (e.copy_ = go(e.base_, e.scope_.immer_.useStrictShallowCopy_)));
}
var ig = class {
  constructor(e) {
    ((this.autoFreeze_ = !0),
      (this.useStrictShallowCopy_ = !1),
      (this.useStrictIteration_ = !1),
      (this.produce = (t, n, r) => {
        if (an(t) && !an(n)) {
          const i = n;
          n = t;
          const l = this;
          return function (s = i, ...c) {
            return l.produce(s, (d) => n.call(this, d, ...c));
          };
        }
        (an(n) || Ve(6), r !== void 0 && !an(r) && Ve(7));
        let a;
        if (Ae(t)) {
          const i = rc(this),
            l = So(i, t, void 0);
          let o = !0;
          try {
            ((a = n(l)), (o = !1));
          } finally {
            o ? ko(i) : wo(i);
          }
          return (nc(i, r), ac(a, i));
        } else if (!t || !js(t)) {
          if (
            ((a = n(t)),
            a === void 0 && (a = t),
            a === Jf && (a = void 0),
            this.autoFreeze_ && _s(a, !0),
            r)
          ) {
            const i = [],
              l = [];
            (Jt(vo).generateReplacementPatches_(t, a, {
              patches_: i,
              inversePatches_: l,
            }),
              r(i, l));
          }
          return a;
        } else Ve(1, t);
      }),
      (this.produceWithPatches = (t, n) => {
        if (an(t))
          return (l, ...o) => this.produceWithPatches(l, (s) => t(s, ...o));
        let r, a;
        return [
          this.produce(t, n, (l, o) => {
            ((r = l), (a = o));
          }),
          r,
          a,
        ];
      }),
      ul(e == null ? void 0 : e.autoFreeze) && this.setAutoFreeze(e.autoFreeze),
      ul(e == null ? void 0 : e.useStrictShallowCopy) &&
        this.setUseStrictShallowCopy(e.useStrictShallowCopy),
      ul(e == null ? void 0 : e.useStrictIteration) &&
        this.setUseStrictIteration(e.useStrictIteration));
  }
  createDraft(e) {
    (Ae(e) || Ve(8), ut(e) && (e = lg(e)));
    const t = rc(this),
      n = So(t, e, void 0);
    return ((n[ue].isManual_ = !0), wo(t), n);
  }
  finishDraft(e, t) {
    const n = e && e[ue];
    (!n || !n.isManual_) && Ve(9);
    const { scope_: r } = n;
    return (nc(r, t), ac(void 0, r));
  }
  setAutoFreeze(e) {
    this.autoFreeze_ = e;
  }
  setUseStrictShallowCopy(e) {
    this.useStrictShallowCopy_ = e;
  }
  setUseStrictIteration(e) {
    this.useStrictIteration_ = e;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(e, t) {
    let n;
    for (n = t.length - 1; n >= 0; n--) {
      const a = t[n];
      if (a.path.length === 0 && a.op === "replace") {
        e = a.value;
        break;
      }
    }
    n > -1 && (t = t.slice(n + 1));
    const r = Jt(vo).applyPatches_;
    return ut(e) ? r(e, t) : this.produce(e, (a) => r(a, t));
  }
};
function So(e, t, n, r) {
  const [a, i] = ji(t)
    ? Jt(ti).proxyMap_(t, n)
    : Ei(t)
      ? Jt(ti).proxySet_(t, n)
      : ng(t, n);
  return (
    ((n == null ? void 0 : n.scope_) ?? ep()).drafts_.push(a),
    (i.callbacks_ = (n == null ? void 0 : n.callbacks_) ?? []),
    (i.key_ = r),
    n && r !== void 0
      ? eg(n, i, r)
      : i.callbacks_.push(function (s) {
          var d;
          (d = s.mapSetPlugin_) == null || d.fixSetContents(i);
          const { patchPlugin_: c } = s;
          i.modified_ && c && c.generatePatches_(i, [], s);
        }),
    a
  );
}
function lg(e) {
  return (ut(e) || Ve(10, e), ip(e));
}
function ip(e) {
  if (!Ae(e) || _i(e)) return e;
  const t = e[ue];
  let n,
    r = !0;
  if (t) {
    if (!t.modified_) return t.base_;
    ((t.finalized_ = !0),
      (n = go(e, t.scope_.immer_.useStrictShallowCopy_)),
      (r = t.scope_.immer_.shouldUseStrictIteration()));
  } else n = go(e, !0);
  return (
    Pi(
      n,
      (a, i) => {
        ei(n, a, ip(i));
      },
      r,
    ),
    t && (t.finalized_ = !1),
    n
  );
}
var dl = globalThis.Iterator;
dl == null || dl.from;
var og = new ig(),
  lp = og.produce;
function op(e) {
  return ({ dispatch: n, getState: r }) =>
    (a) =>
    (i) =>
      typeof i == "function" ? i(n, r, e) : a(i);
}
var sg = op(),
  ug = op;
const cg =
    typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__
      : function () {
          if (arguments.length !== 0)
            return typeof arguments[0] == "object"
              ? Ja
              : Ja.apply(null, arguments);
        },
  dg = (e) => e && typeof e.match == "function";
function ur(e, t) {
  function n(...r) {
    if (t) {
      let a = t(...r);
      if (!a) throw new Error(Je(0));
      return {
        type: e,
        payload: a.payload,
        ...("meta" in a && { meta: a.meta }),
        ...("error" in a && { error: a.error }),
      };
    }
    return { type: e, payload: r[0] };
  }
  return (
    (n.toString = () => `${e}`),
    (n.type = e),
    (n.match = (r) => $y(r) && r.type === e),
    n
  );
}
var sp = class Xn extends Array {
  constructor(...t) {
    (super(...t), Object.setPrototypeOf(this, Xn.prototype));
  }
  static get [Symbol.species]() {
    return Xn;
  }
  concat(...t) {
    return super.concat.apply(this, t);
  }
  prepend(...t) {
    return t.length === 1 && Array.isArray(t[0])
      ? new Xn(...t[0].concat(this))
      : new Xn(...t.concat(this));
  }
};
function lc(e) {
  return Ae(e) ? lp(e, () => {}) : e;
}
function la(e, t, n) {
  return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function fg(e) {
  return typeof e == "boolean";
}
const pg = () =>
    function (t) {
      const {
        thunk: n = !0,
        immutableCheck: r = !0,
        serializableCheck: a = !0,
        actionCreatorCheck: i = !0,
      } = t ?? {};
      let l = new sp();
      return (n && (fg(n) ? l.push(sg) : l.push(ug(n.extraArgument))), l);
    },
  hg = "RTK_autoBatch",
  oc = (e) => (t) => {
    setTimeout(t, e);
  },
  mg = (e, t) => (n) => {
    let r = !1,
      a,
      i;
    const l = () => {
      r || ((r = !0), cancelAnimationFrame(a), clearTimeout(i), n());
    };
    ((a = e(l)), (i = setTimeout(l, t)));
  },
  yg =
    (e = { type: "raf" }) =>
    (t) =>
    (...n) => {
      const r = t(...n);
      let a = !0,
        i = !1,
        l = !1;
      const o = new Set(),
        s =
          e.type === "tick"
            ? queueMicrotask
            : e.type === "raf"
              ? typeof window < "u" && window.requestAnimationFrame
                ? mg(window.requestAnimationFrame, 100)
                : oc(10)
              : e.type === "callback"
                ? e.queueNotification
                : oc(e.timeout),
        c = () => {
          ((l = !1), i && ((i = !1), o.forEach((d) => d())));
        };
      return Object.assign({}, r, {
        subscribe(d) {
          const f = () => a && d(),
            m = r.subscribe(f);
          return (
            o.add(d),
            () => {
              (m(), o.delete(d));
            }
          );
        },
        dispatch(d) {
          var f;
          try {
            return (
              (a = !((f = d == null ? void 0 : d.meta) != null && f[hg])),
              (i = !a),
              i && (l || ((l = !0), s(c))),
              r.dispatch(d)
            );
          } finally {
            a = !0;
          }
        },
      });
    },
  gg = (e) =>
    function (n) {
      const { autoBatch: r = !0 } = n ?? {};
      let a = new sp(e);
      return (r && a.push(yg(typeof r == "object" ? r : void 0)), a);
    };
function vg(e) {
  const t = pg(),
    {
      reducer: n = void 0,
      middleware: r,
      devTools: a = !0,
      preloadedState: i = void 0,
      enhancers: l = void 0,
    } = e || {};
  let o;
  if (typeof n == "function") o = n;
  else if (Cs(n)) o = By(n);
  else throw new Error(Je(1));
  let s;
  typeof r == "function" ? (s = r(t)) : (s = t());
  let c = Ja;
  a && (c = cg({ trace: !1, ...(typeof a == "object" && a) }));
  const d = Hy(...s),
    f = gg(d);
  let m = typeof l == "function" ? l(f) : f();
  const g = c(...m);
  return Zf(o, i, g);
}
function up(e) {
  const t = {},
    n = [];
  let r;
  const a = {
    addCase(i, l) {
      const o = typeof i == "string" ? i : i.type;
      if (!o) throw new Error(Je(28));
      if (o in t) throw new Error(Je(29));
      return ((t[o] = l), a);
    },
    addAsyncThunk(i, l) {
      return (
        l.pending && (t[i.pending.type] = l.pending),
        l.rejected && (t[i.rejected.type] = l.rejected),
        l.fulfilled && (t[i.fulfilled.type] = l.fulfilled),
        l.settled && n.push({ matcher: i.settled, reducer: l.settled }),
        a
      );
    },
    addMatcher(i, l) {
      return (n.push({ matcher: i, reducer: l }), a);
    },
    addDefaultCase(i) {
      return ((r = i), a);
    },
  };
  return (e(a), [t, n, r]);
}
function kg(e) {
  return typeof e == "function";
}
function wg(e, t) {
  let [n, r, a] = up(t),
    i;
  if (kg(e)) i = () => lc(e());
  else {
    const o = lc(e);
    i = () => o;
  }
  function l(o = i(), s) {
    let c = [
      n[s.type],
      ...r.filter(({ matcher: d }) => d(s)).map(({ reducer: d }) => d),
    ];
    return (
      c.filter((d) => !!d).length === 0 && (c = [a]),
      c.reduce((d, f) => {
        if (f)
          if (ut(d)) {
            const m = f(d, s);
            return m === void 0 ? d : m;
          } else {
            if (Ae(d)) return lp(d, (m) => f(m, s));
            {
              const m = f(d, s);
              if (m === void 0) {
                if (d === null) return d;
                throw new Error(Je(9));
              }
              return m;
            }
          }
        return d;
      }, o)
    );
  }
  return ((l.getInitialState = i), l);
}
const xg = (e, t) => (dg(e) ? e.match(t) : e(t));
function Sg(...e) {
  return (t) => e.some((n) => xg(n, t));
}
let Pg = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW",
  Cg = (e = 21) => {
    let t = "",
      n = e;
    for (; n--; ) t += Pg[(Math.random() * 64) | 0];
    return t;
  };
const jg = ["name", "message", "stack", "code"];
var fl = class {
    constructor(e, t) {
      bt(this, "payload");
      bt(this, "meta");
      bt(this, "_type");
      ((this.payload = e), (this.meta = t));
    }
  },
  sc = class {
    constructor(e, t) {
      bt(this, "payload");
      bt(this, "meta");
      bt(this, "_type");
      ((this.payload = e), (this.meta = t));
    }
  };
const Eg = (e) => {
    if (typeof e == "object" && e !== null) {
      const t = {};
      for (const n of jg) typeof e[n] == "string" && (t[n] = e[n]);
      return t;
    }
    return { message: String(e) };
  },
  uc = "External signal was aborted",
  Te = (() => {
    function e(t, n, r) {
      const a = ur(t + "/fulfilled", (s, c, d, f) => ({
          payload: s,
          meta: {
            ...(f || {}),
            arg: d,
            requestId: c,
            requestStatus: "fulfilled",
          },
        })),
        i = ur(t + "/pending", (s, c, d) => ({
          payload: void 0,
          meta: {
            ...(d || {}),
            arg: c,
            requestId: s,
            requestStatus: "pending",
          },
        })),
        l = ur(t + "/rejected", (s, c, d, f, m) => ({
          payload: f,
          error: ((r && r.serializeError) || Eg)(s || "Rejected"),
          meta: {
            ...(m || {}),
            arg: d,
            requestId: c,
            rejectedWithValue: f !== void 0,
            requestStatus: "rejected",
            aborted: (s == null ? void 0 : s.name) === "AbortError",
            condition: (s == null ? void 0 : s.name) === "ConditionError",
          },
        }));
      function o(s, { signal: c } = {}) {
        return (d, f, m) => {
          const g = r != null && r.idGenerator ? r.idGenerator(s) : Cg(),
            v = new AbortController();
          let w, S;
          function h(y) {
            ((S = y), v.abort());
          }
          c &&
            (c.aborted
              ? h(uc)
              : c.addEventListener("abort", () => h(uc), { once: !0 }));
          const p = (async function () {
            var k, P;
            let y;
            try {
              let j =
                (k = r == null ? void 0 : r.condition) == null
                  ? void 0
                  : k.call(r, s, { getState: f, extra: m });
              if ((Tg(j) && (j = await j), j === !1))
                throw {
                  name: "ConditionError",
                  message: "Aborted due to condition callback returning false.",
                };
              if (v.signal.aborted)
                throw { name: "AbortError", message: S || "Aborted" };
              const _ = new Promise((E, R) => {
                ((w = () => {
                  R({ name: "AbortError", message: S || "Aborted" });
                }),
                  v.signal.addEventListener("abort", w, { once: !0 }));
              });
              (d(
                i(
                  g,
                  s,
                  (P = r == null ? void 0 : r.getPendingMeta) == null
                    ? void 0
                    : P.call(
                        r,
                        { requestId: g, arg: s },
                        { getState: f, extra: m },
                      ),
                ),
              ),
                (y = await Promise.race([
                  _,
                  Promise.resolve(
                    n(s, {
                      dispatch: d,
                      getState: f,
                      extra: m,
                      requestId: g,
                      signal: v.signal,
                      abort: h,
                      rejectWithValue: (E, R) => new fl(E, R),
                      fulfillWithValue: (E, R) => new sc(E, R),
                    }),
                  ).then((E) => {
                    if (E instanceof fl) throw E;
                    return E instanceof sc
                      ? a(E.payload, g, s, E.meta)
                      : a(E, g, s);
                  }),
                ])));
            } catch (j) {
              y =
                j instanceof fl ? l(null, g, s, j.payload, j.meta) : l(j, g, s);
            } finally {
              w && v.signal.removeEventListener("abort", w);
            }
            return (
              (r &&
                !r.dispatchConditionRejection &&
                l.match(y) &&
                y.meta.condition) ||
                d(y),
              y
            );
          })();
          return Object.assign(p, {
            abort: h,
            requestId: g,
            arg: s,
            unwrap() {
              return p.then(_g);
            },
          });
        };
      }
      return Object.assign(o, {
        pending: i,
        rejected: l,
        fulfilled: a,
        settled: Sg(l, a),
        typePrefix: t,
      });
    }
    return ((e.withTypes = () => e), e);
  })();
function _g(e) {
  if (e.meta && e.meta.rejectedWithValue) throw e.payload;
  if (e.error) throw e.error;
  return e.payload;
}
function Tg(e) {
  return e !== null && typeof e == "object" && typeof e.then == "function";
}
const Ng = Symbol.for("rtk-slice-createasyncthunk");
function Rg(e, t) {
  return `${e}/${t}`;
}
function Ig({ creators: e } = {}) {
  var n;
  const t = (n = e == null ? void 0 : e.asyncThunk) == null ? void 0 : n[Ng];
  return function (a) {
    const { name: i, reducerPath: l = i } = a;
    if (!i) throw new Error(Je(11));
    const o =
        (typeof a.reducers == "function" ? a.reducers(zg()) : a.reducers) || {},
      s = Object.keys(o),
      c = {
        sliceCaseReducersByName: {},
        sliceCaseReducersByType: {},
        actionCreators: {},
        sliceMatchers: [],
      },
      d = {
        addCase(k, P) {
          const j = typeof k == "string" ? k : k.type;
          if (!j) throw new Error(Je(12));
          if (j in c.sliceCaseReducersByType) throw new Error(Je(13));
          return ((c.sliceCaseReducersByType[j] = P), d);
        },
        addMatcher(k, P) {
          return (c.sliceMatchers.push({ matcher: k, reducer: P }), d);
        },
        exposeAction(k, P) {
          return ((c.actionCreators[k] = P), d);
        },
        exposeCaseReducer(k, P) {
          return ((c.sliceCaseReducersByName[k] = P), d);
        },
      };
    s.forEach((k) => {
      const P = o[k],
        j = {
          reducerName: k,
          type: Rg(i, k),
          createNotation: typeof a.reducers == "function",
        };
      Dg(P) ? Og(j, P, d, t) : Lg(j, P, d);
    });
    function f() {
      const [k = {}, P = [], j = void 0] =
          typeof a.extraReducers == "function"
            ? up(a.extraReducers)
            : [a.extraReducers],
        _ = { ...k, ...c.sliceCaseReducersByType };
      return wg(a.initialState, (E) => {
        for (let R in _) E.addCase(R, _[R]);
        for (let R of c.sliceMatchers) E.addMatcher(R.matcher, R.reducer);
        for (let R of P) E.addMatcher(R.matcher, R.reducer);
        j && E.addDefaultCase(j);
      });
    }
    const m = (k) => k,
      g = new Map(),
      v = new WeakMap();
    let w;
    function S(k, P) {
      return (w || (w = f()), w(k, P));
    }
    function h() {
      return (w || (w = f()), w.getInitialState());
    }
    function p(k, P = !1) {
      function j(E) {
        let R = E[k];
        return (typeof R > "u" && P && (R = la(v, j, h)), R);
      }
      function _(E = m) {
        return la(
          la(g, P, () => new WeakMap()),
          E,
          () => {
            const R = {};
            for (const [z, we] of Object.entries(a.selectors ?? {}))
              R[z] = Mg(we, E, () => la(v, E, h), P);
            return R;
          },
        );
      }
      return {
        reducerPath: k,
        getSelectors: _,
        get selectors() {
          return _(j);
        },
        selectSlice: j,
      };
    }
    const y = {
      name: i,
      reducer: S,
      actions: c.actionCreators,
      caseReducers: c.sliceCaseReducersByName,
      getInitialState: h,
      ...p(l),
      injectInto(k, { reducerPath: P, ...j } = {}) {
        const _ = P ?? l;
        return (
          k.inject({ reducerPath: _, reducer: S }, j),
          { ...y, ...p(_, !0) }
        );
      },
    };
    return y;
  };
}
function Mg(e, t, n, r) {
  function a(i, ...l) {
    let o = t(i);
    return (typeof o > "u" && r && (o = n()), e(o, ...l));
  }
  return ((a.unwrapped = e), a);
}
const Ts = Ig();
function zg() {
  function e(t, n) {
    return { _reducerDefinitionType: "asyncThunk", payloadCreator: t, ...n };
  }
  return (
    (e.withTypes = () => e),
    {
      reducer(t) {
        return Object.assign(
          {
            [t.name](...n) {
              return t(...n);
            },
          }[t.name],
          { _reducerDefinitionType: "reducer" },
        );
      },
      preparedReducer(t, n) {
        return {
          _reducerDefinitionType: "reducerWithPrepare",
          prepare: t,
          reducer: n,
        };
      },
      asyncThunk: e,
    }
  );
}
function Lg({ type: e, reducerName: t, createNotation: n }, r, a) {
  let i, l;
  if ("reducer" in r) {
    if (n && !Ag(r)) throw new Error(Je(17));
    ((i = r.reducer), (l = r.prepare));
  } else i = r;
  a.addCase(e, i)
    .exposeCaseReducer(t, i)
    .exposeAction(t, l ? ur(e, l) : ur(e));
}
function Dg(e) {
  return e._reducerDefinitionType === "asyncThunk";
}
function Ag(e) {
  return e._reducerDefinitionType === "reducerWithPrepare";
}
function Og({ type: e, reducerName: t }, n, r, a) {
  if (!a) throw new Error(Je(18));
  const {
      payloadCreator: i,
      fulfilled: l,
      pending: o,
      rejected: s,
      settled: c,
      options: d,
    } = n,
    f = a(e, i, d);
  (r.exposeAction(t, f),
    l && r.addCase(f.fulfilled, l),
    o && r.addCase(f.pending, o),
    s && r.addCase(f.rejected, s),
    c && r.addMatcher(f.settled, c),
    r.exposeCaseReducer(t, {
      fulfilled: l || oa,
      pending: o || oa,
      rejected: s || oa,
      settled: c || oa,
    }));
}
function oa() {}
function Je(e) {
  return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
function cp() {
  return "";
}
function cc(e) {
  e
    ? localStorage.setItem("songkran_admin_token", e)
    : localStorage.removeItem("songkran_admin_token");
}
async function Ne(e, t = {}) {
  return (
    await xi(
      async () => {
        const { demoRequest: n } = await import("./demo-Dd-FhGbf.js");
        return { demoRequest: n };
      },
      [],
      import.meta.url,
    )
  ).demoRequest(e, t);
}
function Ye() {
  const e = cp();
  return e ? { Authorization: `Bearer ${e}`, "x-api-key": e } : {};
}
const bg = {
    token: cp(),
    admin: null,
    dashboard: null,
    transactions: [],
    resources: {},
    loading: !1,
    error: "",
    notification: null,
  },
  dc = {
    "admin/createResource": {
      success: "Data berhasil ditambahkan.",
      error: "Gagal menambahkan data.",
    },
    "admin/updateResource": {
      success: "Data berhasil diperbarui.",
      error: "Gagal memperbarui data.",
    },
    "admin/deleteResource": {
      success: "Data berhasil dihapus.",
      error: "Gagal menghapus data.",
    },
    "admin/updateSingletonResource": {
      success: "Data berhasil diperbarui.",
      error: "Gagal memperbarui data.",
    },
    "admin/updateTransactionStatus": {
      success: "Status transaksi berhasil diperbarui.",
      error: "Gagal memperbarui status transaksi.",
    },
    "admin/deleteTransaction": {
      success: "Transaksi berhasil dihapus.",
      error: "Gagal menghapus transaksi.",
    },
    "admin/scanTransactionQr": {
      success: "QR tiket berhasil dipindai.",
      error: "Gagal memindai QR tiket.",
    },
  },
  sa = (e) => {
    const t = Object.keys(dc).find((n) => e.startsWith(`${n}/`));
    return t ? dc[t] : null;
  },
  pl = Te(
    "admin/login",
    async ({ identifier: e, password: t }) =>
      (
        await Ne("/api/v1/admin/login", {
          method: "POST",
          body: { identifier: e, password: t },
        })
      ).data,
  ),
  Qg = Te(
    "admin/fetchDashboard",
    async () => (await Ne("/api/v1/admin/dashboard", { headers: Ye() })).data,
  ),
  Fg = Te("admin/fetchTransactions", async (e = "") => {
    const t = e ? `?search=${encodeURIComponent(e)}` : "";
    return (await Ne(`/api/v1/admin/transactions${t}`, { headers: Ye() })).data;
  }),
  Vg = Te(
    "admin/updateTransactionStatus",
    async ({ id: e, status: t }) =>
      (
        await Ne(`/api/v1/admin/transactions/${e}/status`, {
          method: "PATCH",
          headers: Ye(),
          body: { status: t },
        })
      ).data,
  ),
  Ug = Te(
    "admin/scanTransactionQr",
    async (e) =>
      (
        await Ne(`/api/v1/admin/transactions/${e}/scan-qr`, {
          method: "POST",
          headers: Ye(),
        })
      ).data,
  ),
  Bg = Te(
    "admin/deleteTransaction",
    async (e) => (
      await Ne(`/api/v1/admin/transactions/${e}`, {
        method: "DELETE",
        headers: Ye(),
      }),
      e
    ),
  ),
  Hg = Te("admin/fetchResource", async (e) => {
    const t = await Ne(`/api/v1/admin/${e}`, { headers: Ye() });
    return { resource: e, data: t.data };
  }),
  $g = Te("admin/createResource", async ({ resource: e, data: t }) => {
    const n = await Ne(`/api/v1/admin/${e}`, {
      method: "POST",
      headers: Ye(),
      body: t,
    });
    return { resource: e, data: n.data };
  }),
  Wg = Te("admin/updateResource", async ({ resource: e, id: t, data: n }) => {
    const r = await Ne(`/api/v1/admin/${e}/${t}`, {
      method: "PUT",
      headers: Ye(),
      body: n,
    });
    return { resource: e, data: r.data };
  }),
  Kg = Te(
    "admin/deleteResource",
    async ({ resource: e, id: t }) => (
      await Ne(`/api/v1/admin/${e}/${t}`, { method: "DELETE", headers: Ye() }),
      { resource: e, id: t }
    ),
  ),
  qg = Te("admin/updateSingletonResource", async ({ resource: e, data: t }) => {
    const n = await Ne(`/api/v1/admin/${e}`, {
      method: "PUT",
      headers: Ye(),
      body: t,
    });
    return { resource: e, data: n.data };
  }),
  dp = Ts({
    name: "admin",
    initialState: bg,
    reducers: {
      logoutAdmin(e) {
        (cc(""),
          (e.token = ""),
          (e.admin = null),
          (e.dashboard = null),
          (e.transactions = []),
          (e.resources = {}),
          (e.notification = null));
      },
      clearAdminNotification(e) {
        e.notification = null;
      },
    },
    extraReducers: (e) => {
      e.addCase(pl.pending, (t) => {
        ((t.loading = !0), (t.error = ""));
      })
        .addCase(pl.fulfilled, (t, n) => {
          ((t.loading = !1),
            (t.token = n.payload.token),
            (t.admin = n.payload.admin),
            cc(n.payload.token));
        })
        .addCase(pl.rejected, (t, n) => {
          ((t.loading = !1), (t.error = n.error.message || "Login gagal"));
        })
        .addCase(Qg.fulfilled, (t, n) => {
          t.dashboard = n.payload;
        })
        .addCase(Fg.fulfilled, (t, n) => {
          t.transactions = n.payload;
        })
        .addCase(Vg.fulfilled, (t, n) => {
          t.transactions = t.transactions.map((r) =>
            r.id === n.payload.id ? n.payload : r,
          );
        })
        .addCase(Ug.fulfilled, (t, n) => {
          t.transactions = t.transactions.map((r) =>
            r.id === n.payload.id ? n.payload : r,
          );
        })
        .addCase(Bg.fulfilled, (t, n) => {
          t.transactions = t.transactions.filter(
            (r) => r.id !== n.payload && r.invoice !== n.payload,
          );
        })
        .addCase(Hg.fulfilled, (t, n) => {
          t.resources[n.payload.resource] = n.payload.data;
        })
        .addCase($g.fulfilled, (t, n) => {
          const r = t.resources[n.payload.resource] || [];
          t.resources[n.payload.resource] = [n.payload.data, ...r];
        })
        .addCase(Wg.fulfilled, (t, n) => {
          const r = t.resources[n.payload.resource] || [];
          t.resources[n.payload.resource] = r.map((a) =>
            a.id === n.payload.data.id ? n.payload.data : a,
          );
        })
        .addCase(Kg.fulfilled, (t, n) => {
          const r = t.resources[n.payload.resource] || [];
          t.resources[n.payload.resource] = r.filter(
            (a) => a.id !== n.payload.id,
          );
        })
        .addCase(qg.fulfilled, (t, n) => {
          t.resources[n.payload.resource] = n.payload.data;
        })
        .addMatcher(
          (t) => !!sa(t.type) && t.type.endsWith("/fulfilled"),
          (t, n) => {
            t.notification = { type: "success", message: sa(n.type).success };
          },
        )
        .addMatcher(
          (t) => !!sa(t.type) && t.type.endsWith("/rejected"),
          (t, n) => {
            var r;
            t.notification = {
              type: "error",
              message:
                ((r = n.error) == null ? void 0 : r.message) ||
                sa(n.type).error,
            };
          },
        );
    },
  }),
  { logoutAdmin: D0, clearAdminNotification: A0 } = dp.actions,
  Gg = dp.reducer,
  fp = x.createContext(null),
  Pa = {
    id: {
      nav: {
        home: "Home",
        event: "Event",
        venue: "Venue",
        faq: "FAQ",
        about: "About Us",
      },
      common: {
        loading: "Memuat data website...",
        unavailable: "Belum ada banner yang tersedia.",
      },
      recommendation: {
        kicker: "REKOMENDASI EVENT",
        title: "Event Seru Untukmu",
        previous: "Event sebelumnya",
        next: "Event berikutnya",
        by: "Oleh",
        empty: "Belum ada event yang tersedia.",
      },
      footer: {
        event: "Event",
        eventDetail: "Detail Event",
        venue: "Venue",
        faq: "FAQ",
        contact: "Kontak",
        rights: "Hak cipta dilindungi.",
      },
      eventDetail: {
        loading: "Memuat detail event...",
        back: "Kembali ke event",
        kicker: "DETAIL EVENT",
        buyTicket: "Beli Tiket",
        viewTickets: "Lihat Pilihan Tiket",
        highlights: "HIGHLIGHTS",
        highlightTitle: "Yang bisa kamu nikmati",
      },
      home: {
        ticketTitle: "Pilih tiket Songkran Festival",
        venueTitle: "Aloha Pasir Putih PIK 2",
        venueCopy:
          "Temukan Dii Sabai di tepi Pantai Pasir Putih, Aloha PIK 2. Buka peta untuk merencanakan perjalananmu.",
        venueTagline: "Destinasi tepi laut tropis PIK 2",
        outdoorArea: "Area Festival Outdoor",
        ticketOptions: "PILIHAN TIKET",
        directions: "Buka Google Maps",
        faqTitle: "Pertanyaan yang sering ditanyakan",
        faqCopy: "Info singkat sebelum kamu datang ke Songkran Festival.",
        aboutTitle: "DII SABAI brings Thai celebration energy to Jakarta.",
        aboutCopy:
          "Songkran 2027 by DII SABAI menghadirkan pengalaman festival air dengan nuansa Thailand yang modern. Fokus event adalah entertainment, community experience, water activities, dan suasana festive yang aman serta memorable.",
        ticketCta: "Get Your Ticket",
        seeAllTickets: "Lihat semua tiket",
        startsFrom: "Mulai dari",
        stockAvailable: "Stock tersedia",
        chooseTicket: "Pilih Tiket",
        noTickets: "Belum ada tiket yang tersedia.",
      },
      faq: [
        [
          "Berapa usia minimal untuk mengikuti festival?",
          "Sesi siang terbuka untuk keluarga. Anak di bawah 18 tahun wajib didampingi orang dewasa dan memakai gelang kuning. Sesi malam khusus usia 18 tahun ke atas.",
        ],
        [
          "Apakah tiket yang sudah dipesan bisa refund?",
          "Tiket yang sudah dipesan tidak bisa di-refund.",
        ],
        ["Ada contact person?", "diisabaiindonesia@gmail.com"],
        [
          "Apakah akan ada ruang ganti baju?",
          "Ruang ganti baju akan disediakan di lokasi.",
        ],
        [
          "Cara bayarnya gimana?",
          "Pembayaran bisa dilakukan dengan transfer ke nomor rekening yang tertera, lalu screenshot bukti transfer dan upload ke section form.",
        ],
        [
          "Apa saja yang termasuk dalam tiket?",
          "Setiap tiket mencakup pistol air, gelang neon, pouch HP tahan air, dan satu minuman selamat datang. Tunjukkan tiket saat check-in untuk mengambil paketmu.",
        ],
        [
          "Gelang warna bedanya apa aja?",
          "Gelang merah artinya sudah punya pasangan, hijau single dan sedang mencari pasangan, sedangkan kuning untuk keluarga.",
        ],
        [
          "Syarat dan ketentuan tiket",
          {
            intro: "Ketentuan Umum",
            points: [
              "Dengan membeli tiket, pemegang tiket dianggap telah membaca, memahami, dan menyetujui seluruh syarat dan ketentuan yang berlaku.",
              "Tiket yang telah dibeli bersifat final dan tidak dapat dikembalikan, ditukar, atau diuangkan kembali kecuali acara dibatalkan secara resmi oleh penyelenggara.",
              "Promotor berhak mengubah line-up, jadwal, tata letak venue, kapasitas, dan ketentuan acara sewaktu-waktu apabila diperlukan demi keselamatan, keamanan, dan kelancaran acara.",
              "Promotor berhak menolak masuk atau mengeluarkan pengunjung dari area acara apabila melanggar peraturan, mengganggu ketertiban, atau membahayakan pengunjung lain.",
            ],
            sections: [
              {
                title: "Pembelian Tiket",
                points: [
                  "Tiket hanya dapat dibeli melalui website diisabai.",
                  "Pembeli wajib memastikan data yang diberikan saat transaksi adalah benar dan valid.",
                  "Kesalahan pengisian data oleh pembeli bukan merupakan tanggung jawab Promotor.",
                  "Tiket yang diperoleh melalui penjualan tidak resmi, calo, atau pihak ketiga yang tidak sah dapat dibatalkan tanpa pengembalian dana.",
                  "Setiap tiket memiliki kode unik dan hanya berlaku untuk satu kali pemindaian masuk.",
                ],
              },
              {
                title: "Kebijakan Pembayaran",
                points: [
                  "Pembayaran harus diselesaikan sesuai metode pembayaran yang tersedia.",
                  "Tiket akan diterbitkan setelah pembayaran berhasil diverifikasi.",
                  "Promotor tidak bertanggung jawab atas kegagalan transaksi yang disebabkan oleh sistem pembayaran pihak ketiga, bank, atau gangguan jaringan.",
                ],
              },
              {
                title: "Kebijakan Refund & Reschedule",
                points: [
                  "Tiket tidak dapat dikembalikan atau diuangkan kembali kecuali acara dibatalkan sepenuhnya oleh Promotor.",
                  "Dalam hal acara dijadwalkan ulang (reschedule), tiket tetap berlaku untuk tanggal baru.",
                  "Apabila pemegang tiket tidak dapat hadir pada jadwal baru, mekanisme refund (jika ada) akan diinformasikan sesuai kebijakan promotor.",
                  "Refund tidak berlaku untuk perubahan line-up, cuaca, alasan pribadi, keterlambatan artis, atau force majeure yang tidak menyebabkan pembatalan acara secara keseluruhan.",
                ],
              },
              {
                title: "Masuk ke Venue",
                points: [
                  "Pengunjung wajib menunjukkan tiket resmi yang valid beserta identitas diri yang sah apabila diminta.",
                  "Promotor berhak melakukan pemeriksaan keamanan terhadap seluruh pengunjung dan barang bawaan.",
                  "Pengunjung yang berada di bawah pengaruh alkohol berlebihan, obat-obatan terlarang, atau berperilaku agresif dapat ditolak masuk tanpa refund.",
                  "Tiket yang hilang, rusak, atau digunakan oleh pihak lain bukan tanggung jawab promotor.",
                ],
              },
              {
                title: "Force Majeure",
                intro:
                  "Promotor tidak bertanggung jawab atas kegagalan atau penundaan pelaksanaan acara akibat keadaan di luar kendali yang wajar termasuk namun tidak terbatas pada:",
                points: [
                  "Bencana alam",
                  "Kerusuhan",
                  "Perang",
                  "Epidemi/pandemi",
                  "Kebijakan pemerintah",
                  "Kebakaran",
                  "Cuaca ekstrem",
                  "Gangguan keamanan",
                  "Pemogokan massal",
                ],
              },
              {
                title: "Hak Promotor",
                points: [
                  "Promotor berhak mengubah syarat dan ketentuan sewaktu-waktu tanpa pemberitahuan sebelumnya.",
                  "Keputusan promotor bersifat final dan mengikat.",
                  "Syarat dan ketentuan ini tunduk pada hukum yang berlaku di Republik Indonesia.",
                ],
              },
              {
                title: "Seating Number Policy",
                points: [
                  "Nomor kursi hanya berlaku untuk kategori tiket dengan sistem reserved seating yang ditentukan oleh promotor.",
                  "Pemegang tiket wajib menempati kursi sesuai nomor kursi yang tercantum pada tiket.",
                  "Dilarang menempati kursi milik pengunjung lain tanpa izin resmi dari petugas atau promotor.",
                  "Promotor berhak melakukan penyesuaian nomor kursi, area tempat duduk, atau tata letak venue apabila diperlukan karena alasan teknis, keselamatan, produksi, atau operasional.",
                  "Dalam hal terjadi perubahan nomor kursi atau area tempat duduk, promotor akan memberikan kursi pengganti dengan kategori yang setara atau lebih tinggi sesuai ketersediaan.",
                  "Pengunjung yang terlambat hadir wajib mengikuti arahan petugas venue dan mungkin tidak dapat langsung diarahkan ke kursi masing-masing selama pertunjukan berlangsung.",
                  "Pandangan ke panggung (view) dapat dipengaruhi oleh produksi acara, peralatan teknis, kamera, pencahayaan, penonton lain, atau faktor operasional lainnya dan bukan menjadi dasar refund.",
                  "Tiket dengan seating number yang hilang, rusak, atau tidak dapat diverifikasi keasliannya dapat ditolak untuk masuk.",
                  "Promotor tidak menjamin kursi bersebelahan untuk pembelian tiket terpisah atau transaksi yang dilakukan pada waktu berbeda.",
                  "Penggantian kursi atas permintaan pribadi pengunjung tidak diperkenankan kecuali disetujui secara resmi oleh promotor.",
                ],
              },
              {
                title: "Ketentuan Pengunjung Disabilitas",
                points: [
                  "Promotor berkomitmen untuk menyediakan pengalaman acara yang aman dan nyaman bagi pengunjung disabilitas sesuai dengan kapasitas dan fasilitas venue yang tersedia.",
                  "Pengunjung disabilitas disarankan untuk menghubungi layanan pelanggan resmi promotor sebelum hari acara untuk memperoleh informasi terkait aksesibilitas, area khusus, kebutuhan pendampingan, maupun fasilitas pendukung lainnya.",
                ],
              },
            ],
          },
        ],
      ],
      checkout: {
        back: "Kembali ke event",
        kicker: "CHECKOUT",
        title: "Pesan Tiket",
        subtitle: "Isi data pembeli sesuai identitas yang valid.",
        loading: "Memuat data checkout...",
        loadError: "Gagal memuat data checkout",
        unavailableTitle: "Tiket belum tersedia",
        unavailableCopy:
          "Silakan cek kembali setelah data event dan tiket tersedia dari API.",
        successTitle: "Pesanan berhasil dibuat",
        successCopy: "sudah tersimpan dan menunggu verifikasi pembayaran.",
        anotherOrder: "Buat pesanan lain",
        pickTicket: "Pilih Tiket",
        pickTicketCopy: "Pilih tipe pass dan jumlah tiket.",
        pickDay: "Pilih Hari",
        pickSession: "Pilih Sesi",
        daySession: "Sesi Siang (15.00 - 18.00 WIB)",
        nightSession: "Sesi Malam (18.00 - 22.00 WIB)",
        childSessionNotice:
          "Anak di bawah 18 tahun hanya dapat memilih sesi siang dan wajib menggunakan gelang kuning.",
        remaining: "tersisa",
        qtyTitle: "Jumlah Tiket",
        qtyCopy: "Maks. 4 tiket per transaksi",
        buyerTitle: "Data Pemesan",
        buyerCopy: "Data akan digunakan untuk e-ticket.",
        fullName: "Nama Lengkap",
        fullNamePlaceholder: "Nama sesuai KTP",
        phone: "Nomor WhatsApp",
        countryCode: "Kode Negara",
        email: "Email",
        ktp: "No. KTP",
        age: "Usia",
        agePlaceholder: "Wajib diisi",
        gender: "Jenis Kelamin",
        male: "Laki-laki",
        female: "Perempuan",
        bracelet: "Warna Gelang",
        referralCode: "Kode Referral",
        referralCodePlaceholder: "Opsional",
        referralCodeEmpty: "Tanpa kode referral",
        ktpFile: "Upload KTP",
        paymentTitle: "Bukti pembayaran",
        paymentCopy:
          "Transfer ke rekening berikut, lalu upload bukti pembayaran.",
        transferTo: "Transfer ke rekening",
        uploadProof: "Upload bukti pembayaran",
        uploadKtp: "Upload foto KTP",
        uploadHelp: "Format JPG, PNG, atau PDF.",
        summary: "RINGKASAN PESANAN",
        day: "Hari",
        proofPayment: "Bukti pembayaran",
        required: "Wajib",
        uploaded: "Terunggah",
        accountNo: "No. Rek",
        total: "Total",
        submit: "Kirim Pesanan",
        processing: "Memproses...",
        eventName: "Songkran 2027 oleh DII SABAI",
        quantity: "Jumlah",
        ticketUnit: "tiket",
        phonePlaceholder: "08xxxxxxxxxx",
        ktpPlaceholder: "16 digit NIK",
        uploadLimit: "Maksimal {size}.",
        ktpMax: "File KTP maksimal {size}.",
        proofMax: "Bukti pembayaran maksimal {size}.",
        rulesTitle: "Rules & Persetujuan",
        rulesIntro:
          "Baca dan setujui seluruh aturan sebelum melanjutkan pembayaran.",
        rulesItems: [
          "Tiket hanya berlaku untuk sesi siang atau malam yang dipilih saat checkout.",
          "Tiket yang sudah dibeli tidak dapat dikembalikan atau diuangkan kembali (non-refundable).",
          "Dilarang membawa makanan dan minuman dari luar area acara.",
          "Anak-anak hanya dapat masuk pada sesi siang, wajib menggunakan gelang kuning, dan berada dalam pengawasan orang dewasa.",
          "Pengunjung wajib mengikuti pemeriksaan keamanan serta arahan panitia selama acara.",
          "Penyelenggara tidak bertanggung jawab atas kehilangan barang pribadi.",
        ],
        agree: "Setuju",
        agreeHint: "Saya sudah membaca dan menyetujui seluruh aturan acara.",
        disagree: "Tidak setuju",
        disagreeHint:
          "Saya belum menyetujui aturan dan tidak dapat melanjutkan checkout.",
        rulesRequired: "Pilih Setuju untuk melanjutkan pemesanan.",
        qrSaved:
          "Simpan QR ini. Admin akan memindainya untuk membuka detail invoice.",
        qrEmail:
          "QR tiket akan dikirim ke email setelah pembayaran dikonfirmasi PAID oleh admin.",
      },
    },
    en: {
      nav: {
        home: "Home",
        event: "Event",
        venue: "Venue",
        faq: "FAQ",
        about: "About Us",
      },
      common: {
        loading: "Loading website data...",
        unavailable: "No banner is available yet.",
      },
      recommendation: {
        kicker: "RECOMMENDED EVENTS",
        title: "Events For You",
        previous: "Previous event",
        next: "Next event",
        by: "By",
        empty: "No events are available yet.",
      },
      footer: {
        event: "Event",
        eventDetail: "Event Detail",
        venue: "Venue",
        faq: "FAQ",
        contact: "Contact",
        rights: "All rights reserved.",
      },
      eventDetail: {
        loading: "Loading event details...",
        back: "Back to events",
        kicker: "EVENT DETAIL",
        buyTicket: "Buy Ticket",
        viewTickets: "View Ticket Options",
        highlights: "HIGHLIGHTS",
        highlightTitle: "What you can enjoy",
      },
      home: {
        ticketTitle: "Choose Songkran Festival Tickets",
        venueTitle: "Aloha Pasir Putih PIK 2",
        venueCopy:
          "A tropical waterfront area for the Songkran concept: open, vibrant, and comfortable for music and water battle sessions throughout the event.",
        venueTagline: "PIK 2's tropical waterfront destination",
        outdoorArea: "Outdoor Festival Area",
        ticketOptions: "TICKET OPTIONS",
        directions: "Open Google Maps",
        faqTitle: "Frequently Asked Questions",
        faqCopy: "Quick info before coming to Songkran Festival.",
        aboutTitle: "DII SABAI brings Thai celebration energy to Jakarta.",
        aboutCopy:
          "Songkran 2027 by DII SABAI delivers a modern Thailand-inspired water festival experience focused on entertainment, community, water activities, and a safe festive atmosphere.",
        ticketCta: "Get Your Ticket",
        seeAllTickets: "See all tickets",
        startsFrom: "Starts from",
        stockAvailable: "Available stock",
        chooseTicket: "Choose Ticket",
        noTickets: "No tickets are available yet.",
      },
      faq: [
        [
          "What is the minimum age to join the festival?",
          "The day session welcomes families. Under-18s must wear yellow wristbands and be supervised by an adult. The night session is 18+ only.",
        ],
        [
          "Can purchased tickets be refunded?",
          "Purchased tickets are non-refundable.",
        ],
        ["Is there a contact person?", "diisabaiindonesia@gmail.com"],
        [
          "Will changing rooms be available?",
          "Changing rooms will be available on site.",
        ],
        [
          "How do I pay?",
          "Payment is made by bank transfer to the listed account, then upload the transfer proof in the form.",
        ],
        [
          "What is included in the ticket?",
          "Each ticket includes a water gun, a glow wristband, a waterproof phone pouch and one welcome drink. Show your ticket at check-in to collect your kit.",
        ],
        [
          "What do the bracelet colors mean?",
          "Red means taken, green means single and looking for a partner, and yellow is for families.",
        ],
        [
          "Ticket terms and conditions",
          {
            intro: "General Terms",
            points: [
              "By purchasing a ticket, the ticket holder is deemed to have read, understood, and agreed to all applicable terms and conditions.",
              "Purchased tickets are final and cannot be refunded, exchanged, or cashed out unless the event is officially cancelled by the organizer.",
              "The Promoter reserves the right to change the line-up, schedule, venue layout, capacity, and event rules at any time when needed for event safety, security, and smooth operations.",
              "The Promoter reserves the right to refuse entry or remove visitors from the event area if they violate rules, disturb order, or endanger other visitors.",
            ],
            sections: [
              {
                title: "Ticket Purchase",
                points: [
                  "Tickets can only be purchased through the diisabai website.",
                  "Buyers must ensure that the data provided during the transaction is correct and valid.",
                  "Input errors made by the buyer are not the responsibility of the Promoter.",
                  "Tickets obtained through unofficial sales, scalpers, or unauthorized third parties may be cancelled without refund.",
                  "Each ticket has a unique code and is valid for one entry scan only.",
                ],
              },
              {
                title: "Venue Entry",
                points: [
                  "Visitors must present a valid official ticket and valid identification if requested.",
                  "The Promoter reserves the right to conduct security checks on all visitors and their belongings.",
                  "Visitors under the excessive influence of alcohol, illegal drugs, or behaving aggressively may be denied entry without a refund.",
                  "The Promoter is not responsible for tickets that are lost, damaged, or used by another person.",
                ],
              },
              {
                title: "Force Majeure",
                intro:
                  "The Promoter is not responsible for the failure or delay of the event due to circumstances beyond its reasonable control, including but not limited to:",
                points: [
                  "Natural disasters",
                  "Riots",
                  "War",
                  "Epidemics/pandemics",
                  "Government policies",
                  "Fire",
                  "Extreme weather",
                  "Security disturbances",
                  "Mass strikes",
                ],
              },
              {
                title: "Promoter Rights",
                points: [
                  "The Promoter reserves the right to change these terms and conditions at any time without prior notice.",
                  "The Promoter's decisions are final and binding.",
                  "These terms and conditions are subject to the laws of the Republic of Indonesia.",
                ],
              },
              {
                title: "Seating Number Policy",
                points: [
                  "Seat numbers only apply to ticket categories with a reserved seating system determined by the Promoter.",
                  "Ticket holders must occupy the seat corresponding to the seat number stated on the ticket.",
                  "Occupying another visitor's seat without official permission from venue staff or the Promoter is prohibited.",
                  "The Promoter may adjust seat numbers, seating areas, or the venue layout when necessary for technical, safety, production, or operational reasons.",
                  "If a seat number or seating area changes, the Promoter will provide a replacement seat in an equivalent or higher category, subject to availability.",
                  "Late arrivals must follow venue staff instructions and may not be directed to their assigned seats immediately while the show is in progress.",
                  "The stage view may be affected by event production, technical equipment, cameras, lighting, other visitors, or other operational factors and is not grounds for a refund.",
                  "Tickets with a lost, damaged, or unverifiable seating number may be refused entry.",
                  "The Promoter does not guarantee adjacent seats for tickets purchased separately or in transactions made at different times.",
                  "Seat changes requested for personal reasons are not permitted unless officially approved by the Promoter.",
                ],
              },
              {
                title: "Visitors with Disabilities",
                points: [
                  "The Promoter is committed to providing a safe and comfortable event experience for visitors with disabilities according to the capacity and facilities available at the venue.",
                  "Visitors with disabilities are advised to contact the Promoter's official customer service before the event day for information about accessibility, designated areas, assistance needs, and other supporting facilities.",
                ],
              },
              {
                title: "Payment Policy",
                points: [
                  "Payment must be completed according to the available payment methods.",
                  "Tickets will be issued after the payment is successfully verified.",
                  "The Promoter is not responsible for transaction failures caused by third-party payment systems, banks, or network interruptions.",
                ],
              },
              {
                title: "Refund & Reschedule Policy",
                points: [
                  "Tickets are non-refundable and cannot be cashed out unless the event is fully cancelled by the Promoter.",
                  "In the event of a reschedule, the ticket remains valid for the new date.",
                  "If the ticket holder cannot attend on the new schedule, the refund mechanism (if any) will be informed according to the promoter's policy.",
                  "Refunds do not apply to line-up changes, weather, personal reasons, artist delays, or force majeure that does not cause the cancellation of the entire event.",
                ],
              },
            ],
          },
        ],
      ],
      checkout: {
        back: "Back to event",
        kicker: "CHECKOUT",
        title: "Book Ticket",
        subtitle: "Fill in buyer data according to a valid identity.",
        loading: "Loading checkout data...",
        loadError: "Failed to load checkout data",
        unavailableTitle: "Tickets are not available yet",
        unavailableCopy:
          "Please check again once event and ticket data is available from the API.",
        successTitle: "Order created successfully",
        successCopy: "has been saved and is waiting for payment verification.",
        anotherOrder: "Create another order",
        pickTicket: "Choose Ticket",
        pickTicketCopy: "Choose pass type and ticket quantity.",
        pickDay: "Choose Day",
        pickSession: "Choose Session",
        daySession: "Day Session (3:00 PM - 6:00 PM WIB)",
        nightSession: "Night Session (6:00 PM - 10:00 PM WIB)",
        childSessionNotice:
          "Guests under 18 may only select the day session and must wear a yellow bracelet.",
        remaining: "left",
        qtyTitle: "Ticket Quantity",
        qtyCopy: "Max. 4 tickets per transaction",
        buyerTitle: "Buyer Data",
        buyerCopy: "Data will be used for the e-ticket.",
        fullName: "Full Name",
        fullNamePlaceholder: "Name as shown on ID",
        phone: "WhatsApp Number",
        countryCode: "Country Code",
        email: "Email",
        ktp: "ID Number",
        age: "Age",
        agePlaceholder: "Required",
        gender: "Gender",
        male: "Male",
        female: "Female",
        bracelet: "Bracelet Color",
        referralCode: "Referral Code",
        referralCodePlaceholder: "Optional",
        referralCodeEmpty: "No referral code",
        ktpFile: "Upload ID Card",
        paymentTitle: "Payment proof",
        paymentCopy:
          "Transfer to the account below, then upload payment proof.",
        transferTo: "Transfer to account",
        uploadProof: "Upload payment proof",
        uploadKtp: "Upload ID card image",
        uploadHelp: "JPG, PNG, or PDF.",
        summary: "ORDER SUMMARY",
        day: "Day",
        proofPayment: "Proof Payment",
        required: "Required",
        uploaded: "Uploaded",
        accountNo: "Account No.",
        total: "Total",
        submit: "Submit Order",
        processing: "Processing...",
        eventName: "Songkran 2027 by DII SABAI",
        quantity: "Quantity",
        ticketUnit: "ticket",
        phonePlaceholder: "08xxxxxxxxxx",
        ktpPlaceholder: "16-digit ID number",
        uploadLimit: "Maximum {size}.",
        ktpMax: "ID card file must not exceed {size}.",
        proofMax: "Payment proof must not exceed {size}.",
        rulesTitle: "Rules & Agreement",
        rulesIntro: "Read and accept all rules before continuing payment.",
        rulesItems: [
          "The ticket is only valid for the day or night session selected during checkout.",
          "Purchased tickets are non-refundable and cannot be redeemed for cash.",
          "Outside food and drinks are not allowed inside the event area.",
          "Children may only enter the day session, must wear a yellow bracelet, and remain under adult supervision.",
          "Visitors must follow security checks and organizer instructions during the event.",
          "The organizer is not responsible for lost personal belongings.",
        ],
        agree: "I Agree",
        agreeHint: "I have read and accept all event rules.",
        disagree: "Disagree",
        disagreeHint: "I do not accept the rules and cannot continue checkout.",
        rulesRequired: "Select I Agree to continue your order.",
        qrSaved:
          "Save this QR. Admin will scan it to open the invoice details.",
        qrEmail:
          "The ticket QR will be emailed after payment is confirmed PAID by the admin.",
      },
    },
  };
Pa.zh = {
  nav: {
    home: "首页",
    event: "活动",
    venue: "场地",
    faq: "常见问题",
    about: "关于我们",
  },
  common: { loading: "正在加载网站数据...", unavailable: "暂无可用横幅。" },
  recommendation: {
    kicker: "推荐活动",
    title: "为你推荐的活动",
    previous: "上一个活动",
    next: "下一个活动",
    by: "主办方",
    empty: "暂无可用活动。",
  },
  footer: {
    event: "活动",
    eventDetail: "活动详情",
    venue: "场地",
    faq: "常见问题",
    contact: "联系我们",
    rights: "版权所有。",
  },
  eventDetail: {
    loading: "正在加载活动详情...",
    back: "返回活动列表",
    kicker: "活动详情",
    buyTicket: "购买门票",
    viewTickets: "查看门票选项",
    highlights: "活动亮点",
    highlightTitle: "您可以享受的内容",
  },
  home: {
    ticketTitle: "选择 Songkran Festival 门票",
    venueTitle: "Aloha Pasir Putih PIK 2",
    venueCopy:
      "充满热带氛围的滨水区域，开放、活力十足，适合在活动期间享受音乐和泼水大战。",
    venueTagline: "PIK 2 的热带滨水胜地",
    outdoorArea: "户外音乐节区域",
    ticketOptions: "门票选项",
    directions: "打开 Google 地图",
    faqTitle: "常见问题",
    faqCopy: "参加 Songkran Festival 前的实用信息。",
    aboutTitle: "DII SABAI 将泰式庆典活力带到雅加达。",
    aboutCopy:
      "DII SABAI 呈现 2027 Songkran，以现代泰国风情打造泼水节体验，聚焦娱乐、社群互动、泼水活动及安全欢乐的节日氛围。",
    ticketCta: "购买门票",
    seeAllTickets: "查看全部门票",
    startsFrom: "起价",
    stockAvailable: "可用库存",
    chooseTicket: "选择门票",
    noTickets: "暂无可用门票。",
  },
  faq: [
    [
      "参加活动的最低年龄是多少？",
      "日间场欢迎家庭参加。未满18岁须由成人陪同并佩戴黄色手环。夜场仅限18岁以上。",
    ],
    ["已购买的门票可以退款吗？", "已购买的门票不可退款。"],
    ["有联系方式吗？", "diisabaiindonesia@gmail.com"],
    ["现场有更衣室吗？", "现场将提供更衣室。"],
    ["如何付款？", "请向页面列出的银行账户转账，然后在表单中上传转账凭证。"],
    [
      "门票包含什么？",
      "每张门票包含水枪、荧光手环、防水手机袋及一杯迎宾饮料。请在签到处凭票领取。",
    ],
    [
      "不同颜色的手环代表什么？",
      "红色表示已有伴侣，绿色表示单身并寻找伴侣，黄色表示家庭。",
    ],
    [
      "门票条款与条件",
      {
        intro: "一般条款",
        points: [
          "购买门票即表示持票人已阅读、理解并同意所有适用的条款与条件。",
          "除非活动被主办方正式取消，已购买门票不可退款、兑换或折现。",
          "为保障安全、秩序及活动顺利进行，主办方可在必要时变更演出阵容、日程、场地布局、容量和活动规则。",
          "如访客违反规定、扰乱秩序或危及他人，主办方有权拒绝其入场或将其请离活动区域。",
        ],
        sections: [
          {
            title: "购票",
            points: [
              "门票仅可通过 diisabai 网站购买。",
              "购买者必须确保交易时提交的信息正确有效。",
              "因购买者填写错误造成的问题，主办方不承担责任。",
              "通过非官方渠道、黄牛或未授权第三方获得的门票可能被取消且不予退款。",
              "每张门票均有唯一代码，仅限一次入场扫码使用。",
            ],
          },
          {
            title: "付款政策",
            points: [
              "必须按照可用的付款方式完成付款。",
              "付款验证成功后将发放门票。",
              "因第三方支付系统、银行或网络中断造成的交易失败，主办方不承担责任。",
            ],
          },
          {
            title: "退款与改期政策",
            points: [
              "除非主办方完全取消活动，门票不可退款或折现。",
              "活动改期时，门票仍适用于新的日期。",
              "若持票人无法在新日期出席，退款机制（如有）将按主办方政策另行通知。",
              "演出阵容变更、天气、个人原因、艺人迟到或未导致整场活动取消的不可抗力均不适用退款。",
            ],
          },
          {
            title: "进入场地",
            points: [
              "如被要求，访客必须出示有效官方门票及有效身份证明。",
              "主办方有权对所有访客及其随身物品进行安全检查。",
              "过度饮酒、使用非法药物或有攻击性行为的访客可被拒绝入场且不予退款。",
              "门票遗失、损坏或被他人使用，主办方不承担责任。",
            ],
          },
          {
            title: "不可抗力",
            intro:
              "主办方不对因合理控制范围外的情况导致活动失败或延迟承担责任，包括但不限于：",
            points: [
              "自然灾害",
              "骚乱",
              "战争",
              "流行病/疫情",
              "政府政策",
              "火灾",
              "极端天气",
              "安全事件",
              "大规模罢工",
            ],
          },
          {
            title: "主办方权利",
            points: [
              "主办方有权随时修改本条款与条件，恕不另行通知。",
              "主办方的决定为最终决定并具有约束力。",
              "本条款与条件受印度尼西亚共和国现行法律管辖。",
            ],
          },
          {
            title: "座位编号政策",
            points: [
              "座位编号仅适用于由主办方指定的对号入座门票类别。",
              "持票人必须按照门票上标示的座位号入座。",
              "未经场地工作人员或主办方正式许可，不得占用其他访客的座位。",
              "因技术、安全、制作或运营原因，主办方可调整座位号、座位区域或场地布局。",
              "座位号或座位区域变更时，主办方将视供应情况提供同等或更高等级的替代座位。",
              "迟到的访客须遵从场地工作人员指示，演出进行期间可能无法立即进入指定座位。",
              "舞台视野可能受活动制作、技术设备、摄影机、灯光、其他访客或其他运营因素影响，不能作为退款依据。",
              "座位号遗失、损坏或无法验证真伪的门票可能被拒绝入场。",
              "主办方不保证分开购买或不同时间交易的门票可获得相邻座位。",
              "除非获得正式批准，不接受因个人原因提出的换座请求。",
            ],
          },
          {
            title: "残障访客",
            points: [
              "主办方致力于在场地容量和可用设施范围内，为残障访客提供安全舒适的活动体验。",
              "建议残障访客在活动日前联系主办方官方客服，了解无障碍通道、指定区域、陪同需求及其他支持设施。",
            ],
          },
        ],
      },
    ],
  ],
  checkout: {
    back: "返回活动",
    kicker: "结账",
    title: "预订门票",
    subtitle: "请根据有效身份证件填写购买者资料。",
    loading: "正在加载结账资料...",
    loadError: "无法加载结账资料",
    unavailableTitle: "门票暂不可用",
    unavailableCopy: "请在 API 提供活动和门票数据后再次查看。",
    successTitle: "订单创建成功",
    successCopy: "已保存，正在等待付款验证。",
    anotherOrder: "创建另一笔订单",
    pickTicket: "选择门票",
    pickTicketCopy: "选择通行证类型和门票数量。",
    pickDay: "选择日期",
    pickSession: "选择场次",
    daySession: "日间场（15:00–18:00 WIB）",
    nightSession: "夜间场（18:00–22:00 WIB）",
    childSessionNotice: "18 岁以下的访客只能选择日间场，并必须佩戴黄色手环。",
    remaining: "剩余",
    qtyTitle: "门票数量",
    qtyCopy: "每笔交易最多 4 张门票",
    buyerTitle: "购买者资料",
    buyerCopy: "这些资料将用于电子门票。",
    fullName: "姓名",
    fullNamePlaceholder: "与身份证件一致的姓名",
    phone: "WhatsApp 号码",
    countryCode: "国家代码",
    email: "电子邮箱",
    ktp: "身份证号码",
    age: "年龄",
    agePlaceholder: "必填",
    gender: "性别",
    male: "男",
    female: "女",
    bracelet: "手环颜色",
    referralCode: "推荐码",
    referralCodePlaceholder: "可选",
    referralCodeEmpty: "无推荐码",
    ktpFile: "上传身份证件",
    paymentTitle: "付款凭证",
    paymentCopy: "请向以下账户转账，然后上传付款凭证。",
    transferTo: "转账至账户",
    uploadProof: "上传付款凭证",
    uploadKtp: "上传身份证件照片",
    uploadHelp: "JPG、PNG 或 PDF。",
    summary: "订单摘要",
    day: "日期",
    proofPayment: "付款凭证",
    required: "必填",
    uploaded: "已上传",
    accountNo: "账号",
    total: "总计",
    submit: "继续付款",
    processing: "处理中...",
    eventName: "宋干节 2027 · DII SABAI",
    quantity: "数量",
    ticketUnit: "张门票",
    phonePlaceholder: "08xxxxxxxxxx",
    ktpPlaceholder: "16 位身份证号码",
    uploadLimit: "最大 {size}。",
    ktpMax: "身份证件文件最大为 {size}。",
    proofMax: "付款凭证最大为 {size}。",
    rulesTitle: "规则与同意",
    rulesIntro: "继续付款前，请阅读并同意所有规则。",
    rulesItems: [
      "门票仅适用于结账时选择的日间场或夜间场。",
      "已购买的门票不可退款，也不可兑换现金。",
      "活动区域内禁止携带外部食品和饮料。",
      "儿童只能进入日间场，必须佩戴黄色手环，并由成年人陪同看护。",
      "活动期间，访客必须配合安全检查并遵守主办方指引。",
      "主办方不对个人物品遗失负责。",
    ],
    agree: "我同意",
    agreeHint: "我已阅读并同意所有活动规则。",
    disagree: "不同意",
    disagreeHint: "我不同意这些规则，因此无法继续结账。",
    rulesRequired: "请选择“我同意”以继续下单。",
    qrSaved: "请保存此二维码。管理员扫描后可打开订单详情。",
    qrEmail: "付款经管理员确认已支付后，门票二维码将发送至您的邮箱。",
  },
};
const O0 = [
    {
      value: "red",
      labelId: "Merah - sudah punya pasangan",
      labelEn: "Red - already has a partner",
      labelZh: "红色 - 已有伴侣",
    },
    {
      value: "green",
      labelId: "Hijau - single dan sedang mencari pasangan",
      labelEn: "Green - single and looking for a partner",
      labelZh: "绿色 - 单身并寻找伴侣",
    },
    {
      value: "yellow",
      labelId: "Kuning - Keluarga",
      labelEn: "Yellow - family",
      labelZh: "黄色 - 家庭",
    },
  ],
  b0 = [
    { value: "DII SAB", label: "DII SAB - Dii Sabai" },
    { value: "GT PIK2", label: "GT PIK2 - Good Taste PIK" },
    { value: "PJ PIK3", label: "PJ PIK3 - Pagar Jodoh Telaga Hub" },
    { value: "PJ PIK4", label: "PJ PIK4 - Pagar Jodoh Aldho" },
    { value: "JCM PIK2", label: "JCM PIK2 - Jin Niu Culture Media" },
    { value: "GGB PIK", label: "GGB PIK - Good Good BBQ" },
  ],
  Zg = {
    "one-day": {
      label: "单日通行证",
      name: "1 日通行证",
      description:
        "可进入 Aloha Pasir Putih PIK 2 的 Songkran 2027 活动区域 1 天。",
    },
    "three-day": {
      label: "全程庆典",
      name: "3 日通行证",
      description: "可完整参与 Songkran 2027 为期 3 天的活动。",
    },
  };
function Jg(e, t) {
  if (!e || t !== "zh") return e;
  const n = Zg[e.id];
  return n
    ? {
        ...e,
        label: e.labelZh || e.label_zh || n.label,
        name: e.nameZh || e.name_zh || n.name,
        description: e.descriptionZh || e.description_zh || n.description,
      }
    : e;
}
function Ca(e, t) {
  return t === "zh" && /^Songkran\s+2027/i.test(e || "")
    ? "宋干节 2027 · DII SABAI"
    : e;
}
function Yg({ children: e }) {
  const [t, n] = x.useState(() => {
      let a;
      try {
        a = localStorage.getItem("diisabai_lang");
      } catch {}
      return Pa[a] ? a : "id";
    }),
    r = x.useMemo(
      () => ({
        language: t,
        setLanguage: (i) => {
          try {
            localStorage.setItem("diisabai_lang", i);
          } catch {}
          n(i);
        },
        t: Pa[t] || Pa.id,
      }),
      [t],
    );
  return u.jsx(fp.Provider, { value: r, children: e });
}
function $e() {
  const e = x.useContext(fp);
  if (!e) throw new Error("useLanguage must be used inside LanguageProvider");
  return e;
}
function Xg({ items: e = [] }) {
  const { language: t, t: n } = $e(),
    r = x.useRef(null),
    [a, i] = x.useState(!1),
    [l, o] = x.useState(!0),
    s = x.useCallback(() => {
      const d = r.current;
      if (!d) return;
      const f = d.scrollWidth - d.clientWidth;
      (i(d.scrollLeft > 4), o(d.scrollLeft < f - 4));
    }, []);
  x.useEffect(() => {
    const d = r.current;
    if (d)
      return (
        s(),
        d.addEventListener("scroll", s, { passive: !0 }),
        window.addEventListener("resize", s),
        () => {
          (d.removeEventListener("scroll", s),
            window.removeEventListener("resize", s));
        }
      );
  }, [s]);
  const c = (d) => {
    const f = r.current;
    if (!f) return;
    const m = f.querySelector(".event-card"),
      g = window.getComputedStyle(f),
      v = Number.parseFloat(g.columnGap || g.gap || "22"),
      w = m ? m.getBoundingClientRect().width + v : f.clientWidth * 0.8;
    f.scrollBy({ left: d * w, behavior: "smooth" });
  };
  return u.jsx("section", {
    className: "section event-recommendation",
    id: "all-events",
    children: u.jsxs("div", {
      className: "container",
      children: [
        u.jsxs("div", {
          className: "event-heading",
          children: [
            u.jsxs("div", {
              className: "event-heading-main",
              children: [
                u.jsx(zy, { size: 30, strokeWidth: 1.9 }),
                u.jsxs("div", {
                  children: [
                    u.jsx("span", {
                      className: "event-kicker",
                      children: n.recommendation.kicker,
                    }),
                    u.jsx("h2", { children: n.recommendation.title }),
                  ],
                }),
              ],
            }),
            u.jsxs("div", {
              className: "event-carousel-controls",
              "aria-label": n.recommendation.title,
              children: [
                u.jsx("button", {
                  type: "button",
                  "aria-label": n.recommendation.previous,
                  onClick: () => c(-1),
                  disabled: !a,
                  children: u.jsx(Bf, { size: 22 }),
                }),
                u.jsx("button", {
                  type: "button",
                  "aria-label": n.recommendation.next,
                  onClick: () => c(1),
                  disabled: !l,
                  children: u.jsx(Hf, { size: 22 }),
                }),
              ],
            }),
          ],
        }),
        u.jsx("div", {
          className: "event-carousel-shell",
          children: u.jsx("div", {
            className: "event-track",
            ref: r,
            children: e.length
              ? e.map((d) =>
                  u.jsxs(
                    me,
                    {
                      to: `/events/${d.id}`,
                      className: "event-card",
                      children: [
                        u.jsx("div", {
                          className: "event-cover",
                          children: u.jsx("img", {
                            src: d.image,
                            alt: Ca(d.title, t),
                            loading: "lazy",
                          }),
                        }),
                        u.jsxs("div", {
                          className: "event-content",
                          children: [
                            u.jsx("span", {
                              className: "event-location",
                              children: d.location,
                            }),
                            u.jsx("h3", {
                              title: Ca(d.title, t),
                              children: Ca(d.title, t),
                            }),
                            u.jsxs("p", {
                              children: [n.recommendation.by, " ", d.organizer],
                            }),
                            u.jsx("div", { className: "event-divider" }),
                            u.jsx("span", {
                              className: "event-price-label",
                              children: n.home.startsFrom,
                            }),
                            u.jsx("strong", {
                              className: "event-price",
                              children: d.price,
                            }),
                          ],
                        }),
                      ],
                    },
                    d.id,
                  ),
                )
              : u.jsx("div", {
                  className: "empty-state",
                  children: n.recommendation.empty,
                }),
          }),
        }),
      ],
    }),
  });
}
function pp({ slides: e, labels: t, title: n, thumbs: r = !1 }) {
  const [a, i] = x.useState(0),
    [l, o] = x.useState(
      () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    ),
    [s, c] = x.useState(!1),
    d = x.useRef(null),
    f = x.useRef(null),
    m = e.length,
    g = a % m,
    v = e[g],
    w =
      v.mediaType === "video" || /\.(mp4|webm|mov)(?:[?#].*)?$/i.test(v.image),
    S = (h) => {
      (i((h + m) % m), o(!0));
    };
  return (
    x.useEffect(() => {
      if (!window.IntersectionObserver) {
        c(!0);
        return;
      }
      const h = new IntersectionObserver(([p]) => c(p.isIntersecting), {
        threshold: 0.12,
      });
      return (h.observe(d.current), () => h.disconnect());
    }, []),
    x.useEffect(() => {
      if (!s || l || m < 2) return;
      const h = setInterval(() => i((p) => (p + 1) % m), 5500);
      return () => clearInterval(h);
    }, [s, l, m]),
    u.jsxs("div", {
      className: "photo-show",
      ref: d,
      role: "group",
      "aria-label": n,
      onKeyDown: (h) => {
        h.target.tagName !== "VIDEO" &&
          (h.key === "ArrowLeft" || h.key === "ArrowRight") &&
          (h.preventDefault(), S(g + (h.key === "ArrowRight" ? 1 : -1)));
      },
      children: [
        u.jsxs("div", {
          className: "f-carousel" + (w ? " motion-slide" : ""),
          onTouchStart: (h) => {
            f.current = h.touches.length === 1 ? h.touches[0] : null;
          },
          onTouchEnd: (h) => {
            const p = f.current;
            if (((f.current = null), !p || m < 2 || w)) return;
            const y = h.changedTouches[0].clientX - p.clientX,
              k = h.changedTouches[0].clientY - p.clientY;
            Math.abs(y) > 48 &&
              Math.abs(y) > Math.abs(k) * 1.35 &&
              S(g + (y < 0 ? 1 : -1));
          },
          children: [
            w
              ? s &&
                u.jsx(
                  "video",
                  {
                    playsInline: !0,
                    muted: !0,
                    autoPlay: !l,
                    controls: !0,
                    loop: !0,
                    src: v.image,
                  },
                  v.image,
                )
              : u.jsx(
                  "img",
                  {
                    loading: "eager",
                    fetchpriority: "low",
                    alt: v.title || n,
                    src: v.image,
                    style: { objectPosition: v.focus },
                  },
                  v.image,
                ),
            !w &&
              v.title &&
              u.jsx("span", {
                className: "photo-caption",
                "aria-live": l ? "polite" : "off",
                children: v.title,
              }),
            m > 1 &&
              u.jsxs("div", {
                className: "f-slidebar",
                children: [
                  u.jsx("button", {
                    type: "button",
                    "aria-label": t.previous,
                    onClick: () => S(g - 1),
                    children: u.jsx(Bf, {}),
                  }),
                  u.jsx("button", {
                    type: "button",
                    "aria-label": l ? t.play : t.pause,
                    onClick: () => o(!l),
                    children: l ? u.jsx(ho, {}) : u.jsx(Wf, {}),
                  }),
                  u.jsxs("span", { children: [g + 1, " / ", m] }),
                  u.jsx("button", {
                    type: "button",
                    "aria-label": t.next,
                    onClick: () => S(g + 1),
                    children: u.jsx(Hf, {}),
                  }),
                ],
              }),
          ],
        }),
        r &&
          u.jsx("div", {
            className: "photo-thumbs",
            children: e.map((h, p) =>
              u.jsx(
                "button",
                {
                  type: "button",
                  onClick: () => S(p),
                  "aria-label": h.title,
                  "aria-pressed": p === g,
                  children: u.jsx("img", {
                    loading: "eager",
                    fetchpriority: "low",
                    alt: "",
                    src: h.image,
                    style: { objectPosition: h.focus },
                  }),
                },
                h.image,
              ),
            ),
          }),
      ],
    })
  );
}
function e0() {
  return u.jsxs("svg", {
    className: "f-type",
    viewBox: "0 0 800 353",
    "aria-hidden": "true",
    children: [
      u.jsxs("defs", {
        children: [
          u.jsxs("g", {
            id: "w0",
            children: [
              u.jsx("path", {
                transform:
                  "translate(62.00 179.11) rotate(-8.89) scale(0.076093 -0.085065) translate(-576.5 -1)",
                d: "M1089 1030H839Q723 1030 723 1133V1188Q723 1253 658 1253H491Q426 1253 426 1188V1077Q426 952 579 897Q721 855 862 812Q1015 745 1015 590V247Q1015 1 769 1H380Q134 1 134 247V441Q134 516 64 516H310Q426 516 426 414V358Q426 293 491 293H658Q723 293 723 358V469Q723 594 570 650Q428 694 287 737Q134 804 134 956V1300Q134 1541 380 1541H769Q1015 1541 1015 1300V1105Q1015 1030 1089 1030Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(149.32 167.36) rotate(-6.60) scale(0.076093 -0.085010) translate(-625.5 0)",
                d: "M1116 1299V246Q1116 0 870 0H381Q135 0 135 246V1299Q135 1541 381 1541H870Q1116 1541 1116 1299ZM823 362V1188Q823 1253 758 1253H492Q427 1253 427 1188V362Q427 297 492 297H758Q823 297 823 362Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(251.67 158.03) rotate(-3.90) scale(0.076093 -0.085065) translate(-771.0 0)",
                d: "M1481 1540Q1408 1540 1407 1470V1449V70Q1407 0 1481 0H1230Q1166 0 1118 56L539 843Q498 899 466 899Q428 899 428 846V98Q428 0 312 0H61Q136 0 136 70L135 1470Q134 1540 61 1540H311Q361 1540 389 1512Q414 1479 438 1445Q518 1335 1114 488V1440Q1114 1475 1144 1505Q1178 1540 1231 1540Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(353.03 153.50) rotate(-1.24) scale(0.076093 -0.085231) translate(-611.5 0)",
                d: "M1089 1023H825Q723 1023 723 1125V1180Q723 1245 658 1245H491Q426 1245 426 1180V357Q426 292 491 292H658Q723 292 723 357L724 621H661Q587 621 587 547V811Q587 915 689 913L745 912L913 911Q1015 910 1015 809V246Q1015 0 769 0H379Q134 0 134 246V1292Q134 1537 379 1537H769Q1015 1537 1015 1292V1097Q1015 1023 1089 1023Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(439.51 153.36) rotate(1.04) scale(0.076093 -0.085176) translate(-579.5 0)",
                d: "M1094 1538Q1020 1538 1020 1464V1048Q1020 891 918 835Q1018 779 1018 620V74Q1018 0 1092 0H828Q726 0 726 102V584Q726 653 681 653Q671 653 661 649L493 579Q431 544 431 492L430 102Q430 0 328 0H65Q139 0 139 74V1464Q139 1538 65 1538H328Q430 1538 430 1436L431 913Q728 1007 728 1154V1436Q728 1538 830 1538Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(528.74 156.79) rotate(3.39) scale(0.076093 -0.085176) translate(-576.5 0)",
                d: "M1090 0H826Q724 0 724 102V449Q724 514 659 514H491Q428 514 428 444V102Q428 0 326 0H63Q137 0 137 74V1464Q137 1538 63 1538H770Q882 1538 947 1478Q1017 1414 1017 1297V954Q1017 840 916 770Q1016 714 1016 555V74Q1016 0 1090 0ZM725 1079V1186Q725 1251 660 1251H493Q428 1251 428 1186V848Q725 989 725 1079Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(618.38 163.90) rotate(5.75) scale(0.076093 -0.084955) translate(-581.0 1)",
                d: "M1101 0 386 -1Q135 -1 135 245V589Q135 734 288 806Q430 854 572 902Q725 962 725 1077V1188Q725 1253 660 1253H497Q432 1253 432 1188V1137Q432 1044 326 1030H61Q135 1030 135 1104V1299Q135 1541 386 1541H771Q1022 1541 1022 1299V75Q1022 0 1101 0ZM725 357V682Q574 629 511 586Q432 534 432 468V357Q432 292 497 292H660Q725 292 725 357Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(722.97 176.84) rotate(8.50) scale(0.076093 -0.085065) translate(-771.0 0)",
                d: "M1481 1540Q1408 1540 1407 1470V1449V70Q1407 0 1481 0H1230Q1166 0 1118 56L539 843Q498 899 466 899Q428 899 428 846V98Q428 0 312 0H61Q136 0 136 70L135 1470Q134 1540 61 1540H311Q361 1540 389 1512Q414 1479 438 1445Q518 1335 1114 488V1440Q1114 1475 1144 1505Q1178 1540 1231 1540Z",
              }),
            ],
          }),
          u.jsxs("g", {
            id: "w1",
            children: [
              u.jsx("path", {
                transform:
                  "translate(107.69 324.47) rotate(-4.62) scale(0.071016 -0.085065) translate(-642.0 0)",
                d: "M1222 1024H957Q855 1024 855 1126V1188Q855 1253 790 1253H493Q428 1253 428 1188V912H757Q855 912 855 796V545Q855 619 785 619L427 620V102Q427 0 325 0H62Q136 0 136 74V1466Q136 1540 62 1540H902Q1147 1540 1147 1294V1098Q1147 1024 1222 1024Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(193.79 319.71) rotate(-3.26) scale(0.071016 -0.085065) translate(-629.5 -1)",
                d: "M1107 516Q1033 516 1033 442V247Q1033 1 787 1H398Q152 1 152 247V1300Q152 1541 398 1541L786 1540Q897 1540 963 1480Q1033 1416 1033 1300V1096Q1033 990 948 866Q857 731 738 695Q586 648 519 599Q444 545 444 470V358Q444 293 509 293H676Q741 293 741 358V414Q741 516 843 516ZM741 1082V1188Q741 1253 676 1253H509Q444 1253 444 1188V850Q741 991 741 1082Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(275.09 316.73) rotate(-1.97) scale(0.071016 -0.085065) translate(-576.5 -1)",
                d: "M1089 1030H839Q723 1030 723 1133V1188Q723 1253 658 1253H491Q426 1253 426 1188V1077Q426 952 579 897Q721 855 862 812Q1015 745 1015 590V247Q1015 1 769 1H380Q134 1 134 247V441Q134 516 64 516H310Q426 516 426 414V358Q426 293 491 293H658Q723 293 723 358V469Q723 594 570 650Q428 694 287 737Q134 804 134 956V1300Q134 1541 380 1541H769Q1015 1541 1015 1300V1105Q1015 1030 1089 1030Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(373.62 315.08) rotate(-0.42) scale(0.071016 -0.085065) translate(-749.0 0)",
                d: "M1469 1024H1205Q1103 1024 1103 1126V1188Q1103 1253 1038 1253H960Q895 1253 895 1188V74Q895 0 970 0H530Q604 0 604 74L603 1188Q603 1253 538 1253H461Q396 1253 396 1188V1126Q396 1024 294 1024H29Q104 1024 104 1098V1294Q104 1540 349 1540H1149Q1395 1540 1395 1294V1098Q1395 1024 1469 1024Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(451.45 315.29) rotate(0.81) scale(0.071016 -0.085065) translate(-282.0 0)",
                d: "M503 1540Q426 1540 426 1470V1432L427 70Q427 0 501 0H61Q136 0 136 70L135 1470Q134 1540 61 1540Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(521.25 316.63) rotate(1.91) scale(0.071016 -0.085065) translate(-629.0 0)",
                d: "M1236 1540Q1175 1540 1160 1470L1155 1444L990 246Q973 118 920 62Q863 0 744 0H522Q404 0 347 62Q295 118 276 246L96 1470Q84 1540 22 1540H272Q369 1540 388 1442L559 362Q569 297 624 297H644Q700 297 709 362L869 1442Q886 1540 986 1540Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(612.28 319.99) rotate(3.35) scale(0.071016 -0.084955) translate(-581.0 1)",
                d: "M1101 0 386 -1Q135 -1 135 245V589Q135 734 288 806Q430 854 572 902Q725 962 725 1077V1188Q725 1253 660 1253H497Q432 1253 432 1188V1137Q432 1044 326 1030H61Q135 1030 135 1104V1299Q135 1541 386 1541H771Q1022 1541 1022 1299V75Q1022 0 1101 0ZM725 357V682Q574 629 511 586Q432 534 432 468V357Q432 292 497 292H660Q725 292 725 357Z",
              }),
              u.jsx("path", {
                transform:
                  "translate(696.86 324.76) rotate(4.69) scale(0.071016 -0.084900) translate(-579.0 0)",
                d: "M1095 497Q1020 497 1020 423V246Q1020 0 774 0H384Q137 0 137 246V1473Q137 1543 63 1543H314Q430 1543 430 1445V358Q430 293 495 293H662Q727 293 727 358V395Q727 497 844 497Z",
              }),
            ],
          }),
        ],
      }),
      u.jsx("use", { href: "#w0", y: "13", fill: "#471b0f" }),
      u.jsx("use", { href: "#w0", y: "10", fill: "#9f2816" }),
      u.jsx("use", { href: "#w0", y: "7", fill: "#d83d16" }),
      u.jsx("use", { href: "#w0", y: "4", fill: "#f3691f" }),
      u.jsx("use", { href: "#w0", y: "0", fill: "#fff9df" }),
      u.jsx("use", { href: "#w1", y: "13", fill: "#471b0f" }),
      u.jsx("use", { href: "#w1", y: "10", fill: "#9f2816" }),
      u.jsx("use", { href: "#w1", y: "7", fill: "#d83d16" }),
      u.jsx("use", { href: "#w1", y: "4", fill: "#f3691f" }),
      u.jsx("use", { href: "#w1", y: "0", fill: "#ffde45" }),
    ],
  });
}
const t0 = {
  id: {
    date: "13–15 Januari 2027",
    tickets: "Pilih Tiket",
    watch: "Tonton Teaser",
    starts: "Menuju festival",
    live: "Festival berlangsung",
    thanks: "Terima kasih!",
    about: "Tradisi Thailand",
    title: "Apa itu Songkran?",
    story:
      "Songkran adalah perayaan Tahun Baru tradisional Thailand setiap April. Keluarga berkumpul dan menuangkan air ke tangan orang yang lebih tua sebagai tanda hormat. Air juga melambangkan awal yang bersih dan harapan baik.",
    local:
      "Pada 13–15 Januari 2027, Dii Sabai membawa semangat Songkran ke Aloha PIK 2. Siapkan pistol airmu, nikmati hidangan Thailand, lalu berdansa di tepi pantai bersama DJ.",
    details: "Detail acara",
    guide: "Panduan pengunjung",
    close: "Tutup",
    play: "Putar",
    pause: "Jeda",
    unmute: "Aktifkan suara",
    mute: "Matikan suara",
    previous: "Foto sebelumnya",
    next: "Foto berikutnya",
    pickDay: "Pilih hari festival",
    dayInfo: "Pilih satu hari, atau datang selama tiga hari.",
    retry: "Coba lagi",
    units: ["Hari", "Jam", "Menit", "Detik"],
    scenes: ["Perang air", "Musik & DJ", "Kuliner Thailand"],
    family: "Keluarga",
  },
  en: {
    date: "13–15 January 2027",
    tickets: "Get Tickets",
    watch: "Watch Teaser",
    starts: "Festival starts in",
    live: "Festival is on",
    thanks: "Thank you!",
    about: "Thai traditions",
    title: "What is Songkran?",
    story:
      "Songkran is the traditional Thai New Year, celebrated each April. Families gather and gently pour water over the hands of elders as a sign of respect. Water also represents a fresh start and good fortune.",
    local:
      "On 13–15 January 2027, Dii Sabai brings the spirit of Songkran to Aloha PIK 2 with water battles, Thai food and DJ sets on the beach.",
    details: "Event details",
    guide: "Visitor guide",
    close: "Close",
    play: "Play",
    pause: "Pause",
    unmute: "Unmute",
    mute: "Mute",
    previous: "Previous slide",
    next: "Next slide",
    pickDay: "Choose a festival day",
    dayInfo: "Pick a single day or join all three.",
    retry: "Try again",
    units: ["Days", "Hours", "Minutes", "Seconds"],
    scenes: ["Water battle", "Music & DJs", "Thai food"],
    family: "Families",
  },
  zh: {
    date: "2027年1月13–15日",
    tickets: "选购门票",
    watch: "观看预告",
    starts: "距离开幕",
    live: "活动进行中",
    thanks: "谢谢参与！",
    about: "泰国传统",
    title: "什么是宋干节？",
    story:
      "宋干节又称泼水节，是泰国每年四月庆祝的传统新年。家人团聚，将清水轻轻浇在长辈的手上，表达敬意。水也象征着洗去烦恼，迎接好运。",
    local:
      "2027 年 1 月 13 日至 15 日，Dii Sabai 把宋干节的欢乐带到 Aloha PIK 2。一起参加泼水大战、品尝泰式美食，伴着 DJ 的音乐在海边起舞。",
    details: "活动详情",
    guide: "游客指南",
    close: "关闭",
    play: "播放",
    pause: "暂停",
    unmute: "开启声音",
    mute: "静音",
    previous: "上一张",
    next: "下一张",
    pickDay: "选择日期",
    dayInfo: "可选择单日票或三日通票。",
    retry: "重试",
    units: ["天", "小时", "分钟", "秒"],
    scenes: ["泼水大战", "音乐与DJ", "泰国美食"],
    family: "家庭",
  },
};
function bn() {
  return t0[$e().language];
}
function fc({ side: e }) {
  return u.jsxs("svg", {
    className: "f-spray " + e,
    viewBox: "0 0 100 130",
    fill: "currentColor",
    "aria-hidden": "true",
    children: [
      u.jsx("path", {
        d: "M4 75C19 49 38 23 67 20C101 17 98 50 72 49Q34 47 4 75Z",
      }),
      u.jsx("path", {
        fill: "#fff6d6",
        d: "M0 55C8 31 15 -1 31 2C51 5 41 21 31 26Q14 34 0 55ZM18 80C41 67 82 59 86 76Q91 96 65 87Q41 78 18 80Z",
      }),
      u.jsx("path", {
        d: "M23 96C55 94 79 109 65 122Q59 126 51 115Q37 99 23 96Z",
      }),
    ],
  });
}
function n0() {
  const e = bn(),
    [t, n] = x.useState(Date.now);
  x.useEffect(() => {
    const l = setInterval(() => n(Date.now()), 1e3);
    return () => clearInterval(l);
  }, []);
  const r = Date.parse("2027-01-13T15:00:00+07:00"),
    a = Date.parse("2027-01-15T22:00:00+07:00"),
    i = Math.max(0, Math.floor((r - t) / 1e3));
  return u.jsx("div", {
    className: "f-time",
    children: u.jsxs("div", {
      className: "f-wrap",
      children: [
        u.jsxs("div", {
          className: "f-intro",
          children: [
            u.jsx("img", { src: "./fest/mark.png", alt: "" }),
            u.jsx("strong", {
              children: t >= a ? e.thanks : t >= r ? e.live : e.starts,
            }),
          ],
        }),
        t < r &&
          u.jsx("div", {
            className: "f-clock",
            role: "timer",
            children: [
              Math.floor(i / 86400),
              Math.floor(i / 3600) % 24,
              Math.floor(i / 60) % 60,
              i % 60,
            ].map((l, o) =>
              u.jsxs(
                "div",
                {
                  children: [
                    u.jsx("strong", { children: String(l).padStart(2, "0") }),
                    u.jsx("span", { children: e.units[o] }),
                  ],
                },
                o,
              ),
            ),
          }),
      ],
    }),
  });
}
function r0() {
  const e = bn(),
    t = x.useRef(),
    n = x.useRef(),
    r = x.useRef(),
    a = x.useRef(!1),
    [i, l] = x.useState(!1),
    [o, s] = x.useState(!0),
    c = (f) => f.play().catch(() => {});
  (x.useEffect(() => {
    const f = t.current;
    if (!window.IntersectionObserver) return;
    let m = !1;
    const g = new IntersectionObserver(([v]) => {
      v.isIntersecting
        ? m && !r.current.open && ((m = !1), c(f))
        : ((m = !f.paused), f.pause());
    });
    return (g.observe(f), () => g.disconnect());
  }, []),
    x.useEffect(() => {
      const f = t.current;
      ((f.muted = !0),
        matchMedia("(prefers-reduced-motion: reduce)").matches || c(f));
    }, []));
  const d = () => {
    ((a.current = !t.current.paused),
      t.current.pause(),
      r.current.showModal(),
      (n.current.currentTime = 0),
      c(n.current));
  };
  return u.jsxs(u.Fragment, {
    children: [
      u.jsxs("section", {
        className: "f-hero",
        children: [
          u.jsx("video", {
            className: "f-back",
            ref: t,
            playsInline: !0,
            muted: !0,
            loop: !0,
            preload: "metadata",
            poster: "./fest/sunset.webp",
            src: "./fest/teaser.mp4",
            onPlay: () => l(!0),
            onPause: () => l(!1),
            onLoadedMetadata: (f) => {
              ((f.target.currentTime = 4.15), (f.target.playbackRate = 0.8));
            },
          }),
          u.jsx("div", { className: "f-shade" }),
          u.jsxs("div", {
            className: "f-center",
            children: [
              u.jsx("div", {
                className: "f-by",
                children: "DII SABAI PRESENTS",
              }),
              u.jsxs("h1", {
                "aria-label": "Songkran Festival",
                children: [
                  u.jsx(e0, {}),
                  u.jsx(fc, { side: "left" }),
                  u.jsx(fc, { side: "right" }),
                  u.jsx("i", {}),
                  u.jsx("i", {}),
                ],
              }),
              u.jsxs("div", {
                className: "f-meta",
                children: [
                  u.jsxs("span", { children: [u.jsx(Ty, {}), e.date] }),
                  u.jsxs(me, {
                    to: "/#venue",
                    children: [u.jsx(Cn, {}), "Aloha PIK 2"],
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "f-ctas",
                children: [
                  u.jsxs(me, {
                    to: "/#tiket",
                    onClick: () => {
                      var f;
                      return (f = document.getElementById("tiket")) == null
                        ? void 0
                        : f.scrollIntoView();
                    },
                    className: "f-btn",
                    children: [u.jsx(Kf, {}), e.tickets],
                  }),
                  u.jsxs("button", {
                    onClick: d,
                    className: "f-btn clear",
                    children: [
                      u.jsx(ho, { fill: "currentColor", size: 17 }),
                      e.watch,
                    ],
                  }),
                ],
              }),
            ],
          }),
          u.jsxs("div", {
            className: "f-controls",
            children: [
              u.jsx("button", {
                "aria-label": i ? e.pause : e.play,
                onClick: () => (i ? t.current.pause() : c(t.current)),
                children: i
                  ? u.jsx(Wf, { fill: "currentColor" })
                  : u.jsx(ho, { fill: "currentColor" }),
              }),
              u.jsx("button", {
                "aria-label": o ? e.unmute : e.mute,
                onClick: () => {
                  ((t.current.muted = !o), s(!o), o && c(t.current));
                },
                children: o ? u.jsx(Qy, {}) : u.jsx(by, {}),
              }),
            ],
          }),
          u.jsx("svg", {
            className: "f-wave",
            viewBox: "0 0 1440 56",
            preserveAspectRatio: "none",
            "aria-hidden": "true",
            children: u.jsx("path", {
              fill: "currentColor",
              d: "M0 31 Q90 -7 180 25 T360 25 T540 25 T720 25 T900 25 T1080 25 T1260 25 T1440 25 V56 H0Z",
            }),
          }),
        ],
      }),
      u.jsxs("dialog", {
        ref: r,
        className: "f-dialog",
        "aria-label": e.watch,
        onClick: (f) => {
          f.target === r.current && r.current.close();
        },
        onClose: () => {
          (n.current.pause(), a.current && c(t.current));
        },
        children: [
          u.jsx("button", {
            "aria-label": e.close,
            onClick: () => r.current.close(),
            children: u.jsx(qf, {}),
          }),
          u.jsx("video", {
            ref: n,
            playsInline: !0,
            controls: !0,
            preload: "none",
            src: "./fest/teaser.mp4",
          }),
        ],
      }),
      u.jsx(n0, {}),
    ],
  });
}
function a0({ events: e, banners: t }) {
  const n = bn(),
    { language: r } = $e(),
    i = [
      ...["./fest/splash.webp", "./fest/show.webp", "./fest/food.webp"].map(
        (l, o) => ({ image: l, title: n.scenes[o] }),
      ),
      ...t.filter((l) => l.image),
    ];
  return u.jsxs("section", {
    className: "f-high f-wrap",
    id: "event",
    children: [
      u.jsx("span", { id: "event-seru" }),
      u.jsxs("div", {
        className: "f-story",
        id: "about",
        children: [
          u.jsx(pp, { slides: i, labels: n, title: n.about }),
          u.jsxs("div", {
            children: [
              u.jsx("span", { className: "f-label", children: n.about }),
              u.jsx("h2", { children: n.title }),
              u.jsx("p", { children: n.story }),
              u.jsx("p", { children: n.local }),
              e.map((l) =>
                u.jsxs(
                  me,
                  {
                    className: "f-more",
                    to: "/events/" + l.id,
                    children: [
                      e.length === 1 ? n.details : Ca(l.title, r),
                      u.jsx(_y, { size: 20 }),
                    ],
                  },
                  l.id,
                ),
              ),
            ],
          }),
        ],
      }),
    ],
  });
}
function i0({ dates: e, selected: t, choose: n }) {
  const r = bn(),
    { language: a, t: i } = $e();
  return e != null && e.length
    ? u.jsx("div", {
        className: "f-days",
        role: "group",
        "aria-label": r.pickDay,
        children: e.map((l, o) =>
          u.jsxs(
            "button",
            {
              "aria-pressed": t === o,
              onClick: () => n(o),
              children: [
                u.jsx("span", {
                  children:
                    a === "zh" ? "第" + (o + 1) + "天" : "Day " + (o + 1),
                }),
                u.jsx("strong", {
                  children: new Intl.DateTimeFormat(
                    a === "zh" ? "zh-CN" : a === "en" ? "en-GB" : "id-ID",
                    { day: "numeric", month: "long" },
                  ).format(new Date(l.date + "T00:00:00")),
                }),
                u.jsxs("small", {
                  children: [l.available, " ", i.checkout.remaining],
                }),
              ],
            },
            l.date,
          ),
        ),
      })
    : null;
}
function l0({ item: e }) {
  const t = "#fa5726",
    n = "#fff6d8",
    r = "#38bbbb",
    a = "#391e17",
    i = "#ffcd38";
  return u.jsxs("svg", {
    viewBox: "0 0 114 94",
    "aria-hidden": "true",
    fill: n,
    stroke: a,
    strokeWidth: "3.1",
    strokeLinejoin: "round",
    strokeLinecap: "round",
    children: [
      u.jsx("ellipse", {
        fill: "#e09a1e",
        stroke: "none",
        opacity: ".6",
        cx: "57",
        cy: "84",
        rx: "35",
        ry: "4",
      }),
      e === 0 &&
        u.jsxs("g", {
          transform: "rotate(-15 57 44)",
          children: [
            u.jsx("path", {
              fill: r,
              d: "M16 26a10 10 0 010-20h35v20z",
              transform: "translate(5 5)",
            }),
            u.jsx("path", { d: "M35 17h10M28 17h1", stroke: n }),
            u.jsx("path", {
              fill: t,
              d: "M30 42h18l-7 31q-1 5-6 5h-9q-5 0-4-5z",
            }),
            u.jsx("path", { d: "M46 61h6q10 0 10-10v-9H46zM52 47l-1 6" }),
            u.jsx("path", { fill: t, d: "M65 32h22v14H65z" }),
            u.jsx("rect", {
              x: "79",
              y: "27",
              width: "12",
              height: "23",
              fill: r,
              rx: "2",
            }),
            u.jsx("rect", {
              x: "22",
              y: "26",
              width: "49",
              height: "25",
              rx: "6",
            }),
            u.jsx("path", { d: "M33 34v8m7-8v8", stroke: t }),
            u.jsx("circle", { cx: "56", cy: "38", r: "7", fill: i }),
            u.jsx("path", {
              d: "M97 38l11-1m-11-6 7-5m-7 19 7 4",
              stroke: "#087e86",
              strokeWidth: "4",
            }),
          ],
        }),
      e === 1 &&
        u.jsxs("g", {
          transform: "rotate(-13 57 46)",
          children: [
            u.jsx("ellipse", {
              cx: "57",
              cy: "39",
              rx: "42",
              ry: "20",
              fill: t,
            }),
            u.jsx("path", { d: "M16 43q39-21 82 0v17H16z", fill: i }),
            u.jsx("path", {
              fill: r,
              d: "M15 38c0 27 84 27 84 0v22c0 27-84 27-84 0z",
            }),
            u.jsx("path", {
              d: "M33 57v12m5-10v12m37-12v11m5-13v11",
              stroke: n,
            }),
            u.jsx("path", {
              d: "M56 53l5 10 10 1-8 7 2 10-9-5-10 5 2-10-7-7 10-1z",
              fill: n,
            }),
            u.jsx("path", { d: "M85 8v13m-6-7h12", stroke: a }),
          ],
        }),
      e === 2 &&
        u.jsxs("g", {
          transform: "rotate(11 57 46)",
          children: [
            u.jsx("path", { d: "M50 20c-13-19 29-19 16 0", fill: "none" }),
            u.jsx("rect", {
              x: "32",
              y: "20",
              width: "49",
              height: "60",
              fill: r,
              rx: "7",
            }),
            u.jsx("rect", {
              x: "39",
              y: "32",
              width: "35",
              height: "43",
              rx: "4",
              fill: n,
            }),
            u.jsx("rect", {
              x: "45",
              y: "37",
              width: "23",
              height: "33",
              fill: i,
              rx: "4",
            }),
            u.jsx("path", {
              d: "M53 42h6m-7 13 8-8m-6 15 8-8",
              strokeWidth: "2.4",
            }),
            u.jsx("rect", {
              x: "29",
              y: "17",
              width: "55",
              height: "13",
              rx: "4",
              fill: t,
            }),
            u.jsx("path", { d: "M39 23h6m23 0h6", stroke: n }),
            u.jsx("path", {
              d: "M24 43c-3 4-6 9-6 11a6 6 0 0012 0q0-3-6-11M90 31q-5 6-5 10a5 5 0 0010 0q0-3-5-10",
              fill: r,
            }),
          ],
        }),
      e === 3 &&
        u.jsxs("g", {
          transform: "rotate(-9 57 47)",
          children: [
            u.jsx("path", { d: "M33 28h50l-9 48q0 5-6 5H46q-6 0-6-5z" }),
            u.jsx("path", {
              d: "M36 44q11-8 21-2t23-1l-6 35q-1 5-6 5H46q-6 0-6-5z",
              fill: t,
            }),
            u.jsx("path", {
              d: "M67 36l7-26h15",
              fill: "none",
              strokeWidth: "5",
            }),
            u.jsx("rect", {
              x: "29",
              y: "23",
              width: "56",
              height: "10",
              rx: "4",
              fill: r,
            }),
            u.jsx("path", { d: "M48 55l3 16", stroke: n }),
            u.jsx("path", {
              d: "M19 19a21 21 0 0040 0z",
              transform: "rotate(45 39 19)",
              fill: i,
            }),
            u.jsx("path", {
              d: "M36 17l-8 9m12-5-1 11m-8-20-10 3",
              strokeWidth: "2.2",
            }),
            u.jsx("path", { d: "M89 46h13m-6-6v13" }),
          ],
        }),
    ],
  });
}
const Ns = {
    id: {
      kit: "Termasuk dalam tiket",
      gear: "Paket festival",
      pick: "Ambil saat check-in dengan menunjukkan tiketmu. Berlaku untuk 1 Day Pass dan 3 Day Pass.",
      items: [
        "Pistol air",
        "Gelang neon",
        "Pouch HP tahan air",
        "1 minuman selamat datang",
      ],
      guide: "Panduan di lokasi",
      comfort: "Kenyamanan & keamanan festival",
      facilities: [
        [
          "Isi ulang air",
          "Isi pistol airmu di titik isi ulang. Gunakan air bersih dan hanya bermain di zona basah.",
        ],
        [
          "Keamanan area",
          "Ikuti arahan petugas. Jaga area makan tetap kering dan hindari menyemprot wajah orang lain.",
        ],
        [
          "Shower & toilet",
          "Bawa handuk dan baju ganti. Tanyakan lokasi shower dan toilet kepada petugas di Aloha.",
        ],
      ],
      about: "Tentang Dii Sabai",
      name: "Rasa Thailand di tepi pantai",
      intro:
        "Dii Sabai adalah restoran Thailand di Aloha Pasir Putih, PIK 2. Nikmati tom yum hangat untuk berbagi, lalu tutup makanmu dengan ketan mangga dan santan.",
      detail:
        "Saat matahari turun, lampu-lampu di atas pasir mulai menyala. Duduk sebentar, pesan minuman dingin, dan nikmati sore bersama teman atau keluarga.",
      gallery: "Suasana Dii Sabai dan Aloha",
      photos: [
        "Dii Sabai saat malam",
        "Pasir Putih, PIK 2",
        "Sajian khas Thailand",
        "Senja di pantai",
        "Dii Sabai BBQ Bar & Lounge",
        "Aloha dari atas",
      ],
      locate: "Lihat lokasi restoran",
    },
    en: {
      kit: "Included with your ticket",
      gear: "Your festival kit",
      pick: "Show your ticket at check-in to collect your kit. Included with both the 1 Day Pass and 3 Day Pass.",
      items: [
        "Water gun",
        "Glow wristband",
        "Waterproof phone pouch",
        "1 welcome drink",
      ],
      guide: "At the venue",
      comfort: "Festival comfort & safety",
      facilities: [
        [
          "Water refill",
          "Refill your water gun at the refill station. Use clean water and keep water play in the splash zone.",
        ],
        [
          "Area safety",
          "Follow staff instructions, keep the dining area dry and avoid spraying anyone in the face.",
        ],
        [
          "Showers & toilets",
          "Bring a towel and a change of clothes. Ask Aloha staff for directions to the showers and toilets.",
        ],
      ],
      about: "About Dii Sabai",
      name: "Thai cooking by the beach",
      intro:
        "Dii Sabai is a Thai restaurant at Aloha Pasir Putih, PIK 2. Share a steaming bowl of tom yum, then finish with mango sticky rice and coconut milk.",
      detail:
        "As the sun goes down, strings of lights glow above the sand. Settle in with a cold drink and spend the evening with friends or family.",
      gallery: "Dii Sabai and Aloha photo gallery",
      photos: [
        "Dii Sabai at night",
        "Pasir Putih, PIK 2",
        "Thai dishes to share",
        "Sunset on the beach",
        "Dii Sabai BBQ Bar & Lounge",
        "Aloha from above",
      ],
      locate: "Find the restaurant",
    },
    zh: {
      kit: "门票包含",
      gear: "节日礼包",
      pick: "单日票和三日通票均含节日礼包，凭票在签到处领取。",
      items: ["水枪", "荧光手环", "防水手机袋", "一杯迎宾饮料"],
      guide: "现场指南",
      comfort: "设施与安全",
      facilities: [
        ["补水站", "请在补水站为水枪加水，仅使用清水并在指定泼水区内玩水。"],
        [
          "场地安全",
          "请听从工作人员指引，保持用餐区干燥，避免向他人的脸部喷水。",
        ],
        [
          "淋浴与洗手间",
          "请携带毛巾和换洗衣物。可向 Aloha 工作人员询问淋浴区和洗手间的位置。",
        ],
      ],
      about: "关于 Dii Sabai",
      name: "海边的泰国风味",
      intro:
        "Dii Sabai 是一家位于 PIK 2 的 Aloha Pasir Putih 海滩的泰国餐厅。和亲友分享一锅热气腾腾的冬阴功汤，再来一份淋上椰浆的芒果糯米饭。",
      detail:
        "日落时分，沙滩上的串灯渐渐亮起。点一杯冷饮，和家人朋友一起享受海边的傍晚。",
      gallery: "Dii Sabai 和 Aloha 相册",
      photos: [
        "夜晚的 Dii Sabai",
        "PIK 2 白沙滩",
        "泰式美食",
        "海边日落",
        "Dii Sabai BBQ Bar & Lounge",
        "俯瞰 Aloha",
      ],
      locate: "查看餐厅位置",
    },
  },
  o0 = [
    "./fest/resto-night.webp",
    "./fest/aloha-elephants.webp",
    "./fest/thai-table.webp",
    "./fest/sunset.webp",
    "./fest/dii-sabai.webp",
    "./fest/aloha.webp",
  ],
  s0 = [Ny, Ay, Oy];
function u0() {
  const e = Ns[$e().language];
  return u.jsxs("section", {
    className: "kit f-wrap",
    "aria-labelledby": "kit-title",
    children: [
      u.jsxs("div", {
        className: "kit-copy",
        children: [
          u.jsx("span", { className: "f-label", children: e.kit }),
          u.jsx("h2", { id: "kit-title", children: e.gear }),
          u.jsx("p", { children: e.pick }),
        ],
      }),
      u.jsx("ul", {
        children: e.items.map((t, n) =>
          u.jsxs(
            "li",
            {
              children: [
                u.jsx(l0, { item: n }),
                u.jsx("strong", { children: t }),
              ],
            },
            t,
          ),
        ),
      }),
    ],
  });
}
function c0() {
  const e = Ns[$e().language];
  return u.jsxs("section", {
    className: "comfort f-wrap",
    id: "fasilitas",
    children: [
      u.jsx("span", { className: "f-label", children: e.guide }),
      u.jsx("h2", { children: e.comfort }),
      u.jsx("div", {
        className: "features",
        children: e.facilities.map(([t, n], r) => {
          const a = s0[r];
          return u.jsxs(
            "div",
            {
              children: [
                u.jsx(a, { "aria-hidden": "true", size: 30, strokeWidth: 2 }),
                u.jsxs("div", {
                  children: [
                    u.jsx("h3", { children: t }),
                    u.jsx("p", { children: n }),
                  ],
                }),
              ],
            },
            t,
          );
        }),
      }),
    ],
  });
}
function d0() {
  const e = Ns[$e().language],
    t = bn();
  return u.jsxs("section", {
    id: "resto",
    className: "restaurant f-wrap f-story",
    children: [
      u.jsxs("div", {
        children: [
          u.jsx("span", { className: "f-label", children: e.about }),
          u.jsx("h2", { children: e.name }),
          u.jsx("p", { children: e.intro }),
          u.jsx("p", { children: e.detail }),
          u.jsxs("a", {
            href: "https://www.google.com/maps/search/?api=1&query=Dii+Sabai+Aloha+Pasir+Putih+PIK+2",
            target: "_blank",
            rel: "noreferrer",
            className: "f-more",
            children: [u.jsx(Cn, { size: 19 }), e.locate],
          }),
        ],
      }),
      u.jsx(pp, {
        labels: t,
        slides: o0.map((n, r) => ({
          image: n,
          title: e.photos[r],
          focus: r === 1 ? "50% 72%" : void 0,
        })),
        title: e.gallery,
        thumbs: !0,
      }),
    ],
  });
}
function f0() {
  const { t: e } = $e();
  return u.jsxs("footer", {
    className: "footer",
    children: [
      u.jsxs("div", {
        className: "container footer-grid",
        children: [
          u.jsx("div", {
            className: "footer-brand",
            children: u.jsx(me, { to: "/", children: u.jsx(Gf, {}) }),
          }),
          u.jsxs("div", {
            children: [
              u.jsx("strong", { children: e.footer.event }),
              u.jsx(me, { to: "/#event", children: e.footer.eventDetail }),
              u.jsx(me, { to: "/#venue", children: e.footer.venue }),
              u.jsx(me, { to: "/#faq", children: e.footer.faq }),
              u.jsx(me, { to: "/#resto", children: "Dii Sabai" }),
            ],
          }),
          u.jsxs("div", {
            children: [
              u.jsx("strong", { children: e.footer.contact }),
              u.jsxs("a", {
                href: "https://www.google.com/maps/search/?api=1&query=Aloha%20Pasir%20Putih%20PIK%202",
                target: "_blank",
                rel: "noreferrer",
                children: [u.jsx(Cn, { size: 15 }), " Aloha Pasir Putih PIK 2"],
              }),
              u.jsxs("a", {
                href: "https://www.instagram.com/event.diisabai/",
                target: "_blank",
                rel: "noreferrer",
                children: [u.jsx(Iy, { size: 15 }), " @event.diisabai"],
              }),
              u.jsxs("a", {
                href: "https://www.tiktok.com/@diisabai.id",
                target: "_blank",
                rel: "noreferrer",
                children: [u.jsx($f, { size: 15 }), " @diisabai.id"],
              }),
              u.jsxs("a", {
                href: "https://wa.me/62822999188",
                target: "_blank",
                rel: "noreferrer",
                children: [u.jsx(Dy, { size: 15 }), " +62 822 999 188"],
              }),
              u.jsxs("a", {
                href: "mailto:diisabaiindonesia@gmail.com",
                children: [
                  u.jsx(My, { size: 15 }),
                  " diisabaiindonesia@gmail.com",
                ],
              }),
            ],
          }),
        ],
      }),
      u.jsxs("div", {
        className: "container footer-bottom",
        children: ["© 2027 DII SABAI. ", e.footer.rights],
      }),
    ],
  });
}
const p0 = {
  id: [
    "Beranda",
    "Festival",
    "Tiket",
    "Lokasi",
    "FAQ",
    "Dii Sabai",
    "Pilih Tiket",
  ],
  en: [
    "Home",
    "Festival",
    "Tickets",
    "Venue",
    "FAQ",
    "Dii Sabai",
    "Get Tickets",
  ],
  zh: ["首页", "活动", "门票", "地点", "常见问题", "Dii Sabai", "选购门票"],
};
function h0() {
  const { language: e, setLanguage: t } = $e(),
    { pathname: n, hash: r } = tn(),
    [a, i] = x.useState(!1),
    [l, o] = x.useState(r),
    s = p0[e];
  (x.useEffect(() => {
    document.documentElement.lang = e;
  }, [e]),
    x.useEffect(() => {
      i(!1);
      const d = r.slice(1);
      d
        ? requestAnimationFrame(() => {
            var g;
            return (g = document.getElementById(d)) == null
              ? void 0
              : g.scrollIntoView();
          })
        : window.scrollTo({ top: 0, behavior: "instant" });
      function f() {
        if (n !== "/") return;
        const g = ["resto", "faq", "venue", "fasilitas", "tiket", "event"].find(
          (v) => {
            var w;
            return (
              (((w = document.getElementById(v)) == null
                ? void 0
                : w.getBoundingClientRect().top) ?? 1 / 0) < 180
            );
          },
        );
        o(g === "fasilitas" ? "#venue" : g ? "#" + g : "");
      }
      function m(g) {
        g.key === "Escape" && i(!1);
      }
      return (
        requestAnimationFrame(f),
        window.addEventListener("keydown", m),
        window.addEventListener("scroll", f, { passive: !0 }),
        () => {
          (window.removeEventListener("scroll", f),
            window.removeEventListener("keydown", m));
        }
      );
    }, [n, r]));
  const c = (d) => {
    var f;
    (i(!1),
      n === "/" &&
        d === r &&
        (d
          ? (f = document.getElementById(d.slice(1))) == null ||
            f.scrollIntoView()
          : window.scrollTo({ top: 0 })));
  };
  return u.jsx("header", {
    className: "f-head",
    children: u.jsxs("div", {
      className: "f-wrap",
      children: [
        u.jsx(me, {
          "aria-label": "Dii Sabai",
          to: "/",
          onClick: () => c(""),
          children: u.jsx(Gf, {}),
        }),
        u.jsx("nav", {
          id: "f-links",
          className: a ? "expanded" : "",
          children: ["", "#event", "#tiket", "#venue", "#faq", "#resto"].map(
            (d, f) =>
              u.jsx(
                me,
                {
                  to: "/" + d,
                  onClick: () => c(d),
                  "aria-current": (
                    n === "/" ? l === d : n === "/ticket" && f === 2
                  )
                    ? "location"
                    : void 0,
                  children: s[f],
                },
                d,
              ),
          ),
        }),
        u.jsxs("div", {
          className: "f-tools",
          children: [
            u.jsxs("label", {
              className: "f-lang",
              children: [
                u.jsx(Ry, { size: 18 }),
                e === "zh" ? "中文" : e.toUpperCase(),
                u.jsx(Uf, { size: 15 }),
                u.jsxs("select", {
                  value: e,
                  "aria-label": "Language",
                  onChange: (d) => t(d.target.value),
                  children: [
                    u.jsx("option", { value: "id", children: "Indonesia" }),
                    u.jsx("option", { value: "en", children: "English" }),
                    u.jsx("option", { value: "zh", children: "中文" }),
                  ],
                }),
              ],
            }),
            u.jsxs(me, {
              className: "f-btn",
              to: "/#tiket",
              onClick: () => c("#tiket"),
              children: [u.jsx(Kf, { size: 19 }), s[6]],
            }),
            u.jsx("button", {
              className: "f-menu",
              "aria-expanded": a,
              "aria-controls": "f-links",
              "aria-label": "Menu",
              onClick: () => i(!a),
              children: a ? u.jsx(qf, {}) : u.jsx(Ly, {}),
            }),
          ],
        }),
      ],
    }),
  });
}
function m0({
  compact: e = !1,
  day: t = 1,
  tickets: n = [],
  eventId: r = "songkran-2026",
  title: a,
}) {
  const { language: i, t: l } = $e();
  return u.jsx("section", {
    className: e
      ? "section ticket-section compact-ticket-section"
      : "section ticket-section",
    children: u.jsxs("div", {
      className: "container",
      children: [
        e &&
          u.jsxs("div", {
            className: "section-heading row-heading",
            children: [
              u.jsxs("div", {
                children: [
                  u.jsx("span", {
                    className: "section-kicker",
                    children: l.home.ticketOptions,
                  }),
                  u.jsx("h2", { children: a || l.home.ticketTitle }),
                ],
              }),
              u.jsxs(me, {
                to: `/ticket?event=${r}`,
                className: "text-link",
                children: [l.home.seeAllTickets, " ", u.jsx(po, { size: 16 })],
              }),
            ],
          }),
        u.jsx("div", {
          className: "ticket-grid",
          children: n.length
            ? n.map((o, s) => {
                const c = Jg(o, i);
                return u.jsxs(
                  "article",
                  {
                    className: "ticket-card",
                    children: [
                      u.jsxs("div", {
                        className: `ticket-art ticket-art-${s + 1}`,
                        children: [
                          u.jsx("img", {
                            alt: "",
                            loading: "lazy",
                            src:
                              s % 2 ? "./fest/day-3.webp" : "./fest/day-2.webp",
                          }),
                          u.jsx("span", {
                            children:
                              c.label ||
                              (s === 0 ? "ONE DAY" : "FULL FESTIVAL"),
                          }),
                          u.jsx("strong", { children: c.name }),
                        ],
                      }),
                      u.jsxs("div", {
                        className: "ticket-body",
                        children: [
                          u.jsx("p", {
                            children:
                              i === "en" && o.id === "one-day"
                                ? "Pick a day to join the festival at Aloha PIK 2."
                                : i === "en" && o.id === "three-day"
                                  ? "Enjoy all three festival days with your selected session."
                                  : c.description,
                          }),
                          u.jsxs("div", {
                            className: "ticket-price",
                            children: [
                              u.jsx("small", { children: l.home.startsFrom }),
                              u.jsx("strong", { children: o.shortPrice }),
                            ],
                          }),
                          u.jsxs(me, {
                            to: `/ticket?event=${o.eventId || r}&type=${o.id}&day=${t}`,
                            className: "btn btn-primary full",
                            children: [
                              l.home.chooseTicket,
                              " ",
                              u.jsx(po, { size: 18 }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  },
                  o.id,
                );
              })
            : u.jsx("div", {
                className: "empty-state",
                children: l.home.noTickets,
              }),
        }),
      ],
    }),
  });
}
const y0 = { data: null, loading: !1, error: "" },
  cr = Te(
    "public/fetchPublicData",
    async () => (await Ne("/api/v1/public")).data,
  ),
  g0 = Ts({
    name: "public",
    initialState: y0,
    reducers: {},
    extraReducers: (e) => {
      e.addCase(cr.pending, (t) => {
        ((t.loading = !0), (t.error = ""));
      })
        .addCase(cr.fulfilled, (t, n) => {
          ((t.loading = !1), (t.data = n.payload));
        })
        .addCase(cr.rejected, (t, n) => {
          ((t.loading = !1),
            (t.error = n.error.message || "Gagal mengambil data website"));
        });
    },
  }),
  v0 = g0.reducer,
  hp = "Aloha Pasir Putih PIK 2",
  k0 = `https://www.google.com/maps?q=${encodeURIComponent(hp)}&output=embed`,
  w0 = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(hp)}`,
  pc = [
    "./images/icons/01_pistol_air/02_pistol_air_compact_white.svg",
    "./images/icons/02_perlengkapan_air/04_gayung_air_white.svg",
    "./images/icons/03_aksesoris_tropis/01_kacamata_renang_white.svg",
    "./images/icons/04_dekorasi_festival/04_bendera_festival_white.svg",
    "./images/icons/02_perlengkapan_air/05_splash_bunga_white.svg",
    "./images/icons/03_aksesoris_tropis/05_pohon_kelapa_white.svg",
    "./images/icons/04_dekorasi_festival/03_candi_thailand_white.svg",
    "./images/icons/01_pistol_air/05_pistol_air_big_spray_white.svg",
  ];
function x0(e) {
  return pc[(e * 5 + 3) % pc.length];
}
function S0({ answer: e }) {
  var t, n;
  return typeof e == "string"
    ? u.jsx("p", { children: e })
    : u.jsxs("div", {
        className: "faq-answer-content",
        children: [
          e.intro && u.jsx("strong", { children: e.intro }),
          (t = e.points) != null && t.length
            ? u.jsx("ul", {
                children: e.points.map((r) => u.jsx("li", { children: r }, r)),
              })
            : null,
          (n = e.sections) == null
            ? void 0
            : n.map((r) =>
                u.jsxs(
                  "div",
                  {
                    className: "faq-answer-section",
                    children: [
                      u.jsx("strong", { children: r.title }),
                      u.jsx("ul", {
                        children: r.points.map((a) =>
                          u.jsx("li", { children: a }, a),
                        ),
                      }),
                    ],
                  },
                  r.title,
                ),
              ),
        ],
      });
}
function P0() {
  var w;
  const e = y1(),
    { t } = $e(),
    { data: n, loading: r, error: a } = k1((S) => S.public),
    [i, l] = x.useState(0),
    o = bn(),
    [s, c] = x.useState(!1),
    [d, f] = x.useState(0),
    m = (n == null ? void 0 : n.banners) || [],
    g = (n == null ? void 0 : n.events) || [],
    v = (n == null ? void 0 : n.tickets) || [];
  return (
    x.useEffect(() => {
      e(cr());
    }, [e]),
    u.jsxs("div", {
      className: "site-shell f-home",
      children: [
        u.jsx(h0, {}),
        u.jsxs("main", {
          children: [
            u.jsx(r0, {}),
            u.jsx(a0, { banners: m, events: g.slice(0, 1) }),
            g.length > 1 && u.jsx(Xg, { items: g }),
            u.jsx(u0, {}),
            u.jsxs("div", {
              id: "tiket",
              children: [
                u.jsxs("div", {
                  className: "f-wrap",
                  children: [
                    u.jsx("span", {
                      className: "f-label",
                      children: t.home.ticketOptions,
                    }),
                    u.jsx("h2", { children: o.tickets }),
                    u.jsx("p", { children: o.dayInfo }),
                    u.jsx(i0, {
                      dates:
                        (w = n == null ? void 0 : n.stock) == null
                          ? void 0
                          : w.dates,
                      selected: i,
                      choose: l,
                    }),
                    u.jsxs("div", {
                      className: "f-sessions",
                      children: [
                        u.jsxs("span", {
                          children: [t.checkout.daySession, " · ", o.family],
                        }),
                        u.jsxs("span", {
                          children: [t.checkout.nightSession, " · 18+"],
                        }),
                      ],
                    }),
                  ],
                }),
                a
                  ? u.jsxs("div", {
                      className: "empty-state",
                      children: [
                        a,
                        " ",
                        u.jsx("button", {
                          className: "f-btn",
                          onClick: () => e(cr()),
                          children: o.retry,
                        }),
                      ],
                    })
                  : r && !n
                    ? u.jsx("div", {
                        className: "empty-state",
                        children: t.common.loading,
                      })
                    : u.jsx(m0, { tickets: v, day: i + 1 }),
              ],
            }),
            u.jsx(c0, {}),
            u.jsx("section", {
              className: "section",
              id: "venue",
              children: u.jsxs("div", {
                className: "container venue-card",
                children: [
                  u.jsx("div", {
                    className: "f-place",
                    children: u.jsx("img", {
                      loading: "lazy",
                      alt: "Aloha PIK 2",
                      src: "./fest/aloha-elephants.webp",
                    }),
                  }),
                  u.jsxs("div", {
                    className: "venue-copy",
                    children: [
                      u.jsx("span", {
                        className: "section-kicker",
                        children: t.footer.venue,
                      }),
                      u.jsx("h2", { children: t.home.venueTitle }),
                      u.jsx("p", { children: t.home.venueCopy }),
                      u.jsxs("div", {
                        className: "venue-facts",
                        children: [
                          u.jsxs("span", {
                            children: [
                              u.jsx(Cn, {}),
                              " Aloha Pasir Putih, PIK 2",
                            ],
                          }),
                          u.jsxs("span", {
                            children: [u.jsx($f, {}), " ", t.home.outdoorArea],
                          }),
                        ],
                      }),
                      u.jsxs("a", {
                        href: w0,
                        className: "btn btn-primary venue-map-link",
                        target: "_blank",
                        rel: "noreferrer",
                        children: [
                          u.jsx(Cn, { size: 17 }),
                          " ",
                          t.home.directions,
                        ],
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    className: "venue-map",
                    children: s
                      ? u.jsx("iframe", {
                          title: "Aloha Pasir Putih PIK 2 Google Maps",
                          src: k0,
                          loading: "lazy",
                          referrerPolicy: "no-referrer-when-downgrade",
                        })
                      : u.jsxs("button", {
                          type: "button",
                          className: "f-map-cover",
                          onClick: () => c(!0),
                          children: [
                            u.jsx("img", {
                              loading: "lazy",
                              alt: "",
                              src: "./fest/aloha.webp",
                            }),
                            u.jsxs("span", {
                              children: [
                                u.jsx(Cn, { size: 20 }),
                                "Google Maps · Aloha PIK 2",
                              ],
                            }),
                          ],
                        }),
                  }),
                ],
              }),
            }),
            u.jsx("section", {
              className: "section faq-section",
              id: "faq",
              children: u.jsxs("div", {
                className: "container faq-grid",
                children: [
                  u.jsxs("div", {
                    className: "faq-heading",
                    children: [
                      u.jsx("span", {
                        className: "section-kicker",
                        children: t.footer.faq,
                      }),
                      u.jsx("h4", { children: t.home.faqTitle }),
                      u.jsx("p", { children: t.home.faqCopy }),
                      u.jsxs("a", {
                        className: "f-more",
                        href: "./fest/guide.pdf",
                        target: "_blank",
                        rel: "noreferrer",
                        download: "Songkran-Guide.pdf",
                        children: [o.guide, " ", u.jsx(po, { size: 18 })],
                      }),
                    ],
                  }),
                  u.jsx("div", {
                    className: "faq-list",
                    children: t.faq.map(([S, h], p) =>
                      u.jsxs(
                        "article",
                        {
                          className: d === p ? "faq-item open" : "faq-item",
                          children: [
                            u.jsxs("button", {
                              type: "button",
                              className: "faq-question",
                              onClick: () => f((y) => (y === p ? -1 : p)),
                              "aria-expanded": d === p,
                              children: [
                                u.jsx("span", {
                                  className: "faq-sequence-icon",
                                  children: u.jsx("img", {
                                    src: x0(p),
                                    alt: "",
                                    "aria-hidden": "true",
                                  }),
                                }),
                                u.jsx("h3", { children: S }),
                                u.jsx(Uf, { size: 20 }),
                              ],
                            }),
                            u.jsx("div", {
                              className: "faq-answer",
                              children: u.jsx(S0, { answer: h }),
                            }),
                          ],
                        },
                        S,
                      ),
                    ),
                  }),
                ],
              }),
            }),
            u.jsx(d0, {}),
          ],
        }),
        u.jsx(f0, {}),
      ],
    })
  );
}
const C0 = Ln.lazy(() =>
    xi(
      () => import("./EventDetailPage-Y2QxD8tQ.js"),
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    ),
  ),
  j0 = Ln.lazy(() =>
    xi(
      () => import("./TicketPage-BmFyJfF3.js"),
      __vite__mapDeps([3, 4, 1]),
      import.meta.url,
    ),
  ),
  E0 = Ln.lazy(() =>
    xi(
      () => import("./TransactionDetailPage-DvCGHYCb.js"),
      __vite__mapDeps([5, 4, 2]),
      import.meta.url,
    ),
  );
function _0() {
  return u.jsx(Yg, {
    children: u.jsx(Ln.Suspense, {
      fallback: u.jsx("div", {
        className: "f-wait",
        role: "status",
        children: "DII SABAI …",
      }),
      children: u.jsxs(cy, {
        children: [
          u.jsx(rn, { path: "/", element: u.jsx(P0, {}) }),
          u.jsx(rn, { path: "/events/:id", element: u.jsx(C0, {}) }),
          u.jsx(rn, { path: "/ticket", element: u.jsx(j0, {}) }),
          u.jsx(rn, { path: "/transaction", element: u.jsx(E0, {}) }),
          !1,
          u.jsx(rn, {
            path: "*",
            element: u.jsx(sy, { to: "/", replace: !0 }),
          }),
        ],
      }),
    }),
  });
}
const T0 = { current: null, loading: !1, error: "" },
  hl = Te(
    "orders/createOrder",
    async (e) => (await Ne("/api/v1/orders", { method: "POST", body: e })).data,
  ),
  mp = Ts({
    name: "orders",
    initialState: T0,
    reducers: {
      clearOrder(e) {
        ((e.current = null), (e.error = ""), (e.loading = !1));
      },
    },
    extraReducers: (e) => {
      e.addCase(hl.pending, (t) => {
        ((t.loading = !0), (t.error = ""));
      })
        .addCase(hl.fulfilled, (t, n) => {
          ((t.loading = !1), (t.current = n.payload));
        })
        .addCase(hl.rejected, (t, n) => {
          ((t.loading = !1),
            (t.error = n.error.message || "Gagal membuat order"));
        });
    },
  }),
  { clearOrder: Q0 } = mp.actions,
  N0 = mp.reducer,
  R0 = vg({ reducer: { admin: Gg, orders: N0, public: v0 } }),
  I0 = vy;
ml.createRoot(document.getElementById("root")).render(
  u.jsx(Ln.StrictMode, {
    children: u.jsx(p1, {
      store: R0,
      children: u.jsx(I0, { children: u.jsx(_0, {}) }),
    }),
  }),
);
export {
  Ty as C,
  f0 as F,
  me as L,
  Cn as M,
  sy as N,
  Ln as R,
  Kf as T,
  h0 as U,
  k1 as a,
  z0 as b,
  H as c,
  $e as d,
  m0 as e,
  cr as f,
  L0 as g,
  Q0 as h,
  Jg as i,
  u as j,
  O0 as k,
  Ca as l,
  b0 as m,
  hl as n,
  Ne as o,
  x as r,
  y1 as u,
};
