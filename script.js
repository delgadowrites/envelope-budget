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

function formatCents(cents) {
  const dollarText = (cents / 100).toLocaleString("en-US", {
    style: "currency",
    currency: "USD"
  });
  return dollarText;
};

function getEnvelopeBalance(targetEnvelopeId, transactions) {
  let balance = 0
  for (let transaction of transactions) {
    if (transaction.type === "move" && transaction.toEnvelopeId === targetEnvelopeId) {
      balance += transaction.amountCents;
    } else if (transaction.type === "move" && transaction.fromEnvelopeId === targetEnvelopeId) {
      balance -= transaction.amountCents;
    } else if (transaction.type === "purchase" && transaction.envelopeId === targetEnvelopeId) {
      balance -= transaction.amountCents;
    }
  }
  return balance;
};

function getAvailable(transactions) {
  let available = 0
  for (let transaction of transactions) {
    if (transaction.type === "money in") {
      available += transaction.amountCents;
    } else if (transaction.type === "move" && transaction.fromEnvelopeId === null) {
      available -= transaction.amountCents;
    }
  }
  return available;
}

function renderEnvelopes() {
  document.getElementById("available-amount").textContent = formatCents(getAvailable(transactions));
  const list = document.querySelector("#envelope-list");
  list.replaceChildren();
  for (let envelope of envelopes) {
    const newItem = document.createElement("li");
    const envBalance = formatCents(getEnvelopeBalance(envelope.id, transactions));
    newItem.textContent = envelope.name + " " + envBalance;
    list.appendChild(newItem);
  }
}

renderEnvelopes();