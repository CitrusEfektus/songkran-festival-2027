const t = ["2027-01-13", "2027-01-14", "2027-01-15"],
  o = {
    id: "songkran-2026",
    title: "Songkran 2027 by DII SABAI",
    date: "13 – 15 Januari 2027",
    time: "15.00 – 22.00 WIB",
    image: "./fest/led.png",
    location: "Aloha PIK 2",
    organizer: "DII SABAI",
    price: "Rp350.000",
    venue: "Aloha Pasir Putih PIK 2",
    description:
      "Perang air di tepi pantai, sajian khas Thailand dan musik hingga malam di Aloha PIK 2.",
    highlights: ["Water battle", "Thai food corner", "DJ & music"],
  },
  d = {
    events: [o],
    banners: [
      { id: 1, title: "Aloha Pasir Putih", image: "./fest/aloha.webp" },
      { id: 2, title: "Songkran Festival", image: "./fest/led.png" },
      { id: 3, title: "Dii Sabai", image: "./fest/dii-sabai.webp" },
    ],
    tickets: [
      {
        id: "one-day",
        durationDays: 1,
        name: "1 Day Pass",
        price: 35e4,
        shortPrice: "Rp350.000",
        description: "Pilih satu hari untuk menikmati festival di Aloha PIK 2.",
      },
      {
        id: "three-day",
        durationDays: 3,
        name: "3 Day Pass",
        price: 5e5,
        shortPrice: "Rp500.000",
        description: "Datang selama tiga hari dengan satu pilihan sesi.",
      },
    ].map((a) => ({ ...a, eventId: o.id })),
    stock: {
      eventDates: t,
      dailyStock: 100,
      dates: t.map((a) => ({ date: a, sold: 0, available: 100 })),
    },
    paymentAccount: {
      accountName: "DEMO",
      bankName: "Simulasi",
      accountNumber: "—",
    },
  };
let e;
function c(a, n) {
  var s;
  if (a === "/api/v1/public") return { data: d };
  if (a === "/api/v1/orders" && n.method === "POST") {
    const i = n.body,
      r = d.tickets.find((l) => l.id === i.ticketId);
    return (
      (e = {
        invoice: "DEMO-" + Date.now(),
        ticketName: r.name,
        eventDate:
          t[Number(((s = i.day) == null ? void 0 : s.split("-")[1]) || 1) - 1],
        session: i.session,
        qty: i.qty,
        total: i.qty * r.price,
        status: "PENDING",
        customer: { fullName: i.customer.fullName },
      }),
      { data: e }
    );
  }
  if (e && a === "/api/v1/orders/" + e.invoice) return { data: e };
  throw Error(
    "Preview offline · Gunakan API uji untuk akses admin dan transaksi lainnya.",
  );
}
export { c as demoRequest };
