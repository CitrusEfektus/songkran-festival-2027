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
    banners: [],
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
let i;
function u(a, n) {
  var s;
  if (a === "/api/v1/public") return { data: d };
  if (a === "/api/v1/orders" && n.method === "POST") {
    const e = n.body,
      r = d.tickets.find((c) => c.id === e.ticketId);
    return (
      (i = {
        invoice: "DEMO-" + Date.now(),
        ticketName: r.name,
        eventDate:
          t[Number(((s = e.day) == null ? void 0 : s.split("-")[1]) || 1) - 1],
        session: e.session,
        qty: e.qty,
        total: e.qty * r.price,
        status: "PENDING",
        customer: { fullName: e.customer.fullName },
      }),
      { data: i }
    );
  }
  if (i && a === "/api/v1/orders/" + i.invoice) return { data: i };
  throw Error(
    "Preview offline · Gunakan API uji untuk akses admin dan transaksi lainnya.",
  );
}
export { u as demoRequest };
