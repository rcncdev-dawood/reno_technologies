// Saari editable cheezein yahan hain: numbers, social links, demo/prototype links, screenshots.

export const site = {
  name: "Reno Technologies",
  tagline: "Business software that runs your whole business.",
  email: "info.renotechonologies@gmail.com",

  // TODO: apne numbers yahan daalein
  offices: [
    {
      city: "Rawalpindi",
      country: "Pakistan",
      address: "Satellite Town, Rawalpindi, Pakistan",
      phone: "+92 XXX XXXXXXX", // TODO
      whatsapp: "", // e.g. "92300XXXXXXX" (bina + ke)
      map: "https://www.google.com/maps/search/?api=1&query=Satellite+Town+Rawalpindi",
      flag: "PK",
    },
    {
      city: "Birmingham",
      country: "United Kingdom",
      address: "Birmingham, United Kingdom",
      phone: "+44 XXXX XXXXXX", // TODO
      whatsapp: "", // e.g. "44XXXXXXXXXX"
      map: "https://www.google.com/maps/search/?api=1&query=Birmingham+UK",
      flag: "UK",
    },
  ],

  // TODO: apne social page links
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    whatsapp: "https://wa.me/", // baad mein https://wa.me/92300XXXXXXX
  },
};

// Software cards. `image` mein screenshot ka path daalein (public/screens/ mein file rakh kar,
// e.g. "/screens/renoretail.png"). Khali ho to designed mockup dikhega.
export const products = [
  {
    id: "renoretail",
    badge: "Web Software",
    title: "RenoRetail",
    text: "Complete retail management: POS, inventory, sales, purchases, customers and accounts in one place.",
    features: ["POS billing", "Inventory & stock", "Sales & purchase", "Ledger & accounts"],
    image: "",
    link: "https://reno-retail-management.vercel.app/",
    linkLabel: "Open live demo",
    hint: "Demo mode: koi bhi email, password, 6-digit OTP aur Company ID/PIN chalta hai.",
  },
  {
    id: "mobile",
    badge: "Mobile App",
    title: "Reno Mobile",
    text: "Your business in your pocket: sales, stock alerts and reports anywhere, on Android and iOS.",
    features: ["Live sales view", "Stock alerts", "Quick invoicing", "Reports on the go"],
    image: "",
    link: "", // TODO: Figma prototype ka link yahan paste karein
    linkLabel: "View prototype",
    hint: "",
  },
];
