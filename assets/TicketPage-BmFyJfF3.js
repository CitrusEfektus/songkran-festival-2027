import {
  c as S,
  u as pe,
  d as je,
  a as J,
  g as xe,
  r,
  f as ve,
  j as e,
  U as ke,
  L as _,
  h as be,
  T as ye,
  i as Y,
  k as ge,
  m as fe,
  F as Ne,
  n as ee,
} from "./index-4SNB2QcN.js";
import { C as se, Q as Ce } from "./index-D834uxWO.js";
import { A as Se } from "./arrow-left-CXUNlvt-.js";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const we = S("CircleX", [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Te = S("CloudUpload", [
  ["path", { d: "M12 13v8", key: "1l5pq0" }],
  [
    "path",
    {
      d: "M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242",
      key: "1pljnt",
    },
  ],
  ["path", { d: "m8 17 4-4 4 4", key: "1quai1" }],
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qe = S("Minus", [["path", { d: "M5 12h14", key: "1ays0h" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Pe = S("Plus", [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "M12 5v14", key: "s699le" }],
  ]),
  ae = (m) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(m),
  Ue = (m) =>
    new Promise((t, a) => {
      const n = new FileReader();
      ((n.onload = () => t(n.result)),
        (n.onerror = () => a(n.error || new Error("Gagal membaca file"))),
        n.readAsDataURL(m));
    }),
  A = !1,
  ze = [
    { value: "+62", label: "🇮🇩 Indonesia (+62)" },
    { value: "+66", label: "🇹🇭 Thailand (+66)" },
    { value: "+60", label: "🇲🇾 Malaysia (+60)" },
    { value: "+65", label: "🇸🇬 Singapore (+65)" },
    { value: "+673", label: "🇧🇳 Brunei (+673)" },
    { value: "+855", label: "🇰🇭 Cambodia (+855)" },
    { value: "+856", label: "🇱🇦 Laos (+856)" },
    { value: "+95", label: "🇲🇲 Myanmar (+95)" },
    { value: "+63", label: "🇵🇭 Philippines (+63)" },
    { value: "+84", label: "🇻🇳 Vietnam (+84)" },
    { value: "+670", label: "🇹🇱 Timor-Leste (+670)" },
    { value: "+86", label: "🇨🇳 China (+86)" },
    { value: "+852", label: "🇭🇰 Hong Kong (+852)" },
    { value: "+853", label: "🇲🇴 Macau (+853)" },
    { value: "+886", label: "🇹🇼 Taiwan (+886)" },
    { value: "+81", label: "🇯🇵 Japan (+81)" },
    { value: "+82", label: "🇰🇷 South Korea (+82)" },
    { value: "+91", label: "🇮🇳 India (+91)" },
    { value: "+61", label: "🇦🇺 Australia (+61)" },
    { value: "+64", label: "🇳🇿 New Zealand (+64)" },
    { value: "+44", label: "🇬🇧 United Kingdom (+44)" },
    { value: "+1", label: "🇺🇸 United States / Canada (+1)" },
    { value: "+971", label: "🇦🇪 United Arab Emirates (+971)" },
    { value: "+966", label: "🇸🇦 Saudi Arabia (+966)" },
  ];
function Fe() {
  var V, W, B, X, Z;
  const m = pe(),
    { language: t, t: a } = je(),
    { data: n, loading: le, error: M } = J((s) => s.public),
    { current: i, loading: R, error: D } = J((s) => s.orders),
    [g] = xe(),
    f = g.get("event") || "songkran-2026",
    $ = (n == null ? void 0 : n.events) || [],
    ce = (n == null ? void 0 : n.tickets) || [];
  (
    (n == null ? void 0 : n.paymentAccount) ||
    ((V = n == null ? void 0 : n.settings) == null
      ? void 0
      : V.paymentAccount) ||
    {}
  ).bankName;
  const y = (
      ((W = n == null ? void 0 : n.stock) == null ? void 0 : W.dates) || []
    ).map((s, c) => {
      const h = new Date(`${s.date}T00:00:00`),
        j = new Intl.DateTimeFormat(
          t === "zh" ? "zh-CN" : t === "en" ? "en-US" : "id-ID",
          { day: "numeric", month: "long" },
        ).format(h);
      return {
        id: `day-${c + 1}`,
        label:
          t === "zh"
            ? `第 ${c + 1} 天（${j}）`
            : t === "en"
              ? `Day ${c + 1} (${j})`
              : `Hari ${c + 1} (${j})`,
        date: s.date,
        stock: s.available,
      };
    }),
    x = $.find((s) => s.id === f) || $[0],
    v = ce.filter((s) => !s.eventId || s.eventId === f),
    ne = g.get("type"),
    [k, E] = r.useState(ne || ""),
    [N, re] = r.useState(
      "day-" + (["1", "2", "3"].includes(g.get("day")) ? g.get("day") : "1"),
    ),
    [w, F] = r.useState("day"),
    [C, te] = r.useState(""),
    [b, K] = r.useState(1),
    [ie, O] = r.useState(!1),
    [l, p] = r.useState({
      fullName: "",
      phone: "",
      countryCode: "+62",
      email: "",
      ktp: "",
      age: "",
      gender: "",
      bracelet: "red",
      referralCode: "",
    }),
    [d, oe] = r.useState(null),
    [Me, T] = r.useState(""),
    [o, de] = r.useState(null),
    [q, P] = r.useState(""),
    [H, Re] = r.useState(""),
    u = v.find((s) => s.id === k) || v[0],
    G =
      t === "zh" && x != null && x.title
        ? a.checkout.eventName
        : (x == null ? void 0 : x.title) || "",
    U = f === "songkran-2026" && k === "one-day",
    z = l.age !== "" && Number(l.age) < 18,
    Q = U
      ? (B = y.find((s) => s.id === N)) == null
        ? void 0
        : B.stock
      : (u == null ? void 0 : u.durationDays) === 3 && y.length
        ? Math.min(...y.map((s) => s.stock))
        : void 0,
    L = Q != null && b > Q,
    ue = r.useMemo(
      () => Number((u == null ? void 0 : u.price) || 0) * b,
      [u, b],
    );
  (r.useEffect(() => {
    m(ve());
  }, [m]),
    r.useEffect(() => {
      var s;
      v.length &&
        !v.some((c) => c.id === k) &&
        E((s = v[0]) == null ? void 0 : s.id);
    }, [v, k]),
    r.useEffect(() => {
      var c;
      if (!o || !((c = o.type) != null && c.startsWith("image/"))) {
        P("");
        return;
      }
      const s = URL.createObjectURL(o);
      return (P(s), () => URL.revokeObjectURL(s));
    }, [o]),
    r.useEffect(() => {
      var c;
      if (!d || !((c = d.type) != null && c.startsWith("image/"))) {
        T("");
        return;
      }
      const s = URL.createObjectURL(d);
      return (T(s), () => URL.revokeObjectURL(s));
    }, [d]));
  const I =
      t === "zh"
        ? "演示模式，请勿转账或使用真实数据。"
        : t === "en"
          ? "Preview only. This is a simulation and then Not Payment Gateway because Agam, maybe manual again."
          : "Simulasi saja. Ini harusnya Payment Gateway cuman nanti terserah agam karena dia bagian Backend",
    he = async (s) => {
      if ((s.preventDefault(), L || (!o && !1) || A)) return;
      const c = "",
        h = d ? await Ue(d) : "",
        j = l.phone.replace(/\D/g, "").replace(/^0+/, ""),
        me = await m(
          ee({
            eventId: f,
            ticketId: k,
            day: N,
            session: w,
            rulesAccepted: C === "agree",
            rulesVersion: "2027-02",
            qty: b,
            customer: {
              ...l,
              phone: `${l.countryCode}${j}`,
              whatsapp: `${l.countryCode}${j}`,
              age: l.age === "" ? null : Number(l.age),
              ktpFile: d
                ? { fileName: d.name, mimeType: d.type, url: h, size: d.size }
                : null,
            },
            proofPayment: o
              ? { fileName: o.name, mimeType: o.type, url: c, size: o.size }
              : null,
          }),
        );
      ee.fulfilled.match(me) &&
        (O(!0), window.scrollTo({ top: 0, behavior: "smooth" }));
    };
  return e.jsxs("div", {
    className: "site-shell ticket-page-bg",
    children: [
      e.jsx(ke, {}),
      e.jsxs("main", {
        className: "container checkout-wrap",
        children: [
          e.jsxs(_, {
            to: "/",
            className: "back-link",
            children: [e.jsx(Se, { size: 16 }), " ", a.checkout.back],
          }),
          e.jsxs("div", {
            className: "checkout-title",
            children: [
              e.jsx("span", {
                className: "section-kicker",
                children: a.checkout.kicker,
              }),
              e.jsxs("h1", { children: [a.checkout.title, " ", G] }),
              e.jsx("p", { children: a.checkout.subtitle }),
              e.jsx("div", { className: "f-preview", children: I }),
            ],
          }),
          le && !n
            ? e.jsx("div", {
                className: "success-card",
                children: e.jsx("h2", { children: a.checkout.loading }),
              })
            : M
              ? e.jsxs("div", {
                  className: "success-card",
                  children: [
                    e.jsx("h2", { children: a.checkout.loadError }),
                    e.jsx("p", { children: M }),
                  ],
                })
              : !x || !u
                ? e.jsxs("div", {
                    className: "success-card",
                    children: [
                      e.jsx("h2", { children: a.checkout.unavailableTitle }),
                      e.jsx("p", { children: a.checkout.unavailableCopy }),
                    ],
                  })
                : ie
                  ? e.jsxs("div", {
                      className: "success-card",
                      children: [
                        e.jsx(se, { size: 52 }),
                        e.jsxs("h2", {
                          children: ["Demo · ", a.checkout.successTitle],
                        }),
                        e.jsxs("p", {
                          children: [
                            "Invoice ",
                            (i == null ? void 0 : i.invoice) || "-",
                            " ",
                            I,
                          ],
                        }),
                        (i == null ? void 0 : i.status) === "PAID" &&
                        i != null &&
                        i.invoice
                          ? e.jsxs("div", {
                              className: "invoice-qr",
                              children: [
                                e.jsx(Ce, {
                                  value: `SONKRAN:${i.invoice}`,
                                  size: 176,
                                  level: "M",
                                  includeMargin: !0,
                                }),
                                e.jsx("strong", { children: i.invoice }),
                                e.jsx("small", {
                                  children: a.checkout.qrSaved,
                                }),
                              ],
                            })
                          : e.jsxs(_, {
                              className: "f-more",
                              to:
                                "/transaction?invoice=" +
                                (i == null ? void 0 : i.invoice),
                              children: ["Demo · ", a.checkout.summary],
                            }),
                        o &&
                          e.jsxs("div", {
                            className: q
                              ? "proof-summary has-preview"
                              : "proof-summary",
                            children: [
                              q
                                ? e.jsx("img", {
                                    className: "proof-summary-preview",
                                    src: q,
                                    alt: "Proof payment preview",
                                  })
                                : e.jsx(Te, { size: 18 }),
                              e.jsx("span", { children: o.name }),
                            ],
                          }),
                        e.jsx("button", {
                          className: "btn btn-primary",
                          onClick: () => {
                            (O(!1), de(null), P(""), oe(null), T(""), m(be()));
                          },
                          children: a.checkout.anotherOrder,
                        }),
                      ],
                    })
                  : e.jsxs("form", {
                      className: "checkout-grid",
                      onSubmit: he,
                      children: [
                        e.jsxs("div", {
                          className: "checkout-main",
                          children: [
                            e.jsxs("section", {
                              className: "form-card",
                              children: [
                                e.jsxs("div", {
                                  className: "form-card-title",
                                  children: [
                                    e.jsx("span", { children: "1" }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("h2", {
                                          children: a.checkout.pickTicket,
                                        }),
                                        e.jsx("p", {
                                          children: a.checkout.pickTicketCopy,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsx("div", {
                                  className: "option-grid",
                                  children: v.map((s) =>
                                    e.jsxs(
                                      "button",
                                      {
                                        type: "button",
                                        onClick: () => E(s.id),
                                        className:
                                          k === s.id
                                            ? "ticket-option active"
                                            : "ticket-option",
                                        children: [
                                          e.jsx("span", {
                                            children: e.jsx(ye, { size: 20 }),
                                          }),
                                          e.jsxs("div", {
                                            children: [
                                              e.jsx("strong", {
                                                children: Y(s, t).name,
                                              }),
                                              e.jsx("small", {
                                                children: s.shortPrice,
                                              }),
                                            ],
                                          }),
                                        ],
                                      },
                                      s.id,
                                    ),
                                  ),
                                }),
                                U &&
                                  e.jsxs("div", {
                                    className: "field-block",
                                    children: [
                                      e.jsx("label", {
                                        children: a.checkout.pickDay,
                                      }),
                                      e.jsx("div", {
                                        className: "day-selects",
                                        children: y.map((s) =>
                                          e.jsxs(
                                            "button",
                                            {
                                              type: "button",
                                              className:
                                                N === s.id
                                                  ? "day-choice active"
                                                  : "day-choice",
                                              disabled: s.stock === 0,
                                              onClick: () => re(s.id),
                                              children: [
                                                e.jsx("strong", {
                                                  children: s.label.replace(
                                                    " (",
                                                    `
(`,
                                                  ),
                                                }),
                                                e.jsxs("small", {
                                                  children: [
                                                    s.stock,
                                                    " ",
                                                    a.checkout.remaining,
                                                  ],
                                                }),
                                              ],
                                            },
                                            s.id,
                                          ),
                                        ),
                                      }),
                                    ],
                                  }),
                                e.jsxs("div", {
                                  className: "field-block",
                                  children: [
                                    e.jsx("label", {
                                      children: a.checkout.pickSession,
                                    }),
                                    e.jsx("div", {
                                      className: "day-selects session-selects",
                                      children: [
                                        {
                                          value: "day",
                                          label: a.checkout.daySession,
                                        },
                                        {
                                          value: "night",
                                          label: a.checkout.nightSession,
                                        },
                                      ].map((s) =>
                                        e.jsx(
                                          "button",
                                          {
                                            type: "button",
                                            className:
                                              w === s.value
                                                ? "day-choice active"
                                                : "day-choice",
                                            disabled: z && s.value === "night",
                                            onClick: () => F(s.value),
                                            children: e.jsx("strong", {
                                              children: s.label,
                                            }),
                                          },
                                          s.value,
                                        ),
                                      ),
                                    }),
                                    z &&
                                      e.jsx("small", {
                                        className: "field-notice",
                                        children: a.checkout.childSessionNotice,
                                      }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  className: "qty-row",
                                  children: [
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("strong", {
                                          children: a.checkout.qtyTitle,
                                        }),
                                        e.jsx("small", {
                                          children: a.checkout.qtyCopy,
                                        }),
                                      ],
                                    }),
                                    e.jsxs("div", {
                                      className: "qty-control",
                                      children: [
                                        e.jsx("button", {
                                          "aria-label": "−",
                                          type: "button",
                                          onClick: () =>
                                            K((s) => Math.max(1, s - 1)),
                                          children: e.jsx(qe, { size: 16 }),
                                        }),
                                        e.jsx("b", { children: b }),
                                        e.jsx("button", {
                                          "aria-label": "+",
                                          type: "button",
                                          onClick: () =>
                                            K((s) => Math.min(4, s + 1)),
                                          children: e.jsx(Pe, { size: 16 }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("section", {
                              className: "form-card",
                              children: [
                                e.jsxs("div", {
                                  className: "form-card-title",
                                  children: [
                                    e.jsx("span", { children: "2" }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("h2", {
                                          children: a.checkout.buyerTitle,
                                        }),
                                        e.jsx("p", {
                                          children: a.checkout.buyerCopy,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsxs("div", {
                                  className: "input-grid",
                                  children: [
                                    e.jsxs("label", {
                                      children: [
                                        e.jsxs("span", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.fullName,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsx("input", {
                                          required: !0,
                                          value: l.fullName,
                                          onChange: (s) =>
                                            p({
                                              ...l,
                                              fullName: s.target.value,
                                            }),
                                          placeholder:
                                            a.checkout.fullNamePlaceholder,
                                        }),
                                      ],
                                    }),
                                    e.jsxs("label", {
                                      children: [
                                        e.jsxs("span", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.phone,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsxs("div", {
                                          className: "phone-input-group",
                                          children: [
                                            e.jsx("select", {
                                              "aria-label":
                                                a.checkout.countryCode,
                                              value: l.countryCode,
                                              onChange: (s) =>
                                                p({
                                                  ...l,
                                                  countryCode: s.target.value,
                                                }),
                                              children: ze.map((s) =>
                                                e.jsx(
                                                  "option",
                                                  {
                                                    value: s.value,
                                                    children: s.label,
                                                  },
                                                  s.value,
                                                ),
                                              ),
                                            }),
                                            e.jsx("input", {
                                              required: !0,
                                              type: "tel",
                                              inputMode: "numeric",
                                              value: l.phone,
                                              onChange: (s) =>
                                                p({
                                                  ...l,
                                                  phone: s.target.value.replace(
                                                    /[^0-9 -]/g,
                                                    "",
                                                  ),
                                                }),
                                              placeholder:
                                                a.checkout.phonePlaceholder,
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                    e.jsxs("label", {
                                      children: [
                                        e.jsxs("span", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.email,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsx("input", {
                                          required: !0,
                                          type: "email",
                                          value: l.email,
                                          onChange: (s) =>
                                            p({ ...l, email: s.target.value }),
                                          placeholder: "nama@email.com",
                                        }),
                                      ],
                                    }),
                                    A,
                                    e.jsxs("label", {
                                      children: [
                                        e.jsxs("span", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.age,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsx("input", {
                                          required: !0,
                                          type: "number",
                                          min: "0",
                                          max: "120",
                                          value: l.age,
                                          onChange: (s) => {
                                            const c = s.target.value,
                                              h = c !== "" && Number(c) < 18;
                                            (p({
                                              ...l,
                                              age: c,
                                              ...(h
                                                ? { bracelet: "yellow" }
                                                : {}),
                                            }),
                                              h && F("day"));
                                          },
                                          placeholder:
                                            a.checkout.agePlaceholder,
                                        }),
                                      ],
                                    }),
                                    e.jsxs("fieldset", {
                                      className: "gender-field",
                                      children: [
                                        e.jsxs("legend", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.gender,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsx("div", {
                                          className: "gender-options",
                                          children: [
                                            {
                                              value: "male",
                                              label: a.checkout.male,
                                            },
                                            {
                                              value: "female",
                                              label: a.checkout.female,
                                            },
                                          ].map((s) =>
                                            e.jsxs(
                                              "label",
                                              {
                                                className:
                                                  l.gender === s.value
                                                    ? "gender-choice active"
                                                    : "gender-choice",
                                                children: [
                                                  e.jsx("input", {
                                                    required: !0,
                                                    type: "radio",
                                                    name: "gender",
                                                    value: s.value,
                                                    checked:
                                                      l.gender === s.value,
                                                    onChange: (c) =>
                                                      p({
                                                        ...l,
                                                        gender: c.target.value,
                                                      }),
                                                  }),
                                                  s.label,
                                                ],
                                              },
                                              s.value,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                    e.jsxs("label", {
                                      children: [
                                        e.jsxs("span", {
                                          className: "required-label",
                                          children: [
                                            a.checkout.bracelet,
                                            e.jsx("b", {
                                              "aria-hidden": "true",
                                              children: "*",
                                            }),
                                          ],
                                        }),
                                        e.jsx("select", {
                                          required: !0,
                                          disabled: z,
                                          value: l.bracelet,
                                          onChange: (s) =>
                                            p({
                                              ...l,
                                              bracelet: s.target.value,
                                            }),
                                          children: ge.map((s) =>
                                            e.jsx(
                                              "option",
                                              {
                                                value: s.value,
                                                children:
                                                  t === "zh"
                                                    ? s.labelZh
                                                    : t === "en"
                                                      ? s.labelEn
                                                      : s.labelId,
                                              },
                                              s.value,
                                            ),
                                          ),
                                        }),
                                      ],
                                    }),
                                    e.jsxs("label", {
                                      children: [
                                        e.jsx("span", {
                                          children: a.checkout.referralCode,
                                        }),
                                        e.jsxs("select", {
                                          value: l.referralCode,
                                          onChange: (s) =>
                                            p({
                                              ...l,
                                              referralCode: s.target.value,
                                            }),
                                          children: [
                                            e.jsx("option", {
                                              value: "",
                                              children:
                                                a.checkout.referralCodeEmpty,
                                            }),
                                            fe.map((s) =>
                                              e.jsx(
                                                "option",
                                                {
                                                  value: s.value,
                                                  children: s.label,
                                                },
                                                s.value,
                                              ),
                                            ),
                                          ],
                                        }),
                                      ],
                                    }),
                                    A,
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("section", {
                              className: "form-card",
                              children: [
                                e.jsxs("div", {
                                  className: "form-card-title",
                                  children: [
                                    e.jsx("span", { children: "3" }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("h2", {
                                          children: a.checkout.paymentTitle,
                                        }),
                                        e.jsx("p", { children: I }),
                                      ],
                                    }),
                                  ],
                                }),
                                !1,
                                !1,
                                (H || D) &&
                                  e.jsx("div", {
                                    className: "form-error",
                                    children: H || D,
                                  }),
                              ],
                            }),
                            e.jsxs("section", {
                              className: "form-card rules-card",
                              children: [
                                e.jsxs("div", {
                                  className: "form-card-title",
                                  children: [
                                    e.jsx("span", { children: "4" }),
                                    e.jsxs("div", {
                                      children: [
                                        e.jsx("h2", {
                                          children: a.checkout.rulesTitle,
                                        }),
                                        e.jsx("p", {
                                          children: a.checkout.rulesIntro,
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                e.jsx("ul", {
                                  className: "rules-list",
                                  children: a.checkout.rulesItems.map((s, c) =>
                                    e.jsx(
                                      "li",
                                      {
                                        className:
                                          c === 3 ? "rules-highlight" : "",
                                        children: s,
                                      },
                                      s,
                                    ),
                                  ),
                                }),
                                e.jsxs("fieldset", {
                                  className: "rules-consent",
                                  children: [
                                    e.jsxs("legend", {
                                      className: "required-label",
                                      children: [
                                        a.checkout.rulesTitle,
                                        e.jsx("b", {
                                          "aria-hidden": "true",
                                          children: "*",
                                        }),
                                      ],
                                    }),
                                    e.jsx("div", {
                                      className: "consent-options",
                                      children: [
                                        {
                                          value: "agree",
                                          label: a.checkout.agree,
                                          hint: a.checkout.agreeHint,
                                          icon: se,
                                        },
                                        {
                                          value: "disagree",
                                          label: a.checkout.disagree,
                                          hint: a.checkout.disagreeHint,
                                          icon: we,
                                        },
                                      ].map((s) => {
                                        const c = s.icon,
                                          h = C === s.value;
                                        return e.jsxs(
                                          "label",
                                          {
                                            className: `consent-choice ${s.value}${h ? " active" : ""}`,
                                            children: [
                                              e.jsx("input", {
                                                required: !0,
                                                type: "radio",
                                                name: "rulesConsent",
                                                value: s.value,
                                                checked: h,
                                                onChange: (j) =>
                                                  te(j.target.value),
                                              }),
                                              e.jsx("span", {
                                                className:
                                                  "consent-choice-icon",
                                                "aria-hidden": "true",
                                                children: e.jsx(c, {
                                                  size: 22,
                                                  strokeWidth: 2.2,
                                                }),
                                              }),
                                              e.jsxs("span", {
                                                className:
                                                  "consent-choice-copy",
                                                children: [
                                                  e.jsx("strong", {
                                                    children: s.label,
                                                  }),
                                                  e.jsx("small", {
                                                    children: s.hint,
                                                  }),
                                                ],
                                              }),
                                              e.jsx("span", {
                                                className:
                                                  "consent-choice-indicator",
                                                "aria-hidden": "true",
                                              }),
                                            ],
                                          },
                                          s.value,
                                        );
                                      }),
                                    }),
                                    C === "disagree" &&
                                      e.jsx("small", {
                                        className: "rules-warning",
                                        children: a.checkout.rulesRequired,
                                      }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("aside", {
                          className: "order-card",
                          children: [
                            e.jsx("span", {
                              className: "summary-label",
                              children: a.checkout.summary,
                            }),
                            e.jsx("h3", { children: G }),
                            e.jsxs("div", {
                              className: "summary-line",
                              children: [
                                e.jsx("span", {
                                  children:
                                    (X = Y(u, t)) == null ? void 0 : X.name,
                                }),
                                e.jsx("b", { children: ae(u.price) }),
                              ],
                            }),
                            U &&
                              e.jsxs("div", {
                                className: "summary-line muted",
                                children: [
                                  e.jsx("span", { children: a.checkout.day }),
                                  e.jsx("span", {
                                    children:
                                      (Z = y.find((s) => s.id === N)) == null
                                        ? void 0
                                        : Z.label,
                                  }),
                                ],
                              }),
                            e.jsxs("div", {
                              className: "summary-line muted",
                              children: [
                                e.jsx("span", {
                                  children: a.checkout.pickSession,
                                }),
                                e.jsx("span", {
                                  children:
                                    w === "night"
                                      ? a.checkout.nightSession
                                      : a.checkout.daySession,
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "summary-line muted",
                              children: [
                                e.jsx("span", {
                                  children: a.checkout.quantity,
                                }),
                                e.jsxs("span", {
                                  children: [b, " ", a.checkout.ticketUnit],
                                }),
                              ],
                            }),
                            !1,
                            !1,
                            e.jsx("div", { className: "summary-divider" }),
                            L &&
                              e.jsx("p", {
                                className: "form-error",
                                role: "alert",
                                children:
                                  t === "zh"
                                    ? "余票不足，请调整数量或日期。"
                                    : t === "en"
                                      ? "Not enough tickets. Change quantity or day."
                                      : "Stok tidak cukup. Ubah jumlah atau hari.",
                              }),
                            e.jsxs("div", {
                              className: "summary-total",
                              children: [
                                e.jsx("span", { children: a.checkout.total }),
                                e.jsx("strong", { children: ae(ue) }),
                              ],
                            }),
                            e.jsx("button", {
                              className: "btn btn-primary full btn-large",
                              type: "submit",
                              disabled: R || L || C !== "agree",
                              children: R
                                ? a.checkout.processing
                                : "Demo · " + a.checkout.submit,
                            }),
                          ],
                        }),
                      ],
                    }),
        ],
      }),
      e.jsx(Ne, {}),
    ],
  });
}
export { Fe as default };
