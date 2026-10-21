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
      phone: "+923115655242", // TODO
      whatsapp: "+923115655242", // e.g. "92300XXXXXXX" (bina + ke)
      map: "https://www.google.com/maps/search/?api=1&query=Satellite+Town+Rawalpindi",
      flag: "PK",
    },
    {
      city: "Birmingham",
      country: "United Kingdom",
      address: "Birmingham, United Kingdom",
      phone: "+447931022658", // TODO
      whatsapp: "+923115655242", // e.g. "44XXXXXXXXXX"
      map: "https://www.google.com/maps/search/?api=1&query=Birmingham+UK",
      flag: "UK",
    },
  ],

  // TODO: apne social page links
  social: {
    instagram: "https://www.instagram.com/renotech63?exln=eXAwNmg3MTl6MGtw",
    whatsapp: "https://wa.me/+923115655242", 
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
    hint: "",
  },
  {
    id: "mobile",
    badge: "Mobile App",
    title: "Reno Mobile",
    text: "Your business in your pocket: sales, stock alerts and reports anywhere, on Android and iOS.",
    features: ["Live sales view", "Stock alerts", "Quick invoicing", "Reports on the go"],
    image: "",
    link: "/app-demo", // interactive prototype (app/app-demo)
    linkLabel: "Try interactive demo",
    hint: "",
  },
];
