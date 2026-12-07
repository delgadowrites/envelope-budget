/*
  Quest data for the Envelope Budget app.
  One chapter at a time. Chapter 1: Display.

  Names used in Chapter 1 (they must match exactly):

  | Thing                                 | Name                                        |
  |---------------------------------------|---------------------------------------------|
  | Envelopes screen (<section>)          | id "envelopes-screen"                       |
  | Available amount (<p>)                | id "available-amount"                       |
  | Envelope list (<ul>)                  | id "envelope-list"                          |
  | Sample envelopes (array)              | envelopes                                   |
  | Sample transactions (array)           | transactions                                |
  | Cents → dollars text (function)       | formatCents(cents)                          |
  | One envelope's balance (function)     | getEnvelopeBalance(envelopeId, transactions)|
  | Available balance (function)          | getAvailable(transactions)                  |
  | Show envelopes on the page (function) | renderEnvelopes()                           |
*/
(function () {
  "use strict";

  const QL = window.QuestLog;
  const show = QL.show;

  // ---------- Small check helpers ----------

  function pass(wanted, got) {
    return { pass: true, wanted, got };
  }

  function fail(wanted, got) {
    return { pass: false, wanted, got };
  }

  function needFunction(name) {
    const fn = QL.getGlobal(name);
    if (typeof fn !== "function") {
      return fail(
        "a function named " + name + " in script.js",
        "no function named " + name + " (check the spelling and capital letters)"
      );
    }
    return null;
  }

  // A short plain-words clue for common wrong results (never the solution)
  function noteFor(result) {
    if (result === undefined)
      return "undefined means no value came back. Check that a return runs with the value you want, after the loop finishes.";
    if (typeof result === "number" && Number.isNaN(result))
      return "NaN means math was done with something that isn't a number. A misspelled property name gives undefined, and undefined + a number = NaN.";
    return null;
  }

  // Calls the learner's function and compares the result with the expected value.
  // Result row: the call on one line, then Wanted / Got as plain values.
  function expectCall(fnName, args, argsText, expected) {
    return function () {
      const missing = needFunction(fnName);
      if (missing) return missing;
      const result = QL.getGlobal(fnName)(...args);
      return {
        pass: result === expected,
        called: fnName + "(" + argsText + ")",
        wanted: show(expected),
        got: show(result),
        note: noteFor(result),
      };
    };
  }

  function isWholeNumber(value) {
    return Number.isInteger(value);
  }

  // A fixed test list, separate from your sample data, used to test the math functions.
  const TEST_TRANSACTIONS = [
    { id: "test-1", type: "money in", amountCents: 100000, description: "Paycheck", date: "2026-11-01" },
    { id: "test-2", type: "move", amountCents: 30000, description: "Fill Rent", date: "2026-11-01", fromEnvelopeId: null, toEnvelopeId: "env-a" },
    { id: "test-3", type: "purchase", amountCents: 4500, description: "Store", date: "2026-11-02", envelopeId: "env-a" },
    { id: "test-4", type: "move", amountCents: 5000, description: "Move to B", date: "2026-11-03", fromEnvelopeId: "env-a", toEnvelopeId: "env-b" },
    { id: "test-5", type: "purchase", amountCents: 8000, description: "Overspend", date: "2026-11-04", envelopeId: "env-b" },
  ];



  // ---------- Chapter 1 ----------

  QL.addChapter({
    number: 1,
    title: "Display",
    quests: [
      // ----- 1-1 -----
      {
        id: "1-1",
        title: "Page skeleton",
        zone: "Copy",
        ticket:
          "index.html has the empty boxes that JavaScript fills in later: a spot for the Available amount and an empty list for the envelopes. script.js is connected to the page.",
        acceptance: [
          'An Envelopes screen (<section>) with id "envelopes-screen"',
          'Inside the Envelopes screen: an Available amount (<p>) with id "available-amount", left empty',
          'Inside the Envelopes screen: an Envelope list (<ul>) with id "envelope-list", left empty',
          'script.js is loaded with <script src="script.js"></script> (no type="module")',
          "The script.js tag comes BEFORE the Quest Log tag, both at the bottom of <body>",
        ],
        example: {
          label: "Bottom of <body>",
          code: '<script src="script.js"></script>\n<script src="quest-log/quest-log.js"></script>',
        },
        concepts: ["<section>", "id", "<script src>"],
        mdn: [
          { label: "<section>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section" },
          { label: "<script>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script" },
        ],
        checks: [
          {
            name: "Envelopes screen",
            run() {
              const wanted = 'a <section> with id "envelopes-screen"';
              const found = document.getElementById("envelopes-screen");
              if (!found) return fail(wanted, 'no element with id "envelopes-screen" on the page');
              if (found.tagName !== "SECTION")
                return fail(wanted, 'id "envelopes-screen" is on a <' + found.tagName.toLowerCase() + "> instead");
              return pass(wanted, "found it");
            },
          },
          {
            name: "Available amount",
            run() {
              const wanted = 'a <p> with id "available-amount" inside the Envelopes screen';
              const found = document.getElementById("available-amount");
              if (!found) return fail(wanted, 'no element with id "available-amount" on the page');
              if (found.tagName !== "P")
                return fail(wanted, 'id "available-amount" is on a <' + found.tagName.toLowerCase() + "> instead");
              if (!found.closest("#envelopes-screen"))
                return fail(wanted, "it's on the page, but not inside the Envelopes screen");
              return pass(wanted, "found it");
            },
          },
          {
            name: "Envelope list",
            run() {
              const wanted = 'a <ul> with id "envelope-list" inside the Envelopes screen';
              const found = document.getElementById("envelope-list");
              if (!found) return fail(wanted, 'no element with id "envelope-list" on the page');
              if (found.tagName !== "UL")
                return fail(wanted, 'id "envelope-list" is on a <' + found.tagName.toLowerCase() + "> instead");
              if (!found.closest("#envelopes-screen"))
                return fail(wanted, "it's on the page, but not inside the Envelopes screen");
              return pass(wanted, "found it");
            },
          },
          {
            name: "script.js connected",
            run() {
              const wanted = '<script src="script.js"> without type="module", before the Quest Log tag';
              const scripts = Array.from(document.querySelectorAll("script[src]"));
              const appScript = scripts.find((tag) => tag.getAttribute("src").replace(/^\.\//, "") === "script.js");
              const questScript = scripts.find((tag) => tag.getAttribute("src").includes("quest-log.js"));
              if (!appScript) return fail(wanted, 'no <script src="script.js"> tag on the page');
              if (appScript.type === "module") return fail(wanted, 'the tag has type="module"; remove it');
              if (questScript && scripts.indexOf(appScript) > scripts.indexOf(questScript))
                return fail(wanted, "script.js comes AFTER the Quest Log tag; move it above");
              return pass(wanted, "script.js is connected");
            },
          },
        ],
      },

      // ----- 1-2 -----
      {
        id: "1-2",
        title: "Sample data",
        zone: "Think",
        ticket:
          "script.js holds sample data: a list of envelopes and a list of transactions. It's not your real money yet. It lets you test the math in the next quests and see something on the page.",
        acceptance: [
          "const envelopes = an array with at least 3 envelope objects",
          'Each envelope has: id (text, e.g. "env-rent"), name (text, e.g. "Rent"), targetCents (whole number, or null for no target)',
          "const transactions = an array with at least one of each type: \"money in\", \"move\", \"purchase\"",
          "Each transaction has: id (text), type (text), amountCents (whole number above 0), description (text), date (text like \"2026-11-29\")",
          'Each "purchase" also has envelopeId: the id of the envelope it was paid from',
          'Each "move" also has fromEnvelopeId and toEnvelopeId. null means Available',
          "At least one move goes FROM Available (fromEnvelopeId: null)",
        ],
        example: {
          label: "Shape of one move (different values from yours)",
          code:
            '{\n  id: "t-9",\n  type: "move",\n  amountCents: 2000,\n  description: "Fill Gas",\n  date: "2026-11-15",\n  fromEnvelopeId: null,\n  toEnvelopeId: "env-gas"\n}',
        },
        concepts: ["const", "array []", "object {}", "null", "whole numbers (cents)"],
        mdn: [
          { label: "Arrays", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays" },
          { label: "Working with objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" },
          { label: "null", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null" },
        ],
        checks: [
          {
            name: "envelopes array",
            run() {
              const wanted = "const envelopes = an array with at least 3 items";
              const envelopes = QL.getGlobal("envelopes");
              if (envelopes === undefined) return fail(wanted, "no envelopes in script.js (check spelling)");
              if (!Array.isArray(envelopes)) return fail(wanted, "envelopes is a " + typeof envelopes + ", not an array");
              if (envelopes.length < 3) return fail(wanted, "envelopes has " + envelopes.length + " item(s)");
              return pass(wanted, "envelopes has " + envelopes.length + " items");
            },
          },
          {
            name: "Envelope fields",
            run() {
              const wanted = "every envelope has id (text), name (text), targetCents (whole number or null)";
              const envelopes = QL.getGlobal("envelopes");
              if (!Array.isArray(envelopes)) return fail(wanted, "envelopes isn't an array yet");
              for (let i = 0; i < envelopes.length; i++) {
                const env = envelopes[i];
                const where = "envelope at index " + i;
                if (!env || typeof env !== "object") return fail(wanted, where + " isn't an object");
                if (typeof env.id !== "string") return fail(wanted, where + " has id " + show(env.id));
                if (typeof env.name !== "string") return fail(wanted, where + " has name " + show(env.name));
                if (!(env.targetCents === null || isWholeNumber(env.targetCents)))
                  return fail(wanted, where + " has targetCents " + show(env.targetCents));
              }
              return pass(wanted, "all " + envelopes.length + " envelopes have the right fields");
            },
          },
          {
            name: "transactions array",
            run() {
              const wanted = 'const transactions = an array with at least one "money in", one "move" and one "purchase"';
              const transactions = QL.getGlobal("transactions");
              if (transactions === undefined) return fail(wanted, "no transactions in script.js (check spelling)");
              if (!Array.isArray(transactions))
                return fail(wanted, "transactions is a " + typeof transactions + ", not an array");
              const missing = ["money in", "move", "purchase"].filter(
                (type) => !transactions.some((t) => t && t.type === type)
              );
              if (missing.length) return fail(wanted, "no transaction with type " + missing.map(show).join(", "));
              return pass(wanted, "transactions has all 3 types");
            },
          },
          {
            name: "Transaction fields",
            run() {
              const wanted = "every transaction has id, type, amountCents (whole number above 0), description, date";
              const transactions = QL.getGlobal("transactions");
              if (!Array.isArray(transactions)) return fail(wanted, "transactions isn't an array yet");
              for (let i = 0; i < transactions.length; i++) {
                const t = transactions[i];
                const where = "transaction at index " + i;
                if (!t || typeof t !== "object") return fail(wanted, where + " isn't an object");
                if (typeof t.id !== "string") return fail(wanted, where + " has id " + show(t.id));
                if (!["money in", "move", "purchase"].includes(t.type))
                  return fail(wanted, where + " has type " + show(t.type));
                if (!isWholeNumber(t.amountCents) || t.amountCents <= 0)
                  return fail(wanted, where + " has amountCents " + show(t.amountCents));
                if (typeof t.description !== "string")
                  return fail(wanted, where + " has description " + show(t.description));
                if (typeof t.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t.date))
                  return fail(wanted, where + " has date " + show(t.date));
              }
              return pass(wanted, "all " + transactions.length + " transactions have the right fields");
            },
          },
          {
            name: "Envelope links",
            run() {
              const wanted =
                "every purchase's envelopeId, and every move's fromEnvelopeId / toEnvelopeId, is an envelope id or null (moves only); at least one move from Available";
              const envelopes = QL.getGlobal("envelopes");
              const transactions = QL.getGlobal("transactions");
              if (!Array.isArray(envelopes) || !Array.isArray(transactions))
                return fail(wanted, "envelopes or transactions isn't an array yet");
              const ids = envelopes.map((env) => env && env.id);
              for (let i = 0; i < transactions.length; i++) {
                const t = transactions[i];
                const where = "transaction at index " + i;
                if (t.type === "purchase" && !ids.includes(t.envelopeId))
                  return fail(wanted, where + " (purchase) has envelopeId " + show(t.envelopeId) + ", which matches no envelope id");
                if (t.type === "move") {
                  if (!("fromEnvelopeId" in t) || !("toEnvelopeId" in t))
                    return fail(wanted, where + " (move) is missing fromEnvelopeId or toEnvelopeId");
                  for (const key of ["fromEnvelopeId", "toEnvelopeId"]) {
                    if (t[key] !== null && !ids.includes(t[key]))
                      return fail(wanted, where + " (move) has " + key + " " + show(t[key]) + ", which matches no envelope id");
                  }
                }
              }
              if (!transactions.some((t) => t.type === "move" && t.fromEnvelopeId === null))
                return fail(wanted, "no move has fromEnvelopeId: null");
              return pass(wanted, "every link points to a real envelope");
            },
          },
        ],
      },

      // ----- 1-3 -----
      {
        id: "1-3",
        title: "Cents to dollars",
        zone: "Think",
        ticket:
          "Amounts are saved in cents, but people read dollars. formatCents(cents) turns a number of cents into dollar text for the screen.",
        acceptance: [
          'A function formatCents(cents) that RETURNS text (it doesn\'t print or change the page)',
          'formatCents(1250) returns "$12.50"',
          'formatCents(0) returns "$0.00"',
          'formatCents(5) returns "$0.05"',
          'formatCents(123456) returns "$1,234.56" (with the comma)',
          'formatCents(-500) returns "-$5.00" (minus sign before the $)',
        ],
        concepts: ["function", "return", "division", "toLocaleString or Intl.NumberFormat"],
        mdn: [
          { label: "Functions", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
          {
            label: "Number.prototype.toLocaleString()",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString",
          },
          {
            label: "Intl.NumberFormat",
            url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat",
          },
        ],
        checks: [
          { name: "Regular amount", run: expectCall("formatCents", [1250], "1250", "$12.50") },
          { name: "Zero", run: expectCall("formatCents", [0], "0", "$0.00") },
          { name: "Under one dollar", run: expectCall("formatCents", [5], "5", "$0.05") },
          { name: "Thousands comma", run: expectCall("formatCents", [123456], "123456", "$1,234.56") },
          { name: "Negative amount", run: expectCall("formatCents", [-500], "-500", "-$5.00") },
        ],
      },

      // ----- 1-4 -----
      {
        id: "1-4",
        title: "Envelope balance",
        zone: "Think",
        ticket:
          "An envelope's balance isn't saved anywhere. It's calculated by going through every transaction object in a transactions list. getEnvelopeBalance(targetEnvelopeId, transactions) returns the balance of ONE envelope (the one whose id you pass in), in cents.",
        acceptance: [
          'A function getEnvelopeBalance(targetEnvelopeId, transactions). targetEnvelopeId = the id of the envelope you want the balance of, e.g. "env-a". transactions = the list of transaction objects to go through. (You can name the parameters anything; the checks only use their order.)',
          "The balance starts at 0",
          "For each transaction object in transactions, check these 4 rows:",
          'Row 1: the transaction\'s type is "move" AND the transaction\'s toEnvelopeId === targetEnvelopeId → ADD the transaction\'s amountCents (money moved INTO this envelope)',
          'Row 2: the transaction\'s type is "move" AND the transaction\'s fromEnvelopeId === targetEnvelopeId → SUBTRACT the transaction\'s amountCents (money moved OUT OF this envelope)',
          'Row 3: the transaction\'s type is "purchase" AND the transaction\'s envelopeId === targetEnvelopeId → SUBTRACT the transaction\'s amountCents (money spent FROM this envelope)',
          'Row 4: anything else ("money in", or a transaction for a different envelope) → the balance doesn\'t change. No code needed: when no if matches, nothing happens and the loop moves on to the next transaction by itself. Don\'t use return here; return ends the whole function',
          "After the loop, return the balance",
          "Inside the function, use the transactions parameter, not your sample const transactions by name",
          'Expected results: ("env-a", test list) → 20500 · ("env-b", test list) → -3000 · ("env-c", test list) → 0 · ("env-a", []) → 0',
        ],
        example: {
          label: 'Example: getEnvelopeBalance("env-a", test list), step by step',
          code: [
            'getEnvelopeBalance("env-a", testList)',
            "balance starts at 0",
            "",
            '1) type "money in", amountCents 100000',
            "   money in → Row 4, no change",
            "   balance: 0",
            '2) type "move", amountCents 30000',
            '   fromEnvelopeId null → toEnvelopeId "env-a"',
            '   toEnvelopeId is "env-a" → Row 1, add',
            "   balance: 30000",
            '3) type "purchase", amountCents 4500',
            '   envelopeId "env-a"',
            '   envelopeId is "env-a" → Row 3, subtract',
            "   balance: 25500",
            '4) type "move", amountCents 5000',
            '   fromEnvelopeId "env-a" → toEnvelopeId "env-b"',
            '   fromEnvelopeId is "env-a" → Row 2, subtract',
            "   balance: 20500",
            '5) type "purchase", amountCents 8000',
            '   envelopeId "env-b"',
            '   different envelope → Row 4, no change',
            "   balance: 20500",
            "",
            "returns 20500",
          ].join("\n"),
        },
        concepts: ["parameters", "for...of", "if / else if", "===", "+= and -="],
        mdn: [
          { label: "for...of", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of" },
          { label: "if...else", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else" },
        ],
        checks: [
          {
            name: "Money moved in, spent, moved out",
            run: expectCall("getEnvelopeBalance", ["env-a", TEST_TRANSACTIONS], '"env-a", testList', 20500),
          },
          {
            name: "Overspent envelope goes negative",
            run: expectCall("getEnvelopeBalance", ["env-b", TEST_TRANSACTIONS], '"env-b", testList', -3000),
          },
          {
            name: "Envelope with no transactions",
            run: expectCall("getEnvelopeBalance", ["env-c", TEST_TRANSACTIONS], '"env-c", testList', 0),
          },
          {
            name: "Empty list",
            run: expectCall("getEnvelopeBalance", ["env-a", []], '"env-a", []', 0),
          },
        ],
      },

      // ----- 1-5 -----
      {
        id: "1-5",
        title: "Available",
        zone: "Think",
        ticket:
          "Available = money that came in but hasn't been moved into an envelope yet. getAvailable(transactions) goes through every transaction object in a transactions list and returns Available, in cents.",
        acceptance: [
          "A function getAvailable(transactions). transactions = the list of transaction objects to go through",
          "Available starts at 0",
          "For each transaction object in transactions, check these 3 rows:",
          'Row 1: the transaction\'s type is "money in" → ADD the transaction\'s amountCents',
          'Row 2: the transaction\'s type is "move" AND the transaction\'s fromEnvelopeId === null → SUBTRACT the transaction\'s amountCents (money moved OUT OF Available into an envelope)',
          'Row 3: anything else (a "purchase", or a "move" from one envelope to another) → Available doesn\'t change (that money was already in an envelope). No code needed: when no if matches, the loop moves on by itself. Don\'t use return here; return ends the whole function',
          "After the loop, return Available",
          "Inside the function, use the transactions parameter, not your sample const transactions by name",
          "Expected results: (test list) → 70000 · (money in 1000, money in 2550, move 500 from Available) → 3050 · ([]) → 0",
        ],
        example: {
          label: "Example: getAvailable(test list), step by step",
          code: [
            "getAvailable(testList)",
            "available starts at 0",
            "",
            '1) type "money in", amountCents 100000',
            "   money in → Row 1, add",
            "   available: 100000",
            '2) type "move", amountCents 30000',
            '   fromEnvelopeId null → toEnvelopeId "env-a"',
            "   fromEnvelopeId is null → Row 2, subtract",
            "   available: 70000",
            '3) type "purchase", amountCents 4500',
            "   purchase → Row 3, no change",
            "   available: 70000",
            '4) type "move", amountCents 5000',
            '   fromEnvelopeId "env-a" → toEnvelopeId "env-b"',
            "   fromEnvelopeId isn't null → Row 3, no change",
            "   available: 70000",
            '5) type "purchase", amountCents 8000',
            "   purchase → Row 3, no change",
            "   available: 70000",
            "",
            "returns 70000",
          ].join("\n"),
        },
        concepts: ["for...of", "if / else if", "=== null", "&&"],
        mdn: [
          { label: "Logical AND (&&)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND" },
        ],
        checks: [
          {
            name: "Money in minus money moved out of Available",
            run: expectCall("getAvailable", [TEST_TRANSACTIONS], "testList", 70000),
          },
          {
            name: "Two deposits and one move",
            run: expectCall(
              "getAvailable",
              [
                [
                  { id: "a", type: "money in", amountCents: 1000, description: "Gift", date: "2026-11-01" },
                  { id: "b", type: "money in", amountCents: 2550, description: "Refund", date: "2026-11-02" },
                  { id: "c", type: "move", amountCents: 500, description: "Fill", date: "2026-11-03", fromEnvelopeId: null, toEnvelopeId: "env-a" },
                ],
              ],
              "[money in 1000, money in 2550, move 500 from Available]",
              3050
            ),
          },
          { name: "Empty list", run: expectCall("getAvailable", [[]], "[]", 0) },
        ],
      },

      // ----- 1-6 -----
      {
        id: "1-6",
        title: "Show it on the page",
        zone: "Think",
        ticket:
          "The page shows real numbers from your sample data: the Available amount at the top, and one item per envelope with its name and balance. renderEnvelopes() puts them on the page, using formatCents (Quest 1-3), getEnvelopeBalance (Quest 1-4) and getAvailable (Quest 1-5).",
        acceptance: [
          "A function renderEnvelopes() with no parameters. It changes the page; it doesn't need to return anything",
          'Step 1, Available amount: set the text of the Available amount (<p id="available-amount">) to getAvailable(transactions), turned into dollar text with formatCents. Here, transactions = your sample const transactions',
          'Step 2, empty the list: remove every item already inside the Envelope list (<ul id="envelope-list">), so calling renderEnvelopes() twice doesn\'t make duplicate items',
          "Step 3, one item per envelope: for each envelope object in your sample const envelopes array, in the same order, create one item (<li>) and add it to the Envelope list",
          "Each item's text includes the envelope's name AND its balance: getEnvelopeBalance(the envelope's id, transactions), turned into dollar text with formatCents. The layout is up to you, e.g. \"Gas $20.00\" or \"Gas: $20.00\"",
          "At the bottom of script.js, call renderEnvelopes() once",
          "In index.html, the Available amount and the Envelope list stay empty (nothing typed between their tags). JavaScript fills them",
        ],
        example: {
          label: "Example: what the page shows (different data from yours)",
          code: [
            "If const envelopes is:",
            '  [{ id: "env-gas", name: "Gas", ... },',
            '   { id: "env-gifts", name: "Gifts", ... }]',
            "and Gas's balance is 2000 cents,",
            "Gifts's balance is 0 cents,",
            "and Available is 15000 cents,",
            "then after renderEnvelopes() runs, the page has:",
            "",
            '<p id="available-amount">$150.00</p>',
            '<ul id="envelope-list">',
            "  <li>Gas $20.00</li>",
            "  <li>Gifts $0.00</li>",
            "</ul>",
          ].join("\n"),
        },
        concepts: ["document.getElementById", "textContent", "document.createElement", "append", "replaceChildren"],
        mdn: [
          { label: "textContent", url: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" },
          { label: "createElement", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement" },
          { label: "Element.append()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/append" },
          { label: "replaceChildren()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren" },
        ],
        checks: [
          {
            name: "Available amount shown",
            run() {
              const formatCents = QL.getGlobal("formatCents");
              const getAvailable = QL.getGlobal("getAvailable");
              const transactions = QL.getGlobal("transactions");
              const box = document.getElementById("available-amount");
              if (!box) return fail('an element with id "available-amount"', "none on the page");
              const expected = formatCents(getAvailable(transactions));
              const wanted = 'Available amount shows "' + expected + '"';
              const got = 'it shows "' + box.textContent.trim() + '"';
              return box.textContent.includes(expected) ? pass(wanted, got) : fail(wanted, got);
            },
          },
          {
            name: "One item per envelope",
            run() {
              const envelopes = QL.getGlobal("envelopes");
              const list = document.getElementById("envelope-list");
              if (!list) return fail('an element with id "envelope-list"', "none on the page");
              const items = list.querySelectorAll(":scope > li");
              const wanted = envelopes.length + " items (<li>) in the Envelope list";
              const got = items.length + " items (<li>)";
              return items.length === envelopes.length ? pass(wanted, got) : fail(wanted, got);
            },
          },
          {
            name: "Names and balances",
            run() {
              const envelopes = QL.getGlobal("envelopes");
              const transactions = QL.getGlobal("transactions");
              const formatCents = QL.getGlobal("formatCents");
              const getEnvelopeBalance = QL.getGlobal("getEnvelopeBalance");
              const items = document.querySelectorAll("#envelope-list > li");
              const wanted = "each item shows its envelope's name and balance, in the same order as envelopes";
              for (let i = 0; i < envelopes.length; i++) {
                const env = envelopes[i];
                const balance = formatCents(getEnvelopeBalance(env.id, transactions));
                const text = items[i] ? items[i].textContent : "";
                if (!text.includes(env.name) || !text.includes(balance))
                  return fail(
                    'item ' + (i + 1) + ' shows "' + env.name + '" and "' + balance + '"',
                    'item ' + (i + 1) + ' shows "' + text.trim() + '"'
                  );
              }
              return pass(wanted, "all " + envelopes.length + " items match");
            },
          },
          {
            name: "Empty in index.html",
            async run() {
              const wanted = "Available amount and Envelope list are empty in index.html (JavaScript fills them)";
              let page;
              try {
                page = await QL.fetchOriginalPage();
              } catch (error) {
                return fail(wanted, "couldn't read index.html. Open the page with Live Server instead of double-clicking the file");
              }
              const amount = page.getElementById("available-amount");
              const list = page.getElementById("envelope-list");
              if (amount && amount.textContent.trim() !== "")
                return fail(wanted, 'index.html has "' + amount.textContent.trim() + '" typed inside the Available amount');
              if (list && list.children.length > 0)
                return fail(wanted, "index.html has " + list.children.length + " item(s) typed inside the Envelope list");
              return pass(wanted, "both are empty in the file");
            },
          },
          {
            name: "No duplicates when called twice",
            run() {
              const missing = needFunction("renderEnvelopes");
              if (missing) return missing;
              const envelopes = QL.getGlobal("envelopes");
              QL.getGlobal("renderEnvelopes")();
              const count = document.querySelectorAll("#envelope-list > li").length;
              const wanted = "after renderEnvelopes() runs again, still " + envelopes.length + " items";
              const got = count + " items";
              return count === envelopes.length ? pass(wanted, got) : fail(wanted, got);
            },
          },
        ],
      },
    ],
  });
})();
