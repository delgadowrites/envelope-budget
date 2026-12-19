let envelopes = [
  { id: "env-rent", name: "Rent", targetCents: 1000000 },
  { id: "env-food", name: "Food", targetCents: 120000 },
  { id: "env-travel", name: "Travel", targetCents: 40000 },
];

let transactions = [
  { id: "t-1", type: "money in", amountCents: 474000, description: "paycheck", date: "2026-12-08" },
  { id: "t-2", type: "move", amountCents: 55000, description: "transfer", date: "2026-12-06", fromEnvelopeId: null, toEnvelopeId: "env-travel" },
  { id: "t-3", type: "purchase", amountCents: 64000, description: "groceries", date: "2026-12-06", envelopeId: "env-food" }
];

function formatCents(cents) {
  const formattedCents = (cents / 100).toLocaleString("en-US",
    { style: "currency", currency: "USD" });
  return formattedCents;
};

function dollarsToCents(dollarsText) {
  return Math.round(Number(dollarsText) * 100);
};

function getTotalCents(transactions) {
  let total = 0;
  for (let transaction of transactions) {
    total += transaction.amountCents;
  }
  return total;
};

function getMoneyIn(transactions) {
  let total = 0
  for (let transaction of transactions) {
    if (transaction.type === "money in") {
      total += transaction.amountCents;
    }
  }
  return total;
};

function getAvailable(transactions) {
  let total = 0
  for (let transaction of transactions) {
    if (transaction.type === "money in") {
      total += transaction.amountCents;
    } else if (transaction.type === "move" && transaction.fromEnvelopeId === null) {
      total -= transaction.amountCents;
    }
  }
  return total;
};

function getEnvelopeBalance(targetEnvelopeId, transactions) {
  let balance = 0
  for (let transaction of transactions) {
    // the transaction's type === "move" AND its toEnvelopeId === targetEnvelopeId → ADD its amountCents
    if (transaction.type === "move" && transaction.toEnvelopeId === targetEnvelopeId) {
      balance += transaction.amountCents;
      //(else if): the transaction's type === "move" AND its fromEnvelopeId === targetEnvelopeId → SUBTRACT its amountCents (money moved OUT of this envelope)
    } else if (transaction.type === "move" && transaction.fromEnvelopeId === targetEnvelopeId) {
      balance -= transaction.amountCents;
      //the transaction's type === "purchase" AND its envelopeId === targetEnvelopeId → SUBTRACT its amountCents (money SPENT from this envelope)
    } else if (transaction.type === "purchase" && transaction.envelopeId === targetEnvelopeId) {
      balance -= transaction.amountCents;
    }
  }
  return balance;
};

function hasTransactions(targetEnvelopeId, transactions) {
  for (let transaction of transactions) {
    if (transaction.envelopeId === targetEnvelopeId || transaction.toEnvelopeId === targetEnvelopeId || transaction.fromEnvelopeId === targetEnvelopeId) {
      return true;
    }
  }
  return false;
};

function saveData() { //save data locally
  const data = { envelopes: envelopes, transactions: transactions };
  localStorage.setItem("envelope-budget", JSON.stringify(data));
};

function loadData() {
  const savedText = localStorage.getItem("envelope-budget");
  if (savedText === null) {
    return;
  };
  const saved = JSON.parse(savedText);
  envelopes = saved.envelopes;
  transactions = saved.transactions;
};

function renderEnvelopes() {
  document.getElementById("available-amount").textContent = formatCents(getAvailable(transactions));
  const list = document.getElementById("envelope-list");
  list.replaceChildren();
  for (let envelope of envelopes) {
    const item = document.createElement("li");
    const balanceText = formatCents(getEnvelopeBalance(envelope.id, transactions));
    item.textContent = envelope.name + " " + balanceText;
    const renameButton = document.createElement("button");
    renameButton.textContent = "Rename";
    renameButton.className = "rename-button";
    item.append(renameButton);
    renameButton.addEventListener("click", () => {
      const typedName = prompt("New name for " + envelope.name + ":", envelope.name);
      if (typedName === null) {
        return;
      }
      const cleanName = typedName.trim();
      if (cleanName === "") {
        return;
      }
      envelope.name = cleanName;
      saveData();
      renderEnvelopes();
    });
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-button";
    item.append(deleteButton);
    deleteButton.addEventListener("click", () => {
      if (hasTransactions(envelope.id, transactions)) {
        document.getElementById("envelope-message").textContent = "Can't delete " + envelope.name + ": it has transactions.";
        return;
      }
      const index = envelopes.indexOf(envelope);
      envelopes.splice(index, 1);
      document.getElementById("envelope-message").textContent = "Deleted: " + envelope.name;
      saveData();
      renderEnvelopes();
    });
    list.append(item);
  }
};

const envForm = document.getElementById("add-envelope-form");
envForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const inputValue = document.getElementById("envelope-name-input").value.trim();
  if (inputValue === "") {
    document.getElementById("envelope-message").textContent = "Type a name for the envelope.";
    return;
  }
  envelopes.push(createEnvelope(inputValue));
  saveData();
  renderEnvelopes();
  document.getElementById("envelope-name-input").value = "";
  document.getElementById("envelope-message").textContent = "Added: " + inputValue;
});

const moneyInForm = document.getElementById("money-in-form");
moneyInForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const amountText = document.getElementById("money-in-amount").value.trim(); //text entered into the number box
  const descriptionText = document.getElementById("money-in-description").value.trim(); //descrition entered into the desc box
  const amountCents = dollarsToCents(amountText);
  if (amountText === "") {
    document.getElementById("money-in-message").textContent = "Type an amount.";
    return;
  }
  if (Number.isNaN(amountCents)) {
    document.getElementById("money-in-message").textContent = "Type the amount as a number, like 12.50.";
    return;
  }
  const amountParts = amountText.split(".");
  if (amountParts.length > 1 && amountParts[1].length > 2) { //decimal place checker
    document.getElementById("money-in-message").textContent = "Use at most 2 decimal places, like 12.50.";
    return;
  }
  if (amountCents <= 0) {
    document.getElementById("money-in-message").textContent = "The amount must be more than $0.";
    return;
  }
  transactions.push(createMoneyIn(amountCents, descriptionText));
  saveData();
  renderEnvelopes();
  document.getElementById("money-in-amount").value = "";
  document.getElementById("money-in-description").value = "";
  document.getElementById("money-in-message").textContent = "Added: " + formatCents(amountCents);
});

loadData(); //loads all the data!
renderEnvelopes(); //renders all the data!

function createEnvelope(name) {
  return { id: "env-" + crypto.randomUUID(), name: name, targetCents: null };
};

function createMoneyIn(amountCents, description) {
  const today = new Date().toLocaleDateString("en-CA");
  return {
    id: "t-" + crypto.randomUUID(), type: "money in", amountCents: amountCents, description: description, date: today
  };
};