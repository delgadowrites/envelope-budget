let envelopes = [];

let transactions = [];

function formatCents(cents) {
  const formattedCents = (cents / 100).toLocaleString("en-US",
    { style: "currency", currency: "USD" });
  return formattedCents;
};

function dollarsToCents(dollarsText) {
  return Math.round(Number(dollarsText) * 100);
};

function getAmountError(amountText) {
  const amountCents = dollarsToCents(amountText);
  if (amountText === "") {
    return "Type an amount.";
  }
  if (Number.isNaN(amountCents)) {
    return "Type the amount as a number, like 12.50.";
  }
  const amountParts = amountText.split(".");
  if (amountParts.length > 1 && amountParts[1].length > 2) { //decimal place checker
    return "Use at most 2 decimal places, like 12.50.";
  }
  if (amountCents <= 0) {
    return "The amount must be more than $0.";
  }
  return "";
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

function getCardBalance(transactions) {
  let total = 0;
  for (let transaction of transactions) {
    if (transaction.type === "purchase" && transaction.paidWith === "card") {
      total += transaction.amountCents;
    } else if (transaction.type === "card payment") {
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

function getEnvelopeName(targetEnvelopeId, envelopes) {
  if (targetEnvelopeId === null) {
    return "Available";
  }
  for (let envelope of envelopes) {
    if (envelope.id === targetEnvelopeId) {
      return envelope.name;
    }
  }
  return "Unknown envelope";
};

function getTransactionText(transaction, envelopes) {
  if (transaction.type === "move") {
    return "Move: " + getEnvelopeName(transaction.fromEnvelopeId, envelopes) + " → " + getEnvelopeName(transaction.toEnvelopeId, envelopes);
  }
  if (transaction.type === "card payment") {
    return "Card payment";
  }
  let text = "Money in";
  if (transaction.type === "purchase") {
    text = getEnvelopeName(transaction.envelopeId, envelopes) + " (" + transaction.paidWith + ")";
  }
  if (transaction.description !== "") {
    text += ": " + transaction.description;
  }
  return text;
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
  }
  const saved = JSON.parse(savedText);
  envelopes = saved.envelopes;
  transactions = saved.transactions;
};
// RENDER ALL THE ENVELOPES
function renderEnvelopes() {
  document.getElementById("available-amount").textContent = formatCents(getAvailable(transactions));
  document.getElementById("card-amount").textContent = formatCents(getCardBalance(transactions));
  const list = document.getElementById("envelope-list");
  list.replaceChildren();
  for (let envelope of envelopes) {
    const item = document.createElement("li");
    const balanceCents = getEnvelopeBalance(envelope.id, transactions);
    const balanceText = formatCents(balanceCents);
    const nameSpan = document.createElement("span");
    nameSpan.textContent = envelope.name;
    nameSpan.className = "envelope-name";
    item.append(nameSpan);
    const balanceSpan = document.createElement("span");
    balanceSpan.textContent = balanceText;
    balanceSpan.className = "envelope-balance";
    item.append(balanceSpan);
    if (balanceCents < 0) {
      item.classList.add("negative");
    }
    if (envelope.targetCents !== null) {
      const targetSpan = document.createElement("span");
      targetSpan.textContent = "of " + formatCents(envelope.targetCents);
      targetSpan.className = "envelope-target";
      item.append(targetSpan);
      const progressBar = document.createElement("progress");
      progressBar.max = envelope.targetCents;
      progressBar.value = balanceCents;
      item.append(progressBar);
    }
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
    const targetButton = document.createElement("button");
    targetButton.textContent = "Target";
    targetButton.className = "target-button";
    item.append(targetButton);
    targetButton.addEventListener("click", () => {
      const typedTarget = prompt("Monthly target for " + envelope.name + " (leave empty for no target):");
      if (typedTarget === null) {
        return;
      }
      const targetText = typedTarget.trim();
      if (targetText === "") {
        envelope.targetCents = null;
        saveData();
        renderEnvelopes();
        document.getElementById("envelope-message").textContent = "Target removed: " + envelope.name;
        return;
      }
      const targetError = getAmountError(targetText);
      if (targetError !== "") {
        document.getElementById("envelope-message").textContent = targetError;
        return;
      }
      envelope.targetCents = dollarsToCents(targetText);
      saveData();
      renderEnvelopes();
      document.getElementById("envelope-message").textContent = "Target for " + envelope.name + ": " + formatCents(envelope.targetCents);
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
  renderEnvelopeOptions();
  renderTransactions();
};

function renderEnvelopeOptions() {
  const moveTo = document.getElementById("move-to");
  moveTo.replaceChildren();
  const moveFrom = document.getElementById("move-from");
  moveFrom.replaceChildren();
  const purchaseEnvelope = document.getElementById("purchase-envelope");
  purchaseEnvelope.replaceChildren();
  const availableOption = document.createElement("option");
  availableOption.value = "available";
  availableOption.textContent = "Available";
  moveFrom.append(availableOption);
  for (let envelope of envelopes) {
    const option = document.createElement("option");
    option.value = envelope.id;
    option.textContent = envelope.name;
    moveTo.append(option);
    const fromOption = document.createElement("option");
    fromOption.value = envelope.id;
    fromOption.textContent = envelope.name;
    moveFrom.append(fromOption);
    const purchaseOption = document.createElement("option");
    purchaseOption.value = envelope.id;
    purchaseOption.textContent = envelope.name;
    purchaseEnvelope.append(purchaseOption);
  }
};
// new function here
function renderTransactions() {
  const transactionList = document.getElementById("transaction-list");
  transactionList.replaceChildren();
  for (let transaction of transactions) {
    const item = document.createElement("li");
    const textSpan = document.createElement("span");
    textSpan.textContent = getTransactionText(transaction, envelopes);
    textSpan.className = "transaction-text";
    item.append(textSpan);
    const amountSpan = document.createElement("span");
    amountSpan.textContent = formatCents(transaction.amountCents);
    amountSpan.className = "transaction-amount";
    item.append(amountSpan);
    const dateSpan = document.createElement("span");
    dateSpan.textContent = transaction.date;
    dateSpan.className = "transaction-date";
    item.append(dateSpan);
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete"
    deleteButton.className = "delete-button"
    item.append(deleteButton);
    deleteButton.addEventListener("click", () => {
      const index = transactions.indexOf(transaction);
      transactions.splice(index, 1);
      saveData();
      renderEnvelopes();
    });
    transactionList.prepend(item);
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
  const amountError = getAmountError(amountText);
  if (amountError !== "") {
    document.getElementById("money-in-message").textContent = amountError;
    return;
  }
  transactions.push(createMoneyIn(amountCents, descriptionText));
  saveData();
  renderEnvelopes();
  document.getElementById("money-in-amount").value = "";
  document.getElementById("money-in-description").value = "";
  document.getElementById("money-in-message").textContent = "Added: " + formatCents(amountCents);
});

const moveForm = document.getElementById("move-form");
moveForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const fromValue = document.getElementById("move-from").value;
  const toEnvelopeId = document.getElementById("move-to").value;
  const amountText = document.getElementById("move-amount").value.trim();
  const amountCents = dollarsToCents(amountText);
  if (toEnvelopeId === "") {
    document.getElementById("move-message").textContent = "Add an envelope first.";
    return;
  }
  const amountError = getAmountError(amountText);
  if (amountError !== "") {
    document.getElementById("move-message").textContent = amountError;
    return;
  }
  let fromEnvelopeId = fromValue;
  if (fromValue === "available") {
    fromEnvelopeId = null;
  }
  if (fromEnvelopeId === null && amountCents > getAvailable(transactions)) {
    document.getElementById("move-message").textContent = "Not enough in Available (" + formatCents(getAvailable(transactions)) + ").";
    return;
  }
  if (fromEnvelopeId === toEnvelopeId) {
    document.getElementById("move-message").textContent = "Choose two different envelopes.";
    return;
  }
  if (fromEnvelopeId !== null && amountCents > getEnvelopeBalance(fromEnvelopeId, transactions)) {
    document.getElementById("move-message").textContent = "Not enough in that envelope (" + formatCents(getEnvelopeBalance(fromEnvelopeId, transactions)) + ").";
    return;
  }
  transactions.push(createMove(amountCents, fromEnvelopeId, toEnvelopeId));
  saveData();
  renderEnvelopes();
  document.getElementById("move-amount").value = "";
  document.getElementById("move-message").textContent = "Moved " + formatCents(amountCents);
});

const purchaseForm = document.getElementById("purchase-form");
purchaseForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const envelopeId = document.getElementById("purchase-envelope").value;
  const paidWith = document.getElementById("purchase-paid-with").value;
  const amountText = document.getElementById("purchase-amount").value.trim();
  const descriptionText = document.getElementById("purchase-description").value.trim();
  const amountCents = dollarsToCents(amountText);
  if (envelopeId === "") {
    document.getElementById("purchase-message").textContent = "Add an envelope first.";
    return;
  }
  const amountError = getAmountError(amountText);
  if (amountError !== "") {
    document.getElementById("purchase-message").textContent = amountError;
    return;
  }
  transactions.push(createPurchase(amountCents, descriptionText, envelopeId, paidWith));
  saveData();
  renderEnvelopes();
  document.getElementById("purchase-amount").value = "";
  document.getElementById("purchase-description").value = "";
  const balanceAfter = getEnvelopeBalance(envelopeId, transactions);
  if (balanceAfter < 0) {
    document.getElementById("purchase-message").textContent = "Spent " + formatCents(amountCents) + ". Warning: that envelope is now at " + formatCents(balanceAfter) + ".";
  } else {
    document.getElementById("purchase-message").textContent = "Spent " + formatCents(amountCents) + ".";
  }
});

const payCardForm = document.getElementById("pay-card-form");
payCardForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const amountText = document.getElementById("pay-card-amount").value.trim();
  const amountCents = dollarsToCents(amountText);
  const amountError = getAmountError(amountText);
  if (amountError !== "") {
    document.getElementById("pay-card-message").textContent = amountError;
    return;
  }
  if (amountCents > getCardBalance(transactions)) {
    document.getElementById("pay-card-message").textContent = "That's more than you owe (" + formatCents(getCardBalance(transactions)) + ").";
    return;
  }
  transactions.push(createCardPayment(amountCents));
  saveData();
  renderEnvelopes();
  document.getElementById("pay-card-amount").value = "";
  document.getElementById("pay-card-message").textContent = "Paid " + formatCents(amountCents) + ".";
});

const envelopesTab = document.getElementById("envelopes-tab");
envelopesTab.addEventListener("click", () => {
  document.getElementById("envelopes-screen").hidden = false;
  document.getElementById("activity-screen").hidden = true;
  envelopesTab.classList.add("active"); //highlight this tab
  activityTab.classList.remove("active");
});

const activityTab = document.getElementById("activity-tab");
activityTab.addEventListener("click", () => {
  document.getElementById("envelopes-screen").hidden = true;
  document.getElementById("activity-screen").hidden = false;
  activityTab.classList.add("active"); //highlight this tab
  envelopesTab.classList.remove("active");
});

const exportButton = document.getElementById("export-button");
exportButton.addEventListener("click", () => {
  const data = { envelopes: envelopes, transactions: transactions };
  const file = new Blob([JSON.stringify(data)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(file);
  link.download = "envelope-budget.json";
  link.click();
  document.getElementById("backup-message").textContent = "Exported: envelope-budget.json";
});
const importFile = document.getElementById("import-file");
importFile.addEventListener("change", async () => {
  const file = importFile.files[0];
  const text = await file.text();
  importFile.value = "";
  let saved;
  try {
    saved = JSON.parse(text);
  } catch {
    document.getElementById("backup-message").textContent = "That file isn't a backup from this app. Please try again.";
    return;
  }
  if (saved.envelopes === undefined || saved.transactions === undefined) {
    document.getElementById("backup-message").textContent = "That file isn't a backup from this app. Please try again.";
    return;
  }
  if (confirm("Replace everything in the app with this backup?") === false) {
    document.getElementById("backup-message").textContent = "Import canceled.";
    return;
  }
  envelopes = saved.envelopes;
  transactions = saved.transactions;
  saveData();
  renderEnvelopes();
  document.getElementById("backup-message").textContent = "Imported: " + file.name;
});

loadData(); //loads all the data!
renderEnvelopes(); //renders all the data!


//Factory Funcitions
function createEnvelope(name) {
  return { id: "env-" + crypto.randomUUID(), name: name, targetCents: null };
};

function createMoneyIn(amountCents, description) {
  const today = new Date().toLocaleDateString("en-CA");
  return {
    id: "t-" + crypto.randomUUID(), type: "money in", amountCents: amountCents, description: description, date: today
  };
};

function createMove(amountCents, fromEnvelopeId, toEnvelopeId) {
  const today = new Date().toLocaleDateString("en-CA");
  return {
    id: "t-" + crypto.randomUUID(), type: "move", amountCents: amountCents, description: "move", date: today, fromEnvelopeId: fromEnvelopeId, toEnvelopeId: toEnvelopeId
  };
};

function createPurchase(amountCents, description, envelopeId, paidWith) {
  const today = new Date().toLocaleDateString("en-CA");
  return {
    id: "t-" + crypto.randomUUID(), type: "purchase", amountCents: amountCents, description: description, date: today, envelopeId: envelopeId, paidWith: paidWith
  };
};

function createCardPayment(amountCents) {
  const today = new Date().toLocaleDateString("en-CA");
  return {
    id: "t-" + crypto.randomUUID(), type: "card payment", amountCents: amountCents, description: "card payment", date: today
  }
}