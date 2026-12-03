const envelopes = [
  { id: "env-rent", name: "rent", targetCents: 1000 },
  { id: "env-food", name: "food", targetCents: 80 },
  { id: "env-travel", name: "travel", targetCents: 30 },
];

const transactions = [
  { id: "env-moneyIn", type: "money in", amountCents: 1000, description: "contract work", date: "2026-11-29" },
  { id: "env-move", type: "move", amountCents: 50, description: "cover food", date: "2026-11-30", fromEnvelopeId: null, toEnvelopeId: "env-travel" },
  { id: "env-purchase", type: "purchase", amountCents: 200, description: "travel pass", date: "2026-12-01", envelopeId: "env-travel" },
];

