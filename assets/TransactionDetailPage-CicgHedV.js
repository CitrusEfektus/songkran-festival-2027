import {
  c as m,
  d as x,
  g as v,
  r as l,
  o as j,
  j as e,
  U as k,
  L as g,
  F as p,
} from "./index-D4nESafG.js";
import { C as y, Q as N } from "./index-m5elTUI-.js";
import { C as b } from "./clock-3-fUmhoc9-.js";
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const f = m("ReceiptText", [
    [
      "path",
      {
        d: "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
        key: "q3az6g",
      },
    ],
    ["path", { d: "M14 8H8", key: "1l3xfs" }],
    ["path", { d: "M16 12H8", key: "1fr5h0" }],
    ["path", { d: "M13 16H8", key: "wsln4y" }],
  ]),
  D = (i) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(Number(i || 0)),
  S = (i, a) => {
    if (!i) return "-";
    const t = new Date(`${i}T00:00:00`);
    return Number.isNaN(t.getTime())
      ? "-"
      : new Intl.DateTimeFormat(
          a === "zh" ? "zh-CN" : a === "en" ? "en-US" : "id-ID",
          { weekday: "long", day: "numeric", month: "long", year: "numeric" },
        ).format(t);
  },
  I = (i, a) => {
    var n;
    const t = {
      id: {
        day: "Sesi Siang (15.00 - 18.00 WIB)",
        night: "Sesi Malam (18.00 - 22.00 WIB)",
      },
      en: {
        day: "Day Session (3:00 PM - 6:00 PM WIB)",
        night: "Night Session (6:00 PM - 10:00 PM WIB)",
      },
      zh: {
        day: "日间场（15:00–18:00 WIB）",
        night: "夜间场（18:00–22:00 WIB）",
      },
    };
    return ((n = t[a]) == null ? void 0 : n[i]) || t.id[i] || i || "-";
  };
function R() {
  var h;
  const { language: i } = x(),
    a =
      i === "zh"
        ? {
            back: "返回首页",
            kicker: "交易",
            title: "订单详情",
            subtitle: "您的门票状态和信息。",
            unavailable: "订单详情暂不可用",
            loading: "正在加载订单详情...",
            paid: "付款已确认",
            pending: "等待付款验证",
            invoice: "订单号",
            name: "姓名",
            ticket: "门票",
            eventDay: "活动日期",
            session: "场次",
            qty: "数量",
            total: "总计",
            status: "状态",
            qr: "入场时请出示此二维码。",
          }
        : i === "en"
          ? {
              back: "Back to homepage",
              kicker: "TRANSACTION",
              title: "Transaction Details",
              subtitle: "Your ticket status and information.",
              unavailable: "Transaction details are unavailable",
              loading: "Loading transaction details...",
              paid: "Payment has been confirmed",
              pending: "Waiting for payment verification",
              invoice: "Invoice",
              name: "Name",
              ticket: "Ticket",
              eventDay: "Event Day",
              session: "Session",
              qty: "Quantity",
              total: "Total",
              status: "Status",
              qr: "Show this QR when entering the venue.",
            }
          : {
              back: "Kembali ke halaman utama",
              kicker: "TRANSAKSI",
              title: "Detail Transaksi",
              subtitle: "Status dan informasi tiket kamu.",
              unavailable: "Detail transaksi tidak tersedia",
              loading: "Memuat detail transaksi...",
              paid: "Pembayaran sudah dikonfirmasi",
              pending: "Menunggu verifikasi pembayaran",
              invoice: "Invoice",
              name: "Nama",
              ticket: "Tiket",
              eventDay: "Hari Event",
              session: "Sesi",
              qty: "Jumlah",
              total: "Total",
              status: "Status",
              qr: "Tunjukkan QR ini saat masuk venue.",
            },
    [t] = v(),
    n = t.get("invoice") || "",
    [s, u] = l.useState(null),
    [o, d] = l.useState("");
  return (
    l.useEffect(() => {
      if (!n) {
        d(a.unavailable);
        return;
      }
      let r = !0;
      return (
        j(`/api/v1/orders/${encodeURIComponent(n)}`)
          .then((c) => r && u(c.data))
          .catch((c) => r && d(c.message || a.unavailable)),
        () => {
          r = !1;
        }
      );
    }, [a.unavailable, n]),
    e.jsxs("div", {
      className: "site-shell ticket-page-bg",
      children: [
        e.jsx(k, {}),
        e.jsxs("main", {
          className: "container checkout-wrap",
          children: [
            e.jsx(g, { to: "/", className: "back-link", children: a.back }),
            e.jsxs("div", {
              className: "checkout-title",
              children: [
                e.jsx("span", {
                  className: "section-kicker",
                  children: a.kicker,
                }),
                e.jsx("h1", { children: a.title }),
                e.jsx("p", { children: a.subtitle }),
              ],
            }),
            o
              ? e.jsxs("div", {
                  className: "success-card",
                  children: [
                    e.jsx("h2", { children: a.unavailable }),
                    e.jsx("p", { children: o }),
                  ],
                })
              : s
                ? e.jsxs("section", {
                    className: "success-card",
                    children: [
                      s.status === "PAID"
                        ? e.jsx(y, { size: 52 })
                        : e.jsx(f, { size: 52 }),
                      e.jsx("h2", {
                        children: s.status === "PAID" ? a.paid : a.pending,
                      }),
                      e.jsxs("p", {
                        children: [
                          a.invoice,
                          ": ",
                          e.jsx("strong", { children: s.invoice }),
                        ],
                      }),
                      e.jsxs("div", {
                        className: "detail-grid",
                        style: { textAlign: "left", width: "100%" },
                        children: [
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.name }),
                              e.jsx("strong", {
                                children:
                                  ((h = s.customer) == null
                                    ? void 0
                                    : h.fullName) || "-",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.ticket }),
                              e.jsx("strong", {
                                children:
                                  i === "zh"
                                    ? {
                                        "1 Day Pass": "1 日通行证",
                                        "3 Day Pass": "3 日通行证",
                                      }[s.ticketName] ||
                                      s.ticketName ||
                                      "-"
                                    : s.ticketName || "-",
                              }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.eventDay }),
                              e.jsx("strong", { children: S(s.eventDate, i) }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.session }),
                              e.jsx("strong", { children: I(s.session, i) }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.qty }),
                              e.jsx("strong", { children: s.qty || "-" }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.total }),
                              e.jsx("strong", { children: D(s.total) }),
                            ],
                          }),
                          e.jsxs("div", {
                            children: [
                              e.jsx("span", { children: a.status }),
                              e.jsx("strong", { children: s.status }),
                            ],
                          }),
                        ],
                      }),
                      s.status === "PAID" &&
                        e.jsxs("div", {
                          className: "invoice-qr",
                          children: [
                            e.jsx(N, {
                              value: `SONKRAN:${s.invoice}`,
                              size: 176,
                              level: "M",
                              includeMargin: !0,
                            }),
                            e.jsx("strong", { children: s.invoice }),
                            e.jsx("small", { children: a.qr }),
                          ],
                        }),
                    ],
                  })
                : e.jsxs("div", {
                    className: "success-card",
                    children: [
                      e.jsx(b, { size: 44 }),
                      e.jsx("h2", { children: a.loading }),
                    ],
                  }),
          ],
        }),
        e.jsx(p, {}),
      ],
    })
  );
}
export { R as default };
