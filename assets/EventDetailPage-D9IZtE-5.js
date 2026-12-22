import {
  c as p,
  u as k,
  a as g,
  b as u,
  d as N,
  r as f,
  f as y,
  j as e,
  U as r,
  F as d,
  N as b,
  L as o,
  l as h,
  C as z,
  M as T,
  T as D,
  e as E,
} from "./index-D4nESafG.js";
import { A as L } from "./arrow-left-nfOdu2gQ.js";
import { C as I } from "./clock-3-fUmhoc9-.js";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const M = p("Sparkles", [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx",
    },
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }],
]);
function P() {
  const n = k(),
    { data: a, error: v } = g((t) => t.public),
    { id: c } = u(),
    { language: l, t: i } = N(),
    x = (a == null ? void 0 : a.events) || [],
    j = (a == null ? void 0 : a.tickets) || [],
    s = x.find((t) => t.id === c),
    m = j.filter((t) => !t.eventId || t.eventId === c);
  return (
    f.useEffect(() => {
      n(y());
    }, [n]),
    !a && !v
      ? e.jsxs("div", {
          className: "site-shell event-detail-page",
          children: [
            e.jsx(r, {}),
            e.jsx("main", {
              children: e.jsx("section", {
                className: "section",
                children: e.jsx("div", {
                  className: "container empty-state",
                  children: i.eventDetail.loading,
                }),
              }),
            }),
            e.jsx(d, {}),
          ],
        })
      : s
        ? e.jsxs("div", {
            className: "site-shell event-detail-page",
            children: [
              e.jsx(r, {}),
              e.jsxs("main", {
                children: [
                  e.jsx("section", {
                    className: "event-detail-hero",
                    children: e.jsxs("div", {
                      className: "container event-detail-grid",
                      children: [
                        e.jsxs("div", {
                          className: "event-detail-copy",
                          children: [
                            e.jsxs(o, {
                              to: "/#event-seru",
                              className: "back-link event-back-link",
                              children: [
                                e.jsx(L, { size: 16 }),
                                " ",
                                i.eventDetail.back,
                              ],
                            }),
                            e.jsx("span", {
                              className: "section-kicker",
                              children: i.eventDetail.kicker,
                            }),
                            e.jsx("h1", { children: h(s.title, l) }),
                            e.jsx("p", { children: s.description }),
                            e.jsxs("div", {
                              className: "event-detail-meta",
                              children: [
                                e.jsxs("span", {
                                  children: [
                                    e.jsx(z, { size: 17 }),
                                    " ",
                                    s.date,
                                  ],
                                }),
                                e.jsxs("span", {
                                  children: [
                                    e.jsx(I, { size: 17 }),
                                    " ",
                                    s.time,
                                  ],
                                }),
                                e.jsxs("span", {
                                  children: [
                                    e.jsx(T, { size: 17 }),
                                    " ",
                                    s.venue,
                                  ],
                                }),
                              ],
                            }),
                            e.jsxs("div", {
                              className: "event-detail-actions",
                              children: [
                                e.jsxs(o, {
                                  to: `/ticket?event=${encodeURIComponent(s.id)}`,
                                  className: "btn btn-primary",
                                  children: [
                                    e.jsx(D, { size: 18 }),
                                    " ",
                                    i.eventDetail.buyTicket,
                                  ],
                                }),
                                e.jsx("button", {
                                  onClick: () => {
                                    var t;
                                    return (t =
                                      document.getElementById(
                                        "ticket-options",
                                      )) == null
                                      ? void 0
                                      : t.scrollIntoView();
                                  },
                                  className: "btn btn-soft",
                                  children: i.eventDetail.viewTickets,
                                }),
                              ],
                            }),
                          ],
                        }),
                        e.jsxs("div", {
                          className: "event-detail-media",
                          children: [
                            e.jsx("img", {
                              src: s.image || "./fest/led.png",
                              alt: h(s.title, l),
                            }),
                            e.jsxs("div", {
                              className: "event-detail-price",
                              children: [
                                e.jsx("small", { children: i.home.startsFrom }),
                                e.jsx("strong", { children: s.price }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  }),
                  e.jsx("section", {
                    className: "section event-detail-info",
                    children: e.jsxs("div", {
                      className: "container event-detail-info-grid",
                      children: [
                        e.jsxs("div", {
                          children: [
                            e.jsx("span", {
                              className: "section-kicker",
                              children: i.eventDetail.highlights,
                            }),
                            e.jsx("h2", {
                              children: i.eventDetail.highlightTitle,
                            }),
                          ],
                        }),
                        e.jsx("div", {
                          className: "highlight-list",
                          children: (s.highlights || []).map((t) =>
                            e.jsxs(
                              "div",
                              {
                                className: "highlight-item",
                                children: [
                                  e.jsx("span", {
                                    children: e.jsx(M, { size: 18 }),
                                  }),
                                  e.jsx("strong", { children: t }),
                                ],
                              },
                              t,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                  e.jsx("div", {
                    id: "ticket-options",
                    children: e.jsx(E, {
                      compact: !0,
                      tickets: m,
                      eventId: s.id,
                      title: i.home.ticketTitle,
                    }),
                  }),
                ],
              }),
              e.jsx(d, {}),
            ],
          })
        : e.jsx(b, { to: "/", replace: !0 })
  );
}
export { P as default };
