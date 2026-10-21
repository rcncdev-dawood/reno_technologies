import manifest from "./prototype-manifest.json";

// Har screen ki image `public/prototype/<slug>.webp` hai (aur fixed bottom bar `<slug>-bar.webp`).
// Hotspot = [x, y, w, h, target] — coordinates original image pixels mein (780 px wide design).
// target: screen slug, ya "back".

const rows = (centers, scale, h, targets, x = 40, w = 700) =>
  centers.map((c, i) => [x, Math.round(c * scale - h / 2), w, h, targets[i]]);

const BACK = [24, 108, 130, 100, "back"];

export const NAV_TARGETS = ["dashboard", "sales-hub", "stock-hub", "accounts-hub", "more"];

export const screens = {
  // ---------- Auth ----------
  login: { title: "Login", group: "Auth", spots: [[98, 1192, 584, 96, "otp"], [470, 995, 215, 50, "forgot-password"]] },
  "sign-up": { title: "Sign Up", group: "Auth", spots: [[99, 1380, 582, 96, "otp"]] },
  "forgot-password": { title: "Forgot Password", group: "Auth", spots: [[99, 993, 582, 93, "forgot-sent"], [300, 1128, 180, 48, "login"]] },
  "forgot-sent": { title: "Reset Link Sent", group: "Auth", spots: [[291, 1128, 198, 48, "login"]] },
  otp: { title: "OTP Verification", group: "Auth", spots: [[96, 1149, 585, 93, "otp-verified"]] },
  "otp-verified": { title: "OTP Verified", group: "Auth", spots: [[99, 1167, 582, 93, "dashboard"]] },

  // ---------- Tabs ----------
  dashboard: {
    title: "Dashboard", group: "Main tabs",
    spots: [
      [655, 119, 83, 83, "my-profile"],
      [83, 552, 614, 93, "add-product"],
      [75, 2636, 630, 94, "inventory"],
      ...rows([1588, 1633, 1678, 1723, 1768, 1812, 1857], 2.59, 116, [
        "pos-billing", "purchase-invoice-form", "product-master", "add-customer", "general-ledger", "pos-return", "permissions",
      ], 41, 698),
      [41, 2903, 698, 231, "sales-invoices"],
      [41, 3160, 698, 228, "purchase-invoices"],
      [41, 3416, 698, 228, "sales-invoices"],
      [41, 3670, 698, 228, "purchase-invoices"],
    ],
  },
  "sales-hub": {
    title: "Sales", group: "Main tabs",
    spots: [
      [39, 276, 342, 156, "sales-invoices"], [390, 276, 351, 156, "sales-quotations"],
      [39, 471, 702, 165, "sales-invoices"], [39, 672, 702, 159, "sales-quotations"],
      [39, 867, 702, 165, "pos-billing"], [39, 1065, 702, 150, "sales-returns"], [39, 1245, 702, 171, "customers"],
    ],
  },
  "stock-hub": {
    title: "Stock", group: "Main tabs",
    spots: [
      [39, 465, 702, 150, "product-master"], [39, 648, 702, 147, "inventory"], [39, 825, 702, 174, "purchase-quotations"],
      [39, 1029, 702, 144, "purchase-invoices"], [39, 1203, 702, 150, "purchase-returns"],
    ],
  },
  "accounts-hub": {
    title: "Accounts", group: "Main tabs",
    spots: [
      [39, 450, 702, 162, "account-management"], [39, 630, 702, 162, "general-ledger"], [39, 810, 702, 180, "accounts-payable"],
      [39, 1014, 702, 162, "credit-form"], [39, 1200, 702, 156, "chart-of-accounts"], [39, 1380, 702, 156, "account-types"],
    ],
  },
  more: {
    title: "More", group: "Main tabs",
    spots: rows(
      [165, 219, 313, 367, 421, 475, 569, 623, 677, 771, 865, 919, 973, 1027, 1081, 1135, 1377, 1431, 1485, 1579, 1633, 1727, 1781],
      2.34, 126,
      [
        "product-master", "inventory", "sales-invoices", "sales-quotations", "pos-billing", "sales-returns",
        "purchase-quotations", "purchase-invoices", "purchase-returns", "customers", "account-management", "general-ledger",
        "accounts-payable", "credit-form", "chart-of-accounts", "account-types", "register-business", "apply-license",
        "license-status", "permissions", "audit-log", "my-profile", "login",
      ],
      42, 698,
    ),
  },

  // ---------- Product & Stock ----------
  "product-master": { title: "Product Master", group: "Product & Stock", spots: [BACK, [39, 513, 702, 93, "add-product"]] },
  "add-product": { title: "Add Product", group: "Product & Stock", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "product-master"]] },
  inventory: { title: "Inventory and Stock", group: "Product & Stock", spots: [BACK] },

  // ---------- Sales ----------
  "sales-invoices": { title: "Sales Invoices", group: "Sales", spots: [BACK, [39, 348, 702, 96, "invoice-form"]] },
  "invoice-form": { title: "Invoice Form", group: "Sales", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "sales-invoices"]] },
  "sales-quotations": { title: "Sales Quotations", group: "Sales", spots: [BACK, [39, 348, 702, 96, "quotation-form"]] },
  "quotation-form": { title: "Quotation Form", group: "Sales", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "sales-quotations"]] },
  "pos-billing": {
    title: "POS Billing", group: "Sales",
    spots: [BACK, [240, 279, 270, 69, "pos-return"], [219, 1359, 135, 60, "pos-checkout"], [579, 1359, 135, 60, "pos-checkout"]],
    barSpots: [[0, 0, 780, 160, "pos-checkout"]],
  },
  "pos-checkout": { title: "POS Checkout", group: "Sales", spots: [BACK, [402, 2001, 303, 90, "payment-terminal"]] },
  "payment-terminal": { title: "Payment Terminal", group: "Sales", spots: [BACK, [405, 1281, 336, 126, "pos-billing"]] },
  "pos-return": { title: "POS Return", group: "Sales", spots: [BACK, [45, 279, 165, 69, "pos-billing"]] },
  "sales-returns": { title: "Sales Returns", group: "Sales", spots: [BACK, [39, 390, 702, 96, "sales-return-form"]] },
  "sales-return-form": { title: "Sales Return Form", group: "Sales", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "sales-returns"]] },

  // ---------- Purchase ----------
  "purchase-quotations": { title: "Purchase Quotations", group: "Purchase", spots: [BACK, [39, 390, 702, 96, "purchase-quotation-form"]] },
  "purchase-quotation-form": { title: "Purchase Quotation Form", group: "Purchase", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "purchase-quotations"]] },
  "purchase-invoices": { title: "Purchase Invoices", group: "Purchase", spots: [BACK, [39, 345, 702, 99, "purchase-invoice-form"]] },
  "purchase-invoice-form": { title: "Purchase Invoice Form", group: "Purchase", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "purchase-invoices"]] },
  "purchase-returns": { title: "Purchase Returns", group: "Purchase", spots: [BACK, [39, 345, 702, 99, "purchase-return-form"]] },
  "purchase-return-form": { title: "Purchase Return Form", group: "Purchase", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "purchase-returns"]] },

  // ---------- Customers ----------
  customers: { title: "Customers", group: "Customers", spots: [BACK, [39, 393, 702, 96, "add-customer"]] },
  "add-customer": { title: "Add Customer", group: "Customers", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "customers"]] },
  "customers-list": { title: "Customers (list)", group: "Customers", spots: [BACK, [39, 393, 702, 93, "add-customer-form"]] },
  "add-customer-form": { title: "Add Customer (form)", group: "Customers", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "customers-list"]] },

  // ---------- Accounts ----------
  "account-management": { title: "Account Management", group: "Accounts", spots: [BACK, [39, 393, 702, 93, "create-account"]] },
  "create-account": { title: "Create Account", group: "Accounts", spots: [BACK], barSpots: [[40, 25, 340, 96, "back"], [404, 25, 336, 96, "account-management"]] },
  "account-types": { title: "Account Types", group: "Accounts", spots: [BACK, [39, 858, 702, 99, "add-account-sheet"]] },
  "add-account-sheet": { title: "Add New Account", group: "Accounts", spots: [[740, 60, 68, 90, "account-types"], [37, 1169, 335, 99, "account-types"], [397, 1169, 393, 99, "account-types"]] },
  "general-ledger": { title: "General Ledger", group: "Accounts", spots: [BACK, [39, 393, 702, 93, "journal-entry"]] },
  "journal-entry": { title: "Journal Entry", group: "Accounts", spots: [BACK], barSpots: [[40, 25, 340, 96, "general-ledger"], [404, 25, 336, 96, "general-ledger"]] },
  "accounts-payable": { title: "Accounts Payable", group: "Accounts", spots: [BACK] },
  "credit-form": { title: "Credit Management Form", group: "Accounts", spots: [BACK] },
  "debit-form": { title: "Debit Management Form", group: "Accounts", spots: [BACK] },
  "chart-of-accounts": { title: "Chart of Accounts", group: "Accounts", spots: [BACK] },

  // ---------- Administration ----------
  "register-business": {
    title: "Register Business", group: "Admin & Settings",
    spots: [BACK, [402, 2445, 338, 97, "apply-license"], [40, 2445, 338, 97, "back"]],
  },
  "apply-license": {
    title: "Apply for License", group: "Admin & Settings",
    spots: [BACK, [402, 2551, 338, 97, "license-status"], [40, 2551, 338, 97, "back"]],
  },
  "license-status": { title: "License Status", group: "Admin & Settings", spots: [BACK] },
  permissions: { title: "Permissions", group: "Admin & Settings", spots: [BACK] },
  "audit-log": { title: "Audit Log", group: "Admin & Settings", spots: [BACK] },
  "my-profile": { title: "My Profile", group: "Admin & Settings", spots: [BACK] },
};

// Naye screens ke saath manifest (size, bar) jod do
export const SCREENS = Object.fromEntries(
  Object.entries(screens).map(([slug, s]) => [slug, { slug, ...s, ...manifest[slug] }]),
);

export const START = "login";

// Quick-jump chips
export const FLOWS = [
  { label: "Login flow", to: "login" },
  { label: "Dashboard", to: "dashboard" },
  { label: "POS", to: "pos-billing" },
  { label: "Sales", to: "sales-hub" },
  { label: "Accounts", to: "accounts-hub" },
];
