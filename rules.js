// Rules are settings, not code. Edit this file to change countries, fees, programmes and eligibility.
// Facts are from public sources as of the date below. Always confirm with the lender.
const RULES = {
  asOf: "2026-12-02",
  country: "Jamaica",
  currency: "J$",
  sectors: [
    "Agriculture", "Agro-processing", "Construction", "Creative industries", "Health",
    "Manufacturing", "Services", "Mining", "Retail and distribution", "Tourism",
    "Technology", "Transportation", "Professional services", "Other"
  ],
  // Cheapest suitable registration route is shown first.
  structures: [
    { id: "sole", label: "Sole trader", owners: "1", cost: "J$2,500", liability: "Unlimited", renewal: "Every 3 years" },
    { id: "partnership", label: "Partnership", owners: "2 to 20, generally", cost: "J$2,500 to J$5,000 for individual partners", liability: "Unlimited", renewal: "Every 3 years" },
    { id: "company", label: "Limited company", owners: "1 or more", cost: "About J$28,000", liability: "Generally limited", renewal: "Annual returns" }
  ],
  programmes: [
    {
      id: "dbj-micro", name: "DBJ microfinance loan", provider: "DBJ, through participating lenders",
      maxAmount: 750000, requires: { registered: true, tax: true },
      how: "Apply through a participating lender, not DBJ directly.",
      url: "https://dbankjm.com/loan-products/"
    },
    {
      id: "dbj-expanded", name: "DBJ expanded microfinance loan", provider: "DBJ, through participating lenders",
      maxAmount: 2500000, requires: { registered: true, tax: true },
      how: "Apply through a participating lender, not DBJ directly.",
      url: "https://dbankjm.com/loan-products/"
    },
    {
      id: "dbj-small", name: "DBJ small business loan", provider: "DBJ, through approved financial institutions",
      maxAmount: 30000000, requires: { registered: true, tax: true },
      how: "Apply through an approved financial institution.",
      url: "https://dbankjm.com/loan-products/"
    },
    {
      id: "dbj-m5", name: "DBJ Melissa recovery loan (M5)", provider: "DBJ, through participating lenders",
      maxAmount: null, requires: { registered: true, tax: true, hurricane: true },
      how: "For businesses affected by Hurricane Melissa. Your lender confirms the exact checklist.",
      url: "https://dbankjm.com/loan-products/"
    },
    {
      id: "lender-unsecured", name: "Unsecured microloan (Access Financial)", provider: "Access Financial Services",
      maxAmount: 1500000, requires: { trn: true },
      how: "Its checklist asks for a TRN. Confirm whether the specific offer uses DBJ funds and accepts an unregistered operator.",
      url: "https://www.accessfinancialja.com/"
    }
  ],
  fixes: {
    registration: {
      title: "Register your business",
      text: "DBJ's standard checklist requires business registration. Registered does not mean incorporated. Pick the cheapest structure that fits.",
      links: [{ label: "Companies Office of Jamaica", url: "https://www.orcjamaica.com/" }]
    },
    rada: {
      title: "Use your RADA registration",
      text: "RADA-registered farmers can qualify without incorporating. Confirm with your lender which RADA document they accept.",
      links: []
    },
    tax: {
      title: "Get a Tax Compliance Certificate (TCC)",
      text: "Apply online through Tax Administration Jamaica. From December 1, 2026 applications are online only, and the certificate is free. If you owe tax, an approved payment plan can support a TCC. A new company can request its first TCC on the Companies Office registration form, valid for up to 90 days. The Hurricane Melissa TCC relief ended on March 31, 2026.",
      links: [{ label: "Tax Administration Jamaica", url: "https://www.jamaicatax.gov.jm/" }]
    },
    "tax-check": {
      title: "Check your tax compliance status",
      text: "We cannot confirm your status, and no tool here can. Check with Tax Administration Jamaica (888-829-4357) or its online portal before you apply. Lenders may check again at each disbursement, so keep your TCC valid until the loan is fully drawn.",
      links: [{ label: "Tax Administration Jamaica", url: "https://www.jamaicatax.gov.jm/" }]
    },
    trn: {
      title: "Get a Taxpayer Registration Number (TRN)",
      text: "Your TRN is your tax ID. Get one from Tax Administration Jamaica.",
      links: [{ label: "Tax Administration Jamaica", url: "https://www.jamaicatax.gov.jm/" }]
    }
  }
};
if (typeof module !== "undefined") module.exports = RULES;
