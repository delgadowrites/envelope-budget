/*
  Quest data for the Envelope Budget app.
  Rebuilt 2026-12-07: one new concept per quest, each with a concept review,
  gotchas, "what you should see" and "test it yourself".

  Names the checks look for (they must match exactly):

  | Thing                                   | Name                                             |
  |-----------------------------------------|--------------------------------------------------|
  | Envelopes screen (<section>)            | id "envelopes-screen"                            |
  | Available amount (<p>)                  | id "available-amount"                            |
  | Envelope list (<ul>)                    | id "envelope-list"                               |
  | Add-envelope form (<form>)              | id "add-envelope-form"          (Chapter 2)      |
  | Envelope name box (<input>)             | id "envelope-name-input"        (Chapter 2)      |
  | Envelope message (<p>)                  | id "envelope-message"           (Chapter 2)      |
  | Rename button (<button>)                | class "rename-button"           (Chapter 2)      |
  | Delete button (<button>)                | class "delete-button"           (Chapter 2)      |
  | Sample envelopes (array)                | envelopes                                        |
  | Sample transactions (array)             | transactions                                     |
  | Cents → dollar text                     | formatCents(cents)                               |
  | Total of all amounts (practice)         | getTotalCents(transactions)                      |
  | Total money in (practice)               | getMoneyIn(transactions)                         |
  | Available balance                       | getAvailable(transactions)                       |
  | One envelope's balance                  | getEnvelopeBalance(targetEnvelopeId, transactions)|
  | Show everything on the page             | renderEnvelopes()                                |
  | Make a new envelope object              | createEnvelope(name)            (Chapter 2)      |
  | Does an envelope have transactions?     | hasTransactions(targetEnvelopeId, transactions)  (Chapter 2) |
*/
(function () {
  "use strict";

  const QL = window.QuestLog;
  const show = QL.show;
  const g = QL.getGlobal;

  // ================= Check helpers =================

  function pass(wanted, got) {
    return { pass: true, wanted, got };
  }

  function fail(wanted, got, note) {
    return { pass: false, wanted, got, note };
  }

  function needFunction(name) {
    if (typeof g(name) !== "function") {
      return fail(
        "a function named " + name + " in script.js",
        "no function named " + name + " (check the spelling and capital letters)"
      );
    }
    return null;
  }

  function needArray(name) {
    if (!Array.isArray(g(name))) {
      return fail("const " + name + " = an array in script.js", "no array named " + name + " yet");
    }
    return null;
  }

  // A short plain-words clue for common wrong results (never the fix)
  function noteFor(result) {
    if (result === undefined)
      return "undefined means no value came back. Check that return runs after the loop finishes, with the value you want.";
    if (typeof result === "number" && Number.isNaN(result))
      return "NaN means math was done with something that isn't a number. A misspelled property name gives undefined, and undefined + a number = NaN.";
    return null;
  }

  // Calls the learner's function and compares the result with the expected value.
  function expectCall(fnName, args, argsText, expected) {
    return function () {
      const missing = needFunction(fnName);
      if (missing) return missing;
      const result = g(fnName)(...args);
      return {
        pass: result === expected,
        called: fnName + "(" + argsText + ")",
        wanted: show(expected),
        got: show(result),
        note: result === expected ? null : noteFor(result),
      };
    };
  }

  // Checks that an element exists, has the right tag, and (optionally) sits inside another element
  function elementCheck(label, id, tag, insideId, insideLabel) {
    return function () {
      const wanted =
        label + " (<" + tag + '>) with id "' + id + '"' + (insideId ? " inside the " + insideLabel : "");
      const found = document.getElementById(id);
      if (!found) return fail(wanted, 'no element with id "' + id + '" on the page');
      if (found.tagName.toLowerCase() !== tag)
        return fail(wanted, 'id "' + id + '" is on a <' + found.tagName.toLowerCase() + "> instead");
      if (insideId && !found.closest("#" + insideId))
        return fail(wanted, "it's on the page, but not inside the " + insideLabel);
      return pass(wanted, "found it");
    };
  }

  // Runs an action (submit, click) and catches errors thrown by the learner's event code
  function catchErrors(action) {
    let message = null;
    const onError = (event) => {
      message = event.message;
    };
    window.addEventListener("error", onError);
    try {
      action();
    } catch (error) {
      message = error.message;
    } finally {
      window.removeEventListener("error", onError);
    }
    return message;
  }

  function errorResult(wanted, message) {
    return fail(wanted, "your code stopped with an error: " + message);
  }

  // Types a value into the Envelope name box and submits the Add-envelope form.
  // Returns whether the learner's code called event.preventDefault(), and any error.
  function submitAddForm(value) {
    const form = document.getElementById("add-envelope-form");
    const input = document.getElementById("envelope-name-input");
    if (!form || !input) return { missing: true };
    input.value = value;
    let prevented = null;
    const catcher = (event) => {
      prevented = event.defaultPrevented;
    };
    document.addEventListener("submit", catcher);
    const error = catchErrors(() => form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true })));
    document.removeEventListener("submit", catcher);
    return { prevented, error };
  }

  function messageText() {
    const message = document.getElementById("envelope-message");
    return message ? message.textContent.trim() : null;
  }

  // ----- Test envelopes the checks add and remove -----

  const TEST_ENVELOPE_ID = "env-ql-test";

  function addTestEnvelope(name) {
    const env = { id: TEST_ENVELOPE_ID, name: name || "QL Test", targetCents: null };
    g("envelopes").push(env);
    g("renderEnvelopes")();
    return env;
  }

  function itemFor(env) {
    const index = g("envelopes").indexOf(env);
    return document.querySelectorAll("#envelope-list > li")[index] || null;
  }

  // Removes everything the checks added (names starting with "QL ", test ids), then redraws the page
  function cleanUp() {
    const envelopes = g("envelopes");
    const transactions = g("transactions");
    if (Array.isArray(envelopes)) {
      for (let i = envelopes.length - 1; i >= 0; i--) {
        const env = envelopes[i];
        if (env && (env.id === TEST_ENVELOPE_ID || (typeof env.name === "string" && env.name.startsWith("QL "))))
          envelopes.splice(i, 1);
      }
    }
    if (Array.isArray(transactions)) {
      for (let i = transactions.length - 1; i >= 0; i--) {
        if (transactions[i] && transactions[i].id === "t-ql-test") transactions.splice(i, 1);
      }
    }
    try {
      if (typeof g("renderEnvelopes") === "function") g("renderEnvelopes")();
    } catch (error) {
      /* ignore */
    }
  }

  // Wraps a check so test data is always cleaned up afterwards
  function withCleanUp(run) {
    return function () {
      try {
        return run();
      } finally {
        cleanUp();
      }
    };
  }

  // Temporarily replaces prompt() so checks can "type" an answer
  function withPromptAnswer(answer, action) {
    const realPrompt = window.prompt;
    let asked = false;
    window.prompt = function () {
      asked = true;
      return answer;
    };
    try {
      const error = catchErrors(action);
      return { asked, error };
    } finally {
      window.prompt = realPrompt;
    }
  }

  // ================= Shared test data =================

  // The test list the checks use for the money functions (separate from your sample data)
  const TEST_TRANSACTIONS = [
    { id: "t-1", type: "money in", amountCents: 100000, description: "Paycheck", date: "2026-11-01" },
    { id: "t-2", type: "move", amountCents: 30000, description: "Fill A", date: "2026-11-01", fromEnvelopeId: null, toEnvelopeId: "env-a" },
    { id: "t-3", type: "purchase", amountCents: 4500, description: "Store", date: "2026-11-02", envelopeId: "env-a" },
    { id: "t-4", type: "move", amountCents: 5000, description: "A to B", date: "2026-11-03", fromEnvelopeId: "env-a", toEnvelopeId: "env-b" },
    { id: "t-5", type: "purchase", amountCents: 8000, description: "Overspend", date: "2026-11-04", envelopeId: "env-b" },
  ];

  const TEST_LIST_CODE = [
    "testList = [",
    '  { type: "money in", amountCents: 100000 },',
    '  { type: "move",     amountCents: 30000,',
    '    fromEnvelopeId: null, toEnvelopeId: "env-a" },',
    '  { type: "purchase", amountCents: 4500,',
    '    envelopeId: "env-a" },',
    '  { type: "move",     amountCents: 5000,',
    '    fromEnvelopeId: "env-a", toEnvelopeId: "env-b" },',
    '  { type: "purchase", amountCents: 8000,',
    '    envelopeId: "env-b" }',
    "]",
  ].join("\n");

  // Only money moved IN (no money out), for Envelope balance part 1
  const MOVES_IN_LIST = [
    { id: "t-1", type: "money in", amountCents: 100000, description: "Paycheck", date: "2026-11-01" },
    { id: "t-2", type: "move", amountCents: 30000, description: "Fill A", date: "2026-11-01", fromEnvelopeId: null, toEnvelopeId: "env-a" },
    { id: "t-3", type: "move", amountCents: 2000, description: "Fill B", date: "2026-11-01", fromEnvelopeId: null, toEnvelopeId: "env-b" },
    { id: "t-4", type: "move", amountCents: 1500, description: "C to A", date: "2026-11-02", fromEnvelopeId: "env-c", toEnvelopeId: "env-a" },
  ];

  const MOVES_IN_CODE = [
    "movesInList = [",
    '  { type: "money in", amountCents: 100000 },',
    '  { type: "move", amountCents: 30000,',
    '    fromEnvelopeId: null, toEnvelopeId: "env-a" },',
    '  { type: "move", amountCents: 2000,',
    '    fromEnvelopeId: null, toEnvelopeId: "env-b" },',
    '  { type: "move", amountCents: 1500,',
    '    fromEnvelopeId: "env-c", toEnvelopeId: "env-a" }',
    "]",
  ].join("\n");

  const TWO_DEPOSITS = [
    { id: "a", type: "money in", amountCents: 1000, description: "Gift", date: "2026-11-01" },
    { id: "b", type: "money in", amountCents: 2550, description: "Refund", date: "2026-11-02" },
    { id: "c", type: "move", amountCents: 500, description: "Fill", date: "2026-11-03", fromEnvelopeId: null, toEnvelopeId: "env-a" },
  ];
  const TWO_DEPOSITS_TEXT = "[money in 1000, money in 2550, move 500 from Available]";

  const MDN = {
    section: { label: "<section>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/section" },
    script: { label: "<script>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/script" },
    arrays: { label: "Arrays", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Arrays" },
    objects: { label: "Working with objects", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects" },
    nullValue: { label: "null", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/null" },
    functions: { label: "Functions", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions" },
    toLocaleString: {
      label: "Number.toLocaleString()",
      url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toLocaleString",
    },
    forOf: { label: "for...of", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of" },
    ifElse: { label: "if...else", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else" },
    and: { label: "Logical AND (&&)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Logical_AND" },
    getElementById: { label: "getElementById()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/getElementById" },
    textContent: { label: "textContent", url: "https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent" },
    createElement: { label: "createElement()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Document/createElement" },
    append: { label: "Element.append()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/append" },
    replaceChildren: { label: "replaceChildren()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Element/replaceChildren" },
    form: { label: "<form>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form" },
    input: { label: "<input>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input" },
    label: { label: "<label>", url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/label" },
    addEventListener: { label: "addEventListener()", url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener" },
    preventDefault: { label: "preventDefault()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault" },
    value: { label: "input value", url: "https://developer.mozilla.org/en-US/docs/Web/API/HTMLInputElement/value" },
    randomUUID: { label: "crypto.randomUUID()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/randomUUID" },
    push: { label: "Array.push()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/push" },
    trim: { label: "String.trim()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim" },
    prompt: { label: "prompt()", url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/prompt" },
    indexOf: { label: "Array.indexOf()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/indexOf" },
    splice: { label: "Array.splice()", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/splice" },
    returnStatement: { label: "return", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/return" },
  };

  // =====================================================================
  // CHAPTER 1: Display
  // =====================================================================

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
          "index.html has the empty spots that JavaScript fills in later: one for the Available amount and an empty list for the envelopes. script.js is connected to the page.",
        conceptReview: [
          {
            name: "id and <script src>",
            text: "An id is a name you give ONE element so JavaScript can find it later. <script src=\"...\"> loads a JavaScript file. Script tags at the bottom of <body> run after the elements above them exist.",
            rows: [
              ['<p id="greeting"></p>', 'an empty paragraph JavaScript can find by the id "greeting"'],
              ['<script src="app.js"></script>', "loads and runs app.js"],
            ],
          },
        ],
        acceptance: [
          'Inside <body>: an Envelopes screen (<section>) with id "envelopes-screen"',
          'Inside the Envelopes screen: an Available amount (<p>) with id "available-amount". Leave it empty',
          'Inside the Envelopes screen, below it: an Envelope list (<ul>) with id "envelope-list". Leave it empty',
          "At the very bottom of <body>, these 2 tags, in this order (see the example)",
        ],
        example: {
          label: "Bottom of <body>",
          code: '<script src="script.js"></script>\n<script src="quest-log/quest-log.js"></script>',
        },
        gotchas: [
          'ids use hyphens, never spaces: "available-amount", not "available amount"',
          "Don't add type=\"module\" to the script.js tag",
          "Open the page with Live Server (right-click index.html → Open with Live Server), not by double-clicking the file",
        ],
        youShouldSee: "A blank page (the spots are empty) with the Quest Log on top.",
        testYourself: "Firefox DevTools → Inspector:\nyou can find the <section>, <p> and <ul>\nwith their ids.",
        mdn: [MDN.section, MDN.script],
        checks: [
          { name: "Envelopes screen", run: elementCheck("an Envelopes screen", "envelopes-screen", "section") },
          {
            name: "Available amount",
            run: elementCheck("an Available amount", "available-amount", "p", "envelopes-screen", "Envelopes screen"),
          },
          {
            name: "Envelope list",
            run: elementCheck("an Envelope list", "envelope-list", "ul", "envelopes-screen", "Envelopes screen"),
          },
          {
            name: "script.js connected",
            run() {
              const wanted = '<script src="script.js"> without type="module", above the Quest Log tag';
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
        title: "Envelope sample data",
        zone: "Think",
        ticket:
          "script.js holds a list of envelopes as sample data. It's not your real money yet; it gives the next quests something to work with.",
        conceptReview: [
          {
            name: "an array of objects",
            text: "An array holds a list of values in order, inside [ ]. An object holds named values, called properties, inside { }. An array of objects is a list where every item has the same properties.",
            rows: [
              ['const books = [\n  { title: "Dune", pages: 412 },\n  { title: "Emma", pages: 474 }\n];', "an array of 2 book objects"],
              ["books.length", "2"],
              ["books[0].title", '"Dune" (index 0 = the first item)'],
            ],
          },
        ],
        acceptance: [
          "In script.js, create const envelopes = an array ([ ])",
          "Put at least 3 envelope objects in it",
          'Each envelope object has exactly these 3 properties: id (text that starts with "env-", e.g. "env-rent"), name (text, e.g. "Rent"), targetCents (a whole number of cents, e.g. 150000 for $1,500.00, OR null for no target)',
          "Every id is different",
        ],
        example: {
          label: "One envelope object (use your own values)",
          code: '{ id: "env-gas", name: "Gas", targetCents: 20000 }',
        },
        gotchas: [
          "Put a comma between objects, and between properties",
          "Text goes in quotes; numbers and null don't",
          "targetCents is in cents: $1,500.00 → 150000, $80.00 → 8000",
        ],
        youShouldSee: "Nothing new on the page yet. The data only lives in script.js for now.",
        testYourself: "console.log(envelopes);\nconsole.log(envelopes.length);\nconsole.log(envelopes[0].name);",
        mdn: [MDN.arrays, MDN.objects],
        checks: [
          {
            name: "envelopes array",
            run() {
              const wanted = "const envelopes = an array with at least 3 items";
              const envelopes = g("envelopes");
              if (envelopes === undefined) return fail(wanted, "no envelopes in script.js (check the spelling)");
              if (!Array.isArray(envelopes)) return fail(wanted, "envelopes is a " + typeof envelopes + ", not an array");
              if (envelopes.length < 3) return fail(wanted, "envelopes has " + envelopes.length + " item(s)");
              return pass(wanted, "envelopes has " + envelopes.length + " items");
            },
          },
          {
            name: "Envelope properties",
            run() {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const wanted = 'every envelope has id (text starting "env-"), name (text), targetCents (whole number or null)';
              const envelopes = g("envelopes");
              for (let i = 0; i < envelopes.length; i++) {
                const env = envelopes[i];
                const where = "envelope at index " + i;
                if (!env || typeof env !== "object") return fail(wanted, where + " isn't an object");
                if (typeof env.id !== "string" || !env.id.startsWith("env-"))
                  return fail(wanted, where + " has id " + show(env.id));
                if (typeof env.name !== "string") return fail(wanted, where + " has name " + show(env.name));
                if (!(env.targetCents === null || Number.isInteger(env.targetCents)))
                  return fail(wanted, where + " has targetCents " + show(env.targetCents));
              }
              return pass(wanted, "all " + envelopes.length + " envelopes have the right properties");
            },
          },
          {
            name: "Different ids",
            run() {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const ids = g("envelopes").map((env) => env && env.id);
              const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
              const wanted = "every envelope id is different";
              return repeated ? fail(wanted, show(repeated) + " is used more than once") : pass(wanted, "all different");
            },
          },
        ],
      },

      // ----- 1-3 -----
      {
        id: "1-3",
        title: "Transaction sample data",
        zone: "Think",
        ticket:
          "script.js holds a list of transactions: money coming in, money moved between places, and money spent. Every balance in the app is calculated from this list.",
        conceptReview: [
          {
            name: "extra properties, and null",
            text: "Objects in the same array share most properties, and some objects have extra properties only they need. null is a value that means \"nothing here, on purpose\". It's written without quotes.",
            rows: [
              ['{ type: "walk", minutes: 20 }', "a walk: no extra property"],
              ['{ type: "bus", minutes: 30, route: "R4" }', "a bus trip has an extra property: route"],
              ['{ type: "bus", minutes: 10, route: null }', "route is empty on purpose"],
            ],
          },
        ],
        acceptance: [
          "In script.js, below envelopes, create const transactions = an array",
          'Every transaction object has: id (text starting "t-", e.g. "t-1", all different), type (exactly "money in", "move" or "purchase"), amountCents (whole number above 0), description (text), date (text like "2026-12-07")',
          'Include at least one transaction of each type: "money in", "move", "purchase"',
          'A "purchase" also has envelopeId: the id of the envelope the money was spent from. It must match an id in envelopes',
          'A "move" also has fromEnvelopeId (where the money leaves) and toEnvelopeId (where it arrives). Each one is an envelope id from envelopes, OR null, which means Available',
          'At least one "move" has fromEnvelopeId: null (money moved out of Available into an envelope)',
        ],
        example: {
          label: "One of each type (use your own envelope ids)",
          code: [
            '{ id: "t-1", type: "money in", amountCents: 250000,',
            '  description: "Paycheck", date: "2026-12-01" }',
            "",
            '{ id: "t-2", type: "move", amountCents: 20000,',
            '  description: "Fill Gas", date: "2026-12-01",',
            '  fromEnvelopeId: null, toEnvelopeId: "env-gas" }',
            "",
            '{ id: "t-3", type: "purchase", amountCents: 4500,',
            '  description: "Shell", date: "2026-12-02",',
            '  envelopeId: "env-gas" }',
          ].join("\n"),
        },
        gotchas: [
          'type must match exactly: "money in" is lowercase with a space',
          'null has no quotes. "null" in quotes is text, not null',
          "Envelope ids must match envelopes exactly (same spelling and hyphens)",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(transactions.length);\nconsole.log(transactions[1].type);",
        mdn: [MDN.objects, MDN.nullValue],
        checks: [
          {
            name: "transactions array",
            run() {
              const wanted = 'const transactions = an array with at least one "money in", one "move" and one "purchase"';
              const transactions = g("transactions");
              if (transactions === undefined) return fail(wanted, "no transactions in script.js (check the spelling)");
              if (!Array.isArray(transactions))
                return fail(wanted, "transactions is a " + typeof transactions + ", not an array");
              const missingTypes = ["money in", "move", "purchase"].filter(
                (type) => !transactions.some((t) => t && t.type === type)
              );
              if (missingTypes.length) return fail(wanted, "no transaction with type " + missingTypes.map(show).join(", "));
              return pass(wanted, "transactions has all 3 types");
            },
          },
          {
            name: "Transaction properties",
            run() {
              const missing = needArray("transactions");
              if (missing) return missing;
              const wanted = 'every transaction has id (text starting "t-"), type, amountCents (whole number above 0), description, date';
              const transactions = g("transactions");
              for (let i = 0; i < transactions.length; i++) {
                const t = transactions[i];
                const where = "transaction at index " + i;
                if (!t || typeof t !== "object") return fail(wanted, where + " isn't an object");
                if (typeof t.id !== "string" || !t.id.startsWith("t-")) return fail(wanted, where + " has id " + show(t.id));
                if (!["money in", "move", "purchase"].includes(t.type)) return fail(wanted, where + " has type " + show(t.type));
                if (!Number.isInteger(t.amountCents) || t.amountCents <= 0)
                  return fail(wanted, where + " has amountCents " + show(t.amountCents));
                if (typeof t.description !== "string") return fail(wanted, where + " has description " + show(t.description));
                if (typeof t.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(t.date))
                  return fail(wanted, where + " has date " + show(t.date));
              }
              const ids = transactions.map((t) => t.id);
              const repeated = ids.find((id, index) => ids.indexOf(id) !== index);
              if (repeated) return fail(wanted, show(repeated) + " is used more than once");
              return pass(wanted, "all " + transactions.length + " transactions have the right properties");
            },
          },
          {
            name: "Envelope links",
            run() {
              const missing = needArray("envelopes") || needArray("transactions");
              if (missing) return missing;
              const wanted =
                "every purchase's envelopeId, and every move's fromEnvelopeId / toEnvelopeId, is an envelope id (or null, for moves); at least one move from Available";
              const ids = g("envelopes").map((env) => env && env.id);
              const transactions = g("transactions");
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

      // ----- 1-4 -----
      {
        id: "1-4",
        title: "Cents to dollars",
        zone: "Think",
        ticket:
          "Amounts are saved in cents, but people read dollars. formatCents(cents) turns a number of cents into dollar text for the screen.",
        conceptReview: [
          {
            name: "return, and currency text",
            text: "return sends a value back to whoever called the function. console.log only prints; it doesn't send anything back. toLocaleString turns a number into money text with $ and commas.",
            rows: [
              ["function double(number) {\n  return number * 2;\n}\ndouble(4)", "8"],
              ['(1234.5).toLocaleString("en-US",\n  { style: "currency", currency: "USD" })', '"$1,234.50"'],
              ['(-3).toLocaleString("en-US",\n  { style: "currency", currency: "USD" })', '"-$3.00"'],
            ],
          },
        ],
        acceptance: [
          "Create function formatCents(cents). cents = a number of cents, e.g. 1250",
          "Divide cents by 100 to get dollars (1250 → 12.5)",
          'Turn the dollars into currency text with toLocaleString("en-US", { style: "currency", currency: "USD" })',
          "return that text",
          'Results: formatCents(1250) → "$12.50" · formatCents(0) → "$0.00" · formatCents(5) → "$0.05" · formatCents(123456) → "$1,234.56" · formatCents(-500) → "-$5.00"',
        ],
        gotchas: [
          "return the text. Check quest reads what the function returns, not what it prints",
          "Divide by 100 BEFORE formatting, or 1250 becomes \"$1,250.00\"",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: 'console.log(formatCents(1250));   // "$12.50"\nconsole.log(formatCents(-500));   // "-$5.00"',
        mdn: [MDN.functions, MDN.toLocaleString],
        checks: [
          { name: "Regular amount", run: expectCall("formatCents", [1250], "1250", "$12.50") },
          { name: "Zero", run: expectCall("formatCents", [0], "0", "$0.00") },
          { name: "Under one dollar", run: expectCall("formatCents", [5], "5", "$0.05") },
          { name: "Thousands comma", run: expectCall("formatCents", [123456], "123456", "$1,234.56") },
          { name: "Negative amount", run: expectCall("formatCents", [-500], "-500", "-$5.00") },
        ],
      },

      // ----- 1-5 -----
      {
        id: "1-5",
        title: "Loop with a running total",
        zone: "Think",
        ticket:
          "Practice step: getTotalCents(transactions) adds up the amountCents of EVERY transaction in a list. The app won't use this function; it's the loop-and-total pattern the next 4 quests build on.",
        conceptReview: [
          {
            name: "for...of with a running total",
            text: "A for...of loop runs its code once for each item in an array. The loop variable holds the current item on each pass. To add things up: create a total with let BEFORE the loop, add to it INSIDE the loop, return it AFTER the loop.",
            rows: [
              [
                "const scores = [\n  { points: 3 },\n  { points: 5 }\n];\nlet total = 0;\nfor (let score of scores) {\n  total += score.points;\n}",
                "total is 8 (0 + 3 + 5)",
              ],
              ["scores", "the whole array (plural)"],
              ["score", "ONE object, a new one on each pass (singular)"],
            ],
          },
        ],
        acceptance: [
          "Create function getTotalCents(transactions). transactions = the list of transaction objects to add up",
          "Before the loop: let total = 0 (you can choose the variable's name)",
          "Loop through the transactions parameter with for...of",
          "Inside the loop: add the current transaction's amountCents to the total",
          "After the loop: return the total",
        ],
        example: {
          label: "Example: getTotalCents(testList), step by step",
          code: [
            TEST_LIST_CODE,
            "",
            "total starts at 0",
            "1) + 100000 → 100000",
            "2) + 30000  → 130000",
            "3) + 4500   → 134500",
            "4) + 5000   → 139500",
            "5) + 8000   → 147500",
            "returns 147500",
          ].join("\n"),
        },
        gotchas: [
          "const can't be reassigned, and += reassigns. Use let for the total",
          "transaction.amountCents (one object), not transactions.amountCents (the array has no amountCents, so you'd get undefined)",
          "return goes AFTER the loop's closing }. A return inside the loop ends the whole function on the first pass",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(getTotalCents(transactions));\n// = all your amountCents added together",
        mdn: [MDN.forOf],
        checks: [
          { name: "Test list", run: expectCall("getTotalCents", [TEST_TRANSACTIONS], "testList", 147500) },
          {
            name: "Two small amounts",
            run: expectCall("getTotalCents", [TWO_DEPOSITS], TWO_DEPOSITS_TEXT, 4050),
          },
          { name: "Empty list", run: expectCall("getTotalCents", [[]], "[]", 0) },
        ],
      },

      // ----- 1-6 -----
      {
        id: "1-6",
        title: "Add up only money in",
        zone: "Think",
        ticket:
          'Practice step: getMoneyIn(transactions) adds up the amountCents of only the transactions whose type is "money in". Same loop as Quest 1-5, plus one if.',
        conceptReview: [
          {
            name: "if inside a loop",
            text: "An if inside the loop decides, for each item, whether to run some code. When the condition is false, nothing happens for that item, and the loop moves on to the next one by itself.",
            rows: [
              [
                'const scores = [\n  { team: "red", points: 3 },\n  { team: "blue", points: 5 },\n  { team: "red", points: 2 }\n];\nlet total = 0;\nfor (let score of scores) {\n  if (score.team === "red") {\n    total += score.points;\n  }\n}',
                "total is 5 (only red: 3 + 2)",
              ],
            ],
          },
        ],
        acceptance: [
          "Create function getMoneyIn(transactions)",
          "Same start as Quest 1-5: let total = 0, then a for...of loop through transactions",
          'Inside the loop: if the current transaction\'s type === "money in", add its amountCents to the total',
          "Every other type: no code needed. The loop moves on by itself",
          "After the loop: return the total",
        ],
        gotchas: [
          '=== compares; = assigns. Use === in the if',
          '"money in" must match exactly: lowercase, with a space',
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(getMoneyIn(transactions));\n// = only your money in amounts added",
        mdn: [MDN.ifElse],
        checks: [
          { name: "Test list", run: expectCall("getMoneyIn", [TEST_TRANSACTIONS], "testList", 100000) },
          { name: "Two deposits and one move", run: expectCall("getMoneyIn", [TWO_DEPOSITS], TWO_DEPOSITS_TEXT, 3550) },
          { name: "Empty list", run: expectCall("getMoneyIn", [[]], "[]", 0) },
        ],
      },

      // ----- 1-7 -----
      {
        id: "1-7",
        title: "Available",
        zone: "Think",
        ticket:
          "Available = money that came in but hasn't been moved into an envelope yet. getAvailable(transactions) is getMoneyIn plus one more row: subtract money moved out of Available.",
        conceptReview: [
          {
            name: "else if, and &&",
            text: "else if adds a second row that's checked only when the first row didn't match. && means AND: the condition is true only when BOTH sides are true.",
            rows: [
              [
                'if (score.team === "red") {\n  total += score.points;\n} else if (score.team === "blue" && score.penalty === true) {\n  total -= score.points;\n}',
                "red → add · blue with a penalty → subtract · anything else → no change",
              ],
              ["true && true", "true"],
              ["true && false", "false"],
            ],
          },
        ],
        acceptance: [
          "Create function getAvailable(transactions). Start it like getMoneyIn: let, then for...of",
          'Row 1 (if): the transaction\'s type === "money in" → ADD its amountCents',
          'Row 2 (else if): the transaction\'s type === "move" AND its fromEnvelopeId === null → SUBTRACT its amountCents (money moved out of Available into an envelope)',
          'Anything else ("purchase", or a move between two envelopes): no code needed',
          "After the loop: return the total",
        ],
        example: {
          label: "Example: getAvailable(testList), step by step",
          code: [
            TEST_LIST_CODE,
            "",
            "available starts at 0",
            '1) "money in" 100000      → Row 1, add      → 100000',
            '2) "move" 30000, from null → Row 2, subtract → 70000',
            '3) "purchase" 4500         → no row          → 70000',
            '4) "move" 5000, from env-a → no row          → 70000',
            '5) "purchase" 8000         → no row          → 70000',
            "returns 70000",
          ].join("\n"),
        },
        gotchas: [
          "null has no quotes: fromEnvelopeId === null",
          "Don't write a row with return for \"no change\". return ends the whole function right away",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(getAvailable(transactions));\n// = your money in − what you moved out of Available",
        mdn: [MDN.ifElse, MDN.and],
        checks: [
          { name: "Test list", run: expectCall("getAvailable", [TEST_TRANSACTIONS], "testList", 70000) },
          { name: "Two deposits and one move", run: expectCall("getAvailable", [TWO_DEPOSITS], TWO_DEPOSITS_TEXT, 3050) },
          { name: "Empty list", run: expectCall("getAvailable", [[]], "[]", 0) },
        ],
      },

      // ----- 1-8 -----
      {
        id: "1-8",
        title: "Envelope balance, part 1: money moved in",
        zone: "Think",
        ticket:
          "getEnvelopeBalance(targetEnvelopeId, transactions) will return ONE envelope's balance. Part 1 handles only money moved INTO that envelope. Part 2 (next quest) handles money going out.",
        conceptReview: [
          {
            name: "comparing with a parameter",
            text: "A parameter is a name for a value the caller passes in. Comparing with a parameter (instead of fixed text like \"red\") lets the same function work for any team, or any envelope.",
            rows: [
              [
                "function getTeamPoints(teamName, scores) {\n  let total = 0;\n  for (let score of scores) {\n    if (score.team === teamName) {\n      total += score.points;\n    }\n  }\n  return total;\n}",
                "",
              ],
              ['getTeamPoints("red", scores)', "5 (only red)"],
              ['getTeamPoints("blue", scores)', "5 (only blue)"],
            ],
          },
        ],
        acceptance: [
          'Create function getEnvelopeBalance(targetEnvelopeId, transactions). targetEnvelopeId = the id of the envelope you want the balance of, e.g. "env-rent"',
          "let balance = 0, then for...of through transactions",
          'Row 1 (if): the transaction\'s type === "move" AND its toEnvelopeId === targetEnvelopeId → ADD its amountCents',
          "After the loop: return the balance",
        ],
        example: {
          label: 'Example: getEnvelopeBalance("env-a", movesInList)',
          code: [
            MOVES_IN_CODE,
            "",
            "balance starts at 0",
            '1) "money in"                   → no row → 0',
            '2) "move" 30000 to "env-a"      → Row 1  → 30000',
            '3) "move" 2000 to "env-b"       → no row → 30000',
            '4) "move" 1500 to "env-a"       → Row 1  → 31500',
            "returns 31500",
          ].join("\n"),
        },
        gotchas: [
          "A purchase object also has a property called envelopeId. That's why the parameter is called targetEnvelopeId: to keep the two apart",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: 'console.log(getEnvelopeBalance("env-rent", transactions));\n// use one of YOUR envelope ids\n// = money moved into that envelope',
        mdn: [MDN.functions],
        checks: [
          {
            name: "Two moves into env-a",
            run: expectCall("getEnvelopeBalance", ["env-a", MOVES_IN_LIST], '"env-a", movesInList', 31500),
          },
          {
            name: "One move into env-b",
            run: expectCall("getEnvelopeBalance", ["env-b", MOVES_IN_LIST], '"env-b", movesInList', 2000),
          },
          {
            name: "Envelope with no moves",
            run: expectCall("getEnvelopeBalance", ["env-d", MOVES_IN_LIST], '"env-d", movesInList', 0),
          },
          { name: "Empty list", run: expectCall("getEnvelopeBalance", ["env-a", []], '"env-a", []', 0) },
        ],
      },

      // ----- 1-9 -----
      {
        id: "1-9",
        title: "Envelope balance, part 2: money out",
        zone: "Think",
        ticket:
          "Add 2 more rows to getEnvelopeBalance: money moved OUT of the envelope, and money SPENT from it. Then it returns the full balance.",
        conceptReview: [
          {
            name: "a chain of else if rows",
            text: "JavaScript checks the rows from top to bottom and runs ONLY the first one that matches. If no row matches, nothing runs, and the loop moves on to the next item.",
            rows: [
              ['if (n > 10) {\n  label = "big";\n} else if (n > 5) {\n  label = "medium";\n}', ""],
              ["n is 12", 'label = "big" (stops at the first match)'],
              ["n is 7", 'label = "medium"'],
              ["n is 2", "no row matches: label doesn't change"],
            ],
          },
        ],
        acceptance: [
          "Keep Row 1 from part 1",
          'Row 2 (else if): the transaction\'s type === "move" AND its fromEnvelopeId === targetEnvelopeId → SUBTRACT its amountCents (money moved OUT of this envelope)',
          'Row 3 (else if): the transaction\'s type === "purchase" AND its envelopeId === targetEnvelopeId → SUBTRACT its amountCents (money SPENT from this envelope)',
          "Anything else: no code needed",
        ],
        example: {
          label: 'Example: getEnvelopeBalance("env-a", testList)',
          code: [
            TEST_LIST_CODE,
            "",
            "balance starts at 0",
            '1) "money in"                → no row → 0',
            '2) "move" 30000 to env-a     → Row 1  → 30000',
            '3) "purchase" 4500 env-a     → Row 3  → 25500',
            '4) "move" 5000 from env-a    → Row 2  → 20500',
            '5) "purchase" 8000 env-b     → no row → 20500',
            "returns 20500",
          ].join("\n"),
        },
        gotchas: [
          "transaction.envelopeId is the purchase's property; targetEnvelopeId is your parameter. Row 3 compares the two",
          "No return inside the loop: you need to look at EVERY transaction before you know the balance",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: 'console.log(getEnvelopeBalance("env-rent", transactions));\n// moved in − moved out − spent',
        mdn: [MDN.ifElse],
        checks: [
          {
            name: "Moved in, spent, moved out",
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
          { name: "Empty list", run: expectCall("getEnvelopeBalance", ["env-a", []], '"env-a", []', 0) },
        ],
      },

      // ----- 1-10 -----
      {
        id: "1-10",
        title: "Show Available on the page",
        zone: "Think",
        ticket:
          "First time JavaScript changes the page. renderEnvelopes() puts your Available amount, in dollars, into the Available amount spot.",
        conceptReview: [
          {
            name: "getElementById and textContent",
            text: "document.getElementById finds the element with that id. Setting its textContent puts text inside that element on the page.",
            rows: [
              ['document.getElementById("greeting")', 'the element with id "greeting"'],
              ['document.getElementById("greeting").textContent = "Hi!";', "the page now shows Hi! in that element"],
              ["function sayHi() { ... }", "defines the function (nothing runs yet)"],
              ["sayHi();", "calls it: now the code inside runs"],
            ],
          },
        ],
        acceptance: [
          "Create function renderEnvelopes() (no parameters)",
          'Inside it: set the textContent of the element with id "available-amount" to formatCents(getAvailable(transactions))',
          "That line runs getAvailable first (cents), then formatCents turns the cents into dollar text",
          "At the very bottom of script.js, OUTSIDE the function: renderEnvelopes();",
        ],
        gotchas: [
          "No const in front of document.getElementById(...).textContent = ... (you're changing an element, not creating a variable)",
          '"available-amount" with a hyphen, exactly like the id in index.html',
          "Defining a function doesn't run it. The renderEnvelopes(); call at the bottom does",
        ],
        youShouldSee: "Your Available amount in dollars at the top of the page, e.g. $3,800.00.",
        testYourself: "console.log(formatCents(getAvailable(transactions)));\n// should match what the page shows",
        mdn: [MDN.getElementById, MDN.textContent],
        checks: [
          {
            name: "Available amount shown",
            run() {
              const missing = needFunction("renderEnvelopes") || needFunction("getAvailable") || needFunction("formatCents");
              if (missing) return missing;
              const box = document.getElementById("available-amount");
              if (!box) return fail('an element with id "available-amount"', "none on the page");
              const expected = g("formatCents")(g("getAvailable")(g("transactions")));
              const shown = box.textContent.trim();
              const result = { called: "Available amount on the page", wanted: show(expected), got: show(shown) };
              if (shown === "")
                return { ...result, pass: false, note: "Empty means renderEnvelopes() didn't run, or didn't set textContent. Check the call at the bottom of script.js." };
              return { ...result, pass: shown.includes(expected) };
            },
          },
        ],
      },

      // ----- 1-11 -----
      {
        id: "1-11",
        title: "One item per envelope (names)",
        zone: "Think",
        ticket:
          "renderEnvelopes() also fills the Envelope list: one item (<li>) per envelope, showing its name. Balances come in the next quest.",
        conceptReview: [
          {
            name: "createElement and append",
            text: "document.createElement makes a new element (not on the page yet). append puts it inside another element, at the end. Inside a for...of loop, this makes one element per item.",
            rows: [
              ['const item = document.createElement("li");', "a new, empty <li> (not on the page yet)"],
              ['item.textContent = "Milk";', "<li>Milk</li>"],
              ["list.append(item);", "the <li> appears at the end of list"],
            ],
          },
        ],
        acceptance: [
          "Inside renderEnvelopes, below the Available line:",
          'Find the Envelope list (id "envelope-list") and store it in a const (e.g. list)',
          "for...of through envelopes (e.g. for (let envelope of envelopes))",
          "Inside the loop: create an <li>, set its textContent to the current envelope's name, append it to the list",
        ],
        gotchas: [
          'getElementById("envelope-list") takes the id alone. querySelector needs a # in front: querySelector("#envelope-list")',
          "Create the <li> INSIDE the loop, so each pass makes a new one",
          "envelope.name (one object), not envelopes (the whole array shows as [object Object],[object Object]...)",
        ],
        youShouldSee: "One item per envelope with its name, e.g.\n• rent\n• food\n• travel",
        testYourself: 'Firefox DevTools → Inspector:\n<ul id="envelope-list"> has one <li> per envelope.',
        mdn: [MDN.createElement, MDN.append],
        checks: [
          {
            name: "One item per envelope",
            run() {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const list = document.getElementById("envelope-list");
              if (!list) return fail('an element with id "envelope-list"', "none on the page");
              const count = list.querySelectorAll(":scope > li").length;
              const wanted = g("envelopes").length + " items (<li>)";
              return count === g("envelopes").length ? pass(wanted, count + " items") : fail(wanted, count + " items");
            },
          },
          {
            name: "Names in order",
            run() {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const envelopes = g("envelopes");
              const items = document.querySelectorAll("#envelope-list > li");
              for (let i = 0; i < envelopes.length; i++) {
                const text = items[i] ? items[i].textContent.trim() : "(no item)";
                if (!text.includes(envelopes[i].name))
                  return {
                    pass: false,
                    called: "item " + (i + 1),
                    wanted: "includes " + show(envelopes[i].name),
                    got: show(text),
                  };
              }
              return pass("each item shows its envelope's name, in order", "all " + envelopes.length + " match");
            },
          },
        ],
      },

      // ----- 1-12 -----
      {
        id: "1-12",
        title: "Add each envelope's balance",
        zone: "Think",
        ticket: "Each item shows the envelope's name AND its balance in dollars, e.g. \"Gas $20.00\".",
        conceptReview: [
          {
            name: "joining text, and a call inside a call",
            text: "+ joins pieces of text into one. When a function call is inside another call's ( ), the inner one runs first and its result goes into the outer one.",
            rows: [
              ['"Gas" + " " + "$20.00"', '"Gas $20.00"'],
              ['getEnvelopeBalance("env-gas", transactions)', "2000 (cents)"],
              ['formatCents(getEnvelopeBalance("env-gas", transactions))', '"$20.00" (inner first, then outer)'],
            ],
          },
        ],
        acceptance: [
          "Inside the loop, ABOVE the textContent line: create a const for the balance text (you choose the name)",
          "Its value: formatCents(getEnvelopeBalance(the current envelope's id, transactions))",
          'Change the textContent to: the envelope\'s name + " " + your balance-text const',
        ],
        gotchas: [
          "The current envelope's id is envelope.id (dot notation on the loop variable)",
          "Check the spelling of transactions: a typo gives a ReferenceError in the Console",
        ],
        youShouldSee: "Each item shows name and balance, e.g.\n• rent $0.00\n• food $0.00\n• travel -$1.50",
        testYourself: 'console.log(formatCents(getEnvelopeBalance("env-rent", transactions)));\n// should match the rent item on the page',
        mdn: [MDN.textContent],
        checks: [
          {
            name: "Names and balances",
            run() {
              const missing = needArray("envelopes") || needFunction("getEnvelopeBalance") || needFunction("formatCents");
              if (missing) return missing;
              const envelopes = g("envelopes");
              const items = document.querySelectorAll("#envelope-list > li");
              for (let i = 0; i < envelopes.length; i++) {
                const env = envelopes[i];
                const balance = g("formatCents")(g("getEnvelopeBalance")(env.id, g("transactions")));
                const text = items[i] ? items[i].textContent.trim() : "(no item)";
                if (!text.includes(env.name) || !text.includes(balance))
                  return {
                    pass: false,
                    called: "item " + (i + 1),
                    wanted: "includes " + show(env.name) + " and " + show(balance),
                    got: show(text),
                  };
              }
              return pass("each item shows its envelope's name and balance", "all " + envelopes.length + " match");
            },
          },
        ],
      },

      // ----- 1-13 -----
      {
        id: "1-13",
        title: "No duplicates",
        zone: "Think",
        ticket:
          "Later, renderEnvelopes() runs again every time something changes. Each run adds new items, so the list has to be emptied first, or items pile up.",
        conceptReview: [
          {
            name: "replaceChildren()",
            text: "Calling replaceChildren() with nothing inside the ( ) removes everything inside an element. Empty the list once, BEFORE the loop adds the new items.",
            rows: [
              ["list.replaceChildren();", "list is now empty"],
              ["renderEnvelopes(); renderEnvelopes();", "without emptying: every item shows twice"],
            ],
          },
        ],
        acceptance: [
          "In renderEnvelopes: right after you find the list, and BEFORE the loop, call replaceChildren() on it",
          "In index.html, keep the Available amount and Envelope list empty (nothing typed between their tags). JavaScript fills them",
        ],
        gotchas: ["Put replaceChildren() ABOVE the loop. Inside the loop, it would delete each item right after adding it"],
        youShouldSee: "The page looks the same as before. The difference shows when renderEnvelopes() runs twice.",
        testYourself: "In the Console, type renderEnvelopes() and press Enter, twice.\nThe list should still show one item per envelope.",
        mdn: [MDN.replaceChildren],
        checks: [
          {
            name: "No duplicates when called twice",
            run() {
              const missing = needFunction("renderEnvelopes") || needArray("envelopes");
              if (missing) return missing;
              g("renderEnvelopes")();
              g("renderEnvelopes")();
              const count = document.querySelectorAll("#envelope-list > li").length;
              return {
                pass: count === g("envelopes").length,
                called: "renderEnvelopes(); renderEnvelopes();",
                wanted: g("envelopes").length + " items",
                got: count + " items",
              };
            },
          },
          {
            name: "Empty in index.html",
            async run() {
              const wanted = "Available amount and Envelope list are empty in index.html";
              let page;
              try {
                page = await QL.fetchOriginalPage();
              } catch (error) {
                return fail(wanted, "couldn't read index.html", "Open the page with Live Server instead of double-clicking the file.");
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
        ],
      },
    ],
  });

  // =====================================================================
  // CHAPTER 2: Envelopes (add, rename, delete)
  // Nothing is saved yet: a reload brings back your sample data. Saving is Chapter 3.
  // =====================================================================

  const CH2_NOTE = "Changes disappear when you reload the page. That's expected: saving comes in Chapter 3.";

  QL.addChapter({
    number: 2,
    title: "Envelopes",
    quests: [
      // ----- 2-1 -----
      {
        id: "2-1",
        title: "Add-envelope form",
        zone: "Copy",
        ticket:
          "The Envelopes screen gets a small form: a text box for an envelope name and an Add envelope button, plus an empty spot for messages.",
        conceptReview: [
          {
            name: "form, label, input, submit button",
            text: "A <form> groups a text box and a button. A <label> names the box; its for attribute must match the box's id. A <button type=\"submit\"> inside the form submits it, and so does pressing Enter in the box.",
            rows: [
              ['<label for="city-input">City</label>\n<input id="city-input" type="text">', "a text box with a label; clicking the label puts the cursor in the box"],
              ['<button type="submit">Save</button>', "inside a <form>: clicking it submits the form"],
            ],
          },
        ],
        acceptance: [
          'Inside the Envelopes screen, ABOVE the Envelope list: a <form> with id "add-envelope-form"',
          'Inside the form: a <label> with for="envelope-name-input" and the text Envelope name',
          'Inside the form: an <input> with id "envelope-name-input" and type="text"',
          'Inside the form: a <button> with type="submit" and the text Add envelope',
          'Below the form, still inside the Envelopes screen: an empty <p> with id "envelope-message"',
        ],
        example: {
          label: "Shape (different names from yours)",
          code: '<form id="city-form">\n  <label for="city-input">City</label>\n  <input id="city-input" type="text">\n  <button type="submit">Save</button>\n</form>\n<p id="city-message"></p>',
        },
        gotchas: [
          "Don't add the required attribute to the input. JavaScript checks for an empty name in Quest 2-6",
          'The label\'s for must match the input\'s id exactly: "envelope-name-input"',
        ],
        youShouldSee:
          "A text box and an Add envelope button above the list. Clicking the button reloads the page for now. The next quest stops that.",
        testYourself: "Click the label text: the cursor should jump into the box.",
        mdn: [MDN.form, MDN.label, MDN.input],
        checks: [
          { name: "Form", run: elementCheck("an Add-envelope form", "add-envelope-form", "form", "envelopes-screen", "Envelopes screen") },
          {
            name: "Name box",
            run() {
              const result = elementCheck("an Envelope name box", "envelope-name-input", "input", "add-envelope-form", "form")();
              if (!result.pass) return result;
              const input = document.getElementById("envelope-name-input");
              if (input.type !== "text") return fail('type="text"', "type=" + show(input.type));
              if (input.required) return fail("no required attribute", "the input has required; remove it");
              return result;
            },
          },
          {
            name: "Label",
            run() {
              const wanted = 'a <label for="envelope-name-input"> inside the form';
              const label = document.querySelector('#add-envelope-form label[for="envelope-name-input"]');
              return label ? pass(wanted, "found it") : fail(wanted, "no <label> with that for inside the form");
            },
          },
          {
            name: "Submit button",
            run() {
              const wanted = 'a <button type="submit"> inside the form';
              const button = document.querySelector('#add-envelope-form button[type="submit"]');
              return button ? pass(wanted, "found it") : fail(wanted, 'no <button type="submit"> inside the form');
            },
          },
          {
            name: "Message spot",
            run: elementCheck("an Envelope message", "envelope-message", "p", "envelopes-screen", "Envelopes screen"),
          },
        ],
      },

      // ----- 2-2 -----
      {
        id: "2-2",
        title: "Listen for the submit",
        zone: "Think",
        ticket:
          "When the form is submitted, JavaScript takes over: the page doesn't reload, and a message appears. This is your first event.",
        conceptReview: [
          {
            name: "addEventListener and preventDefault",
            text: "addEventListener tells an element: when this event happens, run this function. A form's \"submit\" event happens when its submit button is clicked or Enter is pressed. By default the browser then reloads the page; event.preventDefault() stops that.",
            rows: [
              [
                'const form = document.getElementById("city-form");\nform.addEventListener("submit", function (event) {\n  event.preventDefault();\n  console.log("Saved!");\n});',
                "submitting prints Saved! and the page doesn't reload",
              ],
            ],
          },
        ],
        acceptance: [
          "In script.js, OUTSIDE renderEnvelopes (above the renderEnvelopes(); call at the bottom): find the form with id \"add-envelope-form\" and store it in a const",
          'Add a listener: form.addEventListener("submit", function (event) { ... })',
          "First line inside the function: event.preventDefault();",
          'Then set the textContent of the element with id "envelope-message" to "Submitted" (the next quest changes this text)',
        ],
        gotchas: [
          'The event is "submit", on the form. Not "click" on the button',
          "The function needs the event parameter, so it can call event.preventDefault()",
          "Keep the listener OUTSIDE renderEnvelopes. renderEnvelopes runs many times, and each run would add another listener",
        ],
        youShouldSee: "Type anything, click Add envelope: \"Submitted\" appears under the form, and the text stays in the box (no reload).",
        testYourself: "Press Enter inside the box: same result as clicking the button.",
        mdn: [MDN.addEventListener, MDN.preventDefault],
        checks: [
          {
            name: "Page doesn't reload",
            run: withCleanUp(() => {
              const wanted = "the submit listener calls event.preventDefault()";
              const result = submitAddForm("QL Submit");
              if (result.missing) return fail("the Add-envelope form and name box", "not on the page (Quest 2-1)");
              if (result.error) return errorResult(wanted, result.error);
              return result.prevented ? pass(wanted, "the page stays put") : fail(wanted, "the page would reload", "Check that the listener is on the form, for the \"submit\" event, and calls event.preventDefault().");
            }),
          },
          {
            name: "Message appears",
            run: withCleanUp(() => {
              const message = document.getElementById("envelope-message");
              if (!message) return fail('an element with id "envelope-message"', "none on the page");
              message.textContent = "";
              const result = submitAddForm("QL Submit");
              if (result.error) return errorResult("a message after submit", result.error);
              const text = messageText();
              return {
                pass: text !== "",
                called: "submit the form",
                wanted: "some text in the Envelope message",
                got: text === "" ? "(empty)" : show(text),
              };
            }),
          },
        ],
      },

      // ----- 2-3 -----
      {
        id: "2-3",
        title: "Read what was typed",
        zone: "Think",
        ticket: "When the form is submitted, the message shows what's in the box, e.g. \"You typed: Pets\".",
        conceptReview: [
          {
            name: "an input's value",
            text: "An <input>'s value property is the text currently in the box. Read it INSIDE the submit function, so you get what's in the box at the moment of submitting.",
            rows: [
              ['document.getElementById("city-input").value', 'the text in the box, e.g. "Rochester"'],
              ['"You typed: " + city', '"You typed: Rochester"'],
            ],
          },
        ],
        acceptance: [
          'Inside the submit function, after preventDefault: read the value of the element with id "envelope-name-input" into a const (you choose the name, e.g. newName)',
          'Set the Envelope message\'s textContent to "You typed: " + that const (replacing "Submitted")',
        ],
        gotchas: [
          "Read .value inside the submit function. Outside it, the code runs once when the page loads, when the box is still empty",
        ],
        youShouldSee: "Type Pets, click Add envelope: the message says You typed: Pets.",
        testYourself: "Try a few different names; the message changes each time.",
        mdn: [MDN.value],
        checks: [
          {
            name: "Message shows the typed text",
            run: withCleanUp(() => {
              const result = submitAddForm("QL Pets");
              if (result.missing) return fail("the Add-envelope form and name box", "not on the page (Quest 2-1)");
              if (result.error) return errorResult("a message with the typed name", result.error);
              const text = messageText();
              return {
                pass: text !== null && text.includes("QL Pets"),
                called: 'type "QL Pets", submit',
                wanted: "a message that includes " + show("QL Pets"),
                got: show(text),
              };
            }),
          },
        ],
      },

      // ----- 2-4 -----
      {
        id: "2-4",
        title: "Make an envelope object",
        zone: "Think",
        ticket:
          "createEnvelope(name) builds a new envelope object with a unique id, ready to be added to the list in the next quest.",
        conceptReview: [
          {
            name: "a function that returns an object, and unique ids",
            text: "A function can build an object and return it. crypto.randomUUID() returns random id text that's different every time, so two envelopes never share an id.",
            rows: [
              ['function makeBook(title) {\n  return { title: title, pages: 0 };\n}\nmakeBook("Emma")', '{ title: "Emma", pages: 0 }'],
              ["crypto.randomUUID()", '"3b1f9c2e-…" (different every call)'],
              ['"book-" + crypto.randomUUID()', '"book-3b1f9c2e-…"'],
            ],
          },
        ],
        acceptance: [
          "Create function createEnvelope(name) at the top level of script.js (not inside the submit function)",
          'Return a new object with 3 properties: id: "env-" + crypto.randomUUID(), name: the name parameter, targetCents: null',
          "Only build and return the object. Adding it to envelopes is the next quest",
        ],
        gotchas: [
          "crypto.randomUUID() only works on Live Server or https, not when the file is double-clicked",
          "return the object; don't push it into envelopes here",
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: 'console.log(createEnvelope("Pets"));\n// { id: "env-…", name: "Pets", targetCents: null }',
        mdn: [MDN.randomUUID, MDN.functions],
        checks: [
          {
            name: "Returns an envelope object",
            run() {
              const missing = needFunction("createEnvelope");
              if (missing) return missing;
              const result = g("createEnvelope")("QL Pets");
              const called = 'createEnvelope("QL Pets")';
              const wanted = '{ id: "env-…", name: "QL Pets", targetCents: null }';
              if (!result || typeof result !== "object")
                return { pass: false, called, wanted, got: show(result), note: noteFor(result) };
              const ok =
                typeof result.id === "string" && result.id.startsWith("env-") && result.name === "QL Pets" && result.targetCents === null;
              return { pass: ok, called, wanted, got: show(result) };
            },
          },
          {
            name: "Ids are different",
            run() {
              const missing = needFunction("createEnvelope");
              if (missing) return missing;
              const first = g("createEnvelope")("QL One");
              const second = g("createEnvelope")("QL Two");
              const wanted = "two calls give two different ids";
              if (!first || !second) return fail(wanted, "createEnvelope didn't return objects");
              return first.id !== second.id ? pass(wanted, "different") : fail(wanted, "both ids are " + show(first.id));
            },
          },
          {
            name: "Doesn't add to the list yet",
            run: withCleanUp(() => {
              const missing = needFunction("createEnvelope") || needArray("envelopes");
              if (missing) return missing;
              const before = g("envelopes").length;
              g("createEnvelope")("QL Pets");
              const after = g("envelopes").length;
              return {
                pass: before === after,
                called: 'createEnvelope("QL Pets")',
                wanted: "envelopes still has " + before + " items",
                got: after + " items",
              };
            }),
          },
        ],
      },

      // ----- 2-5 -----
      {
        id: "2-5",
        title: "Add it to the list",
        zone: "Think",
        ticket:
          "Submitting the form now really adds the envelope: it goes into envelopes, the page redraws, and the box empties.",
        conceptReview: [
          {
            name: "push, and redrawing the page",
            text: "push adds an item to the end of an array. const stops you from replacing the whole array, but you can still change what's inside it. After changing data, call your render function so the page shows the change.",
            rows: [
              ["const books = [];\nbooks.push({ title: \"Emma\" });", "books now has 1 item"],
              ['input.value = "";', "empties the text box"],
            ],
          },
        ],
        acceptance: [
          "In the submit function, after reading the typed name:",
          "envelopes.push(createEnvelope(the typed name));",
          "Call renderEnvelopes(); so the page shows the new envelope",
          'Empty the box: set the name box\'s value to ""',
          'Change the message to "Added: " + the typed name',
        ],
        gotchas: [
          "push first, THEN renderEnvelopes(). Otherwise the page redraws before the new envelope is in the list",
          CH2_NOTE,
        ],
        youShouldSee: "Type Pets, click Add envelope: \"Pets $0.00\" appears at the bottom of the list, the box empties, and the message says Added: Pets.",
        testYourself: "After adding, type envelopes in the Console and press Enter: the new envelope is the last item.",
        mdn: [MDN.push],
        checks: [
          {
            name: "Envelope added",
            run: withCleanUp(() => {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const before = g("envelopes").length;
              const result = submitAddForm("QL Pets");
              if (result.missing) return fail("the Add-envelope form and name box", "not on the page (Quest 2-1)");
              if (result.error) return errorResult("a new envelope in envelopes", result.error);
              const envelopes = g("envelopes");
              const last = envelopes[envelopes.length - 1];
              if (envelopes.length !== before + 1)
                return { pass: false, called: 'type "QL Pets", submit', wanted: before + 1 + " envelopes", got: envelopes.length + " envelopes" };
              return {
                pass: last && last.name === "QL Pets",
                called: 'type "QL Pets", submit',
                wanted: 'last envelope\'s name is "QL Pets"',
                got: "last envelope: " + show(last),
              };
            }),
          },
          {
            name: "Page shows it",
            run: withCleanUp(() => {
              const result = submitAddForm("QL Pets");
              if (result.error) return errorResult("a new item on the page", result.error);
              const items = document.querySelectorAll("#envelope-list > li");
              const last = items[items.length - 1];
              const text = last ? last.textContent.trim() : "(no items)";
              return {
                pass: text.includes("QL Pets") && text.includes("$0.00"),
                called: 'type "QL Pets", submit',
                wanted: 'last item includes "QL Pets" and "$0.00"',
                got: show(text),
              };
            }),
          },
          {
            name: "Box empties, message updates",
            run: withCleanUp(() => {
              const result = submitAddForm("QL Pets");
              if (result.error) return errorResult("an empty box and a message", result.error);
              const input = document.getElementById("envelope-name-input");
              if (input.value !== "")
                return { pass: false, called: 'type "QL Pets", submit', wanted: 'the box is empty ("")', got: show(input.value) };
              const text = messageText();
              return { pass: text === "Added: QL Pets", called: 'type "QL Pets", submit', wanted: show("Added: QL Pets"), got: show(text) };
            }),
          },
        ],
      },

      // ----- 2-6 -----
      {
        id: "2-6",
        title: "Reject an empty name",
        zone: "Think",
        ticket: "Submitting an empty box (or only spaces) doesn't add anything. A message asks for a name instead.",
        conceptReview: [
          {
            name: "trim, and stopping early with return",
            text: "trim() removes spaces from the start and end of text. return inside the submit function ends that function early: nothing below it runs. Here that's exactly what you want: stop BEFORE adding.",
            rows: [
              ['"  Pets ".trim()', '"Pets"'],
              ['"   ".trim()', '"" (empty)'],
              ['if (city === "") {\n  message.textContent = "Type a city.";\n  return;\n}', "when city is empty: show the message and stop"],
            ],
          },
        ],
        acceptance: [
          "Where you read the box's value, add .trim() at the end: .value.trim()",
          'Right after that: if the trimmed name === "", set the message to "Type a name for the envelope." and return',
          "The add code below only runs when there's a name",
        ],
        gotchas: [
          "Here return is the goal: it ends the submit function. (In Quest 1-9, return inside the loop was a bug, because the loop had to see every item)",
          'The message must match exactly, with the period: "Type a name for the envelope."',
        ],
        youShouldSee: "Click Add envelope with an empty box: nothing is added, and the message says Type a name for the envelope.",
        testYourself: "Try a name with spaces around it, like \"  Pets  \": it's added as Pets.",
        mdn: [MDN.trim, MDN.returnStatement],
        checks: [
          {
            name: "Spaces only: nothing added",
            run: withCleanUp(() => {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const before = g("envelopes").length;
              const result = submitAddForm("   ");
              if (result.missing) return fail("the Add-envelope form and name box", "not on the page (Quest 2-1)");
              if (result.error) return errorResult("nothing added", result.error);
              const after = g("envelopes").length;
              return { pass: after === before, called: 'type "   ", submit', wanted: before + " envelopes (no change)", got: after + " envelopes" };
            }),
          },
          {
            name: "Spaces only: message",
            run: withCleanUp(() => {
              const result = submitAddForm("   ");
              if (result.error) return errorResult("a message", result.error);
              const text = messageText();
              return {
                pass: text === "Type a name for the envelope.",
                called: 'type "   ", submit',
                wanted: show("Type a name for the envelope."),
                got: show(text),
              };
            }),
          },
          {
            name: "Spaces around a name are removed",
            run: withCleanUp(() => {
              const result = submitAddForm("  QL Trim  ");
              if (result.error) return errorResult("a trimmed name", result.error);
              const envelopes = g("envelopes");
              const last = envelopes[envelopes.length - 1];
              return {
                pass: last && last.name === "QL Trim",
                called: 'type "  QL Trim  ", submit',
                wanted: 'new envelope\'s name is "QL Trim"',
                got: "last envelope's name: " + show(last && last.name),
              };
            }),
          },
        ],
      },

      // ----- 2-7 -----
      {
        id: "2-7",
        title: "Rename button on each item",
        zone: "Think",
        ticket: "Each envelope item gets a Rename button. It doesn't do anything yet; that's the next quest.",
        conceptReview: [
          {
            name: "an element inside an element",
            text: "You can append a new element inside another new element, not just inside the list. Set the item's textContent FIRST: setting textContent later would wipe out the button.",
            rows: [
              [
                'const item = document.createElement("li");\nitem.textContent = "Milk";\nconst button = document.createElement("button");\nbutton.textContent = "Edit";\nbutton.className = "edit-button";\nitem.append(button);',
                '<li>Milk<button class="edit-button">Edit</button></li>',
              ],
            ],
          },
        ],
        acceptance: [
          "In renderEnvelopes' loop, AFTER the line that sets the item's textContent:",
          "Create a <button>, set its textContent to \"Rename\" and its className to \"rename-button\"",
          "Append the button to the item (<li>), not to the list",
        ],
        gotchas: [
          "Append the button to the <li>, so each envelope has its own button",
          "Keep the textContent line ABOVE the button code",
        ],
        youShouldSee: "Each item: name, balance and a Rename button, e.g. rent $0.00 [Rename].",
        testYourself: "Inspector: each <li> has a <button class=\"rename-button\"> inside it.",
        mdn: [MDN.createElement, MDN.append],
        checks: [
          {
            name: "Rename button in every item",
            run() {
              const missing = needArray("envelopes");
              if (missing) return missing;
              const items = document.querySelectorAll("#envelope-list > li");
              for (let i = 0; i < items.length; i++) {
                const button = items[i].querySelector("button.rename-button");
                if (!button || button.textContent.trim() !== "Rename")
                  return { pass: false, called: "item " + (i + 1), wanted: 'a <button class="rename-button"> with the text Rename', got: button ? "button text " + show(button.textContent.trim()) : "no button with that class" };
              }
              return pass("a Rename button in each item", "all " + items.length + " items have one");
            },
          },
        ],
      },

      // ----- 2-8 -----
      {
        id: "2-8",
        title: "Rename on click",
        zone: "Think",
        ticket: "Clicking Rename asks for a new name and changes that envelope's name.",
        conceptReview: [
          {
            name: "a click listener inside the loop, prompt, and changing a property",
            text: "A listener added inside the loop belongs to that pass's button, and its function remembers that pass's envelope. prompt shows a box asking for text and returns what the person typed. Assigning to a property changes the object.",
            rows: [
              ['button.addEventListener("click", function () {\n  console.log(book.title);\n});', "clicking this button prints this book's title"],
              ['prompt("New title:", "Emma")', 'a box with "Emma" filled in; returns the typed text'],
              ['book.title = "Dune";', "this book object's title is now Dune"],
            ],
          },
        ],
        acceptance: [
          'In the loop, after creating the Rename button: renameButton.addEventListener("click", function () { ... }) (use your button\'s variable name)',
          'Inside: const newName = prompt("New name for " + envelope.name + ":", envelope.name);',
          "Then: envelope.name = newName;",
          "Then: renderEnvelopes(); so the page shows the new name",
        ],
        gotchas: [
          "for (let envelope of envelopes): let (not var) gives each pass its own envelope",
          "Cancel and blank names are handled in the next quest",
          CH2_NOTE,
        ],
        youShouldSee: "Click Rename on rent, type Housing, click OK: the item now says Housing.",
        testYourself: "After renaming, type envelopes in the Console: that object's name changed.",
        mdn: [MDN.addEventListener, MDN.prompt],
        checks: [
          {
            name: "Rename changes the name",
            run: withCleanUp(() => {
              const missing = needArray("envelopes") || needFunction("renderEnvelopes");
              if (missing) return missing;
              const env = addTestEnvelope("QL Test");
              const item = itemFor(env);
              const button = item && item.querySelector("button.rename-button");
              if (!button) return fail("a Rename button on the test envelope", "no button.rename-button in its item");
              const { asked, error } = withPromptAnswer("QL Renamed", () => button.click());
              if (error) return errorResult("the name changes", error);
              if (!asked) return fail("clicking Rename opens prompt()", "prompt() wasn't called", "Check the click listener is on the Rename button.");
              return { pass: env.name === "QL Renamed", called: 'click Rename, type "QL Renamed"', wanted: 'name is "QL Renamed"', got: "name is " + show(env.name) };
            }),
          },
          {
            name: "Page shows the new name",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Test");
              const button = itemFor(env) && itemFor(env).querySelector("button.rename-button");
              if (!button) return fail("a Rename button on the test envelope", "no button.rename-button in its item");
              const { error } = withPromptAnswer("QL Renamed", () => button.click());
              if (error) return errorResult("the page updates", error);
              const item = itemFor(env);
              const text = item ? item.textContent.trim() : "(no item)";
              return { pass: text.includes("QL Renamed"), called: 'click Rename, type "QL Renamed"', wanted: 'the item includes "QL Renamed"', got: show(text) };
            }),
          },
        ],
      },

      // ----- 2-9 -----
      {
        id: "2-9",
        title: "Cancel and blank names",
        zone: "Think",
        ticket: "Clicking Cancel, or OK with a blank name, leaves the envelope's name as it was. Spaces around a new name are removed.",
        conceptReview: [
          {
            name: "prompt returns null on Cancel",
            text: "When the person clicks Cancel, prompt returns null instead of text. Check for null FIRST: calling .trim() on null causes an error.",
            rows: [
              ["click OK after typing Dune", 'prompt returns "Dune"'],
              ["click Cancel", "prompt returns null"],
              ["if (answer === null) {\n  return;\n}", "stops the click function: nothing changes"],
            ],
          },
        ],
        acceptance: [
          "In the click function, right after prompt: if newName === null, return",
          'Trim it: newName.trim(). If the trimmed name === "", return',
          "Otherwise, set envelope.name to the TRIMMED name and call renderEnvelopes()",
        ],
        gotchas: ["Check for null before calling .trim()"],
        youShouldSee: "Click Rename, then Cancel: nothing changes, and there's no error in the Console.",
        testYourself: "Click Rename, delete all the text, click OK: the name stays the same.",
        mdn: [MDN.prompt, MDN.trim],
        checks: [
          {
            name: "Cancel keeps the name",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Test");
              const button = itemFor(env) && itemFor(env).querySelector("button.rename-button");
              if (!button) return fail("a Rename button on the test envelope", "no button.rename-button in its item");
              const { error } = withPromptAnswer(null, () => button.click());
              if (error) return errorResult("no change and no error", error);
              return { pass: env.name === "QL Test", called: "click Rename, click Cancel", wanted: 'name is still "QL Test"', got: "name is " + show(env.name) };
            }),
          },
          {
            name: "Blank name keeps the name",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Test");
              const button = itemFor(env) && itemFor(env).querySelector("button.rename-button");
              if (!button) return fail("a Rename button on the test envelope", "no button.rename-button in its item");
              const { error } = withPromptAnswer("   ", () => button.click());
              if (error) return errorResult("no change", error);
              return { pass: env.name === "QL Test", called: 'click Rename, type "   "', wanted: 'name is still "QL Test"', got: "name is " + show(env.name) };
            }),
          },
          {
            name: "Spaces around a new name are removed",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Test");
              const button = itemFor(env) && itemFor(env).querySelector("button.rename-button");
              if (!button) return fail("a Rename button on the test envelope", "no button.rename-button in its item");
              const { error } = withPromptAnswer("  QL Spaced  ", () => button.click());
              if (error) return errorResult("a trimmed name", error);
              return { pass: env.name === "QL Spaced", called: 'click Rename, type "  QL Spaced  "', wanted: 'name is "QL Spaced"', got: "name is " + show(env.name) };
            }),
          },
        ],
      },

      // ----- 2-10 -----
      {
        id: "2-10",
        title: "Delete button on each item",
        zone: "Think",
        ticket: "Each envelope item gets a Delete button next to Rename. It doesn't do anything yet.",
        conceptReview: [
          {
            name: "same pattern as Quest 2-7",
            text: "This is the Rename button pattern again, with a different text and class. Repeating a pattern you already know is how it sticks.",
            rows: [['button.textContent = "Delete";\nbutton.className = "delete-button";', "a Delete button with its own class"]],
          },
        ],
        acceptance: [
          "In the loop, after the Rename button code: create a second <button>",
          'Its textContent is "Delete" and its className is "delete-button"',
          "Append it to the item (<li>)",
        ],
        gotchas: ["Give the Delete button its own variable name (e.g. deleteButton), different from the Rename button's"],
        youShouldSee: "Each item: name, balance, [Rename] [Delete].",
        testYourself: "Inspector: each <li> has both buttons.",
        mdn: [MDN.createElement],
        checks: [
          {
            name: "Delete button in every item",
            run() {
              const items = document.querySelectorAll("#envelope-list > li");
              for (let i = 0; i < items.length; i++) {
                const button = items[i].querySelector("button.delete-button");
                if (!button || button.textContent.trim() !== "Delete")
                  return { pass: false, called: "item " + (i + 1), wanted: 'a <button class="delete-button"> with the text Delete', got: button ? "button text " + show(button.textContent.trim()) : "no button with that class" };
              }
              return pass("a Delete button in each item", "all " + items.length + " items have one");
            },
          },
        ],
      },

      // ----- 2-11 -----
      {
        id: "2-11",
        title: "Delete on click",
        zone: "Think",
        ticket: "Clicking Delete removes that envelope from envelopes and from the page. (The rule protecting envelopes with transactions comes in Quest 2-13.)",
        conceptReview: [
          {
            name: "indexOf and splice",
            text: "indexOf finds an item's position (index) in an array. splice(index, 1) removes 1 item at that position.",
            rows: [
              ['const fruits = ["apple", "pear", "fig"];\nfruits.indexOf("pear")', "1"],
              ["fruits.splice(1, 1);", 'fruits is now ["apple", "fig"]'],
            ],
          },
        ],
        acceptance: [
          'Add a click listener to the Delete button (same way as Rename)',
          "Inside: const index = envelopes.indexOf(envelope);",
          "envelopes.splice(index, 1);",
          'Set the Envelope message to "Deleted: " + envelope.name',
          "renderEnvelopes();",
        ],
        gotchas: [
          "splice(index, 1): the 1 means remove ONE item. Without it, splice removes everything from that index to the end",
          CH2_NOTE,
        ],
        youShouldSee: "Click Delete on an envelope: it disappears and the message says Deleted: <its name>.",
        testYourself: "Add an envelope with the form, then delete it.",
        mdn: [MDN.indexOf, MDN.splice],
        checks: [
          {
            name: "Envelope removed",
            run: withCleanUp(() => {
              const missing = needArray("envelopes") || needFunction("renderEnvelopes");
              if (missing) return missing;
              const env = addTestEnvelope("QL Delete Me");
              const before = g("envelopes").length;
              const button = itemFor(env) && itemFor(env).querySelector("button.delete-button");
              if (!button) return fail("a Delete button on the test envelope", "no button.delete-button in its item");
              const error = catchErrors(() => button.click());
              if (error) return errorResult("the envelope is removed", error);
              const stillThere = g("envelopes").includes(env);
              return {
                pass: !stillThere && g("envelopes").length === before - 1,
                called: 'click Delete on "QL Delete Me"',
                wanted: before - 1 + " envelopes, without QL Delete Me",
                got: g("envelopes").length + " envelopes" + (stillThere ? ", QL Delete Me still there" : ""),
              };
            }),
          },
          {
            name: "Page and message update",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Delete Me");
              const button = itemFor(env) && itemFor(env).querySelector("button.delete-button");
              if (!button) return fail("a Delete button on the test envelope", "no button.delete-button in its item");
              const error = catchErrors(() => button.click());
              if (error) return errorResult("the page updates", error);
              const onPage = Array.from(document.querySelectorAll("#envelope-list > li")).some((li) => li.textContent.includes("QL Delete Me"));
              if (onPage) return { pass: false, called: 'click Delete on "QL Delete Me"', wanted: "no item for QL Delete Me", got: "the item is still on the page", note: "Call renderEnvelopes() after splice." };
              const text = messageText();
              return { pass: text === "Deleted: QL Delete Me", called: 'click Delete on "QL Delete Me"', wanted: show("Deleted: QL Delete Me"), got: show(text) };
            }),
          },
        ],
      },

      // ----- 2-12 -----
      {
        id: "2-12",
        title: "Does an envelope have transactions?",
        zone: "Think",
        ticket:
          "hasTransactions(targetEnvelopeId, transactions) returns true if ANY transaction uses that envelope, and false if none do. The next quest uses it to protect envelopes from being deleted.",
        conceptReview: [
          {
            name: "returning early from a loop, on purpose",
            text: "To answer a yes/no question about a list, return true as soon as one match is found: the answer is already yes, so there's no need to look further. If the loop finishes without a match, return false after it.",
            rows: [
              [
                'function hasRed(scores) {\n  for (let score of scores) {\n    if (score.team === "red") {\n      return true;\n    }\n  }\n  return false;\n}',
                "stops at the first red and returns true; if there's no red, returns false",
              ],
            ],
          },
        ],
        acceptance: [
          "Create function hasTransactions(targetEnvelopeId, transactions)",
          "for...of through transactions",
          'Row 1: type === "purchase" AND envelopeId === targetEnvelopeId → return true',
          'Row 2: type === "move" AND fromEnvelopeId === targetEnvelopeId → return true',
          'Row 3: type === "move" AND toEnvelopeId === targetEnvelopeId → return true',
          "AFTER the loop: return false",
        ],
        example: {
          label: "Example with testList",
          code: [
            TEST_LIST_CODE,
            "",
            'hasTransactions("env-a", testList) → true  (stops at item 2)',
            'hasTransactions("env-b", testList) → true  (stops at item 4)',
            'hasTransactions("env-c", testList) → false (loop finishes)',
          ].join("\n"),
        },
        gotchas: [
          "Here return true inside the loop is the goal (unlike Quest 1-9, where every item had to be counted)",
          "return false goes AFTER the loop's closing }, not in an else inside the loop. Inside, it would stop at the first non-matching item",
        ],
        youShouldSee: "Nothing new on the page.",
        testYourself: 'console.log(hasTransactions("env-rent", transactions));\n// true or false, for one of YOUR envelope ids',
        mdn: [MDN.returnStatement],
        checks: [
          { name: "Envelope with a move in", run: expectCall("hasTransactions", ["env-a", TEST_TRANSACTIONS], '"env-a", testList', true) },
          { name: "Envelope with a move in and a purchase", run: expectCall("hasTransactions", ["env-b", TEST_TRANSACTIONS], '"env-b", testList', true) },
          { name: "Envelope with nothing", run: expectCall("hasTransactions", ["env-c", TEST_TRANSACTIONS], '"env-c", testList', false) },
          {
            name: "Envelope that only sent money out",
            run: expectCall(
              "hasTransactions",
              ["env-x", [{ id: "t-9", type: "move", amountCents: 100, description: "x", date: "2026-12-01", fromEnvelopeId: "env-x", toEnvelopeId: "env-y" }]],
              '"env-x", [move from env-x to env-y]',
              true
            ),
          },
          {
            name: "Envelope that was only spent from",
            run: expectCall(
              "hasTransactions",
              ["env-y", [{ id: "t-9", type: "purchase", amountCents: 100, description: "x", date: "2026-12-01", envelopeId: "env-y" }]],
              '"env-y", [purchase from env-y]',
              true
            ),
          },
          { name: "Empty list", run: expectCall("hasTransactions", ["env-a", []], '"env-a", []', false) },
        ],
      },

      // ----- 2-13 -----
      {
        id: "2-13",
        title: "Protect envelopes with transactions",
        zone: "Think",
        ticket:
          "An envelope that has any transactions can't be deleted (deleting it would break the history). Clicking Delete on it shows a message instead.",
        conceptReview: [
          {
            name: "your own true/false function in an if",
            text: "A function that returns true or false can go straight into an if. The code inside runs only when the function returns true.",
            rows: [['if (hasRed(scores)) {\n  console.log("Red team played");\n}', "prints only when hasRed returns true"]],
          },
        ],
        acceptance: [
          "At the START of the Delete click function, before indexOf:",
          "if (hasTransactions(envelope.id, transactions)) → set the Envelope message to \"Can't delete \" + envelope.name + \": it has transactions.\" and return",
          "Envelopes with no transactions still delete like before",
        ],
        gotchas: [
          "Put the check BEFORE splice, so nothing is removed",
          'The message must match exactly, e.g. "Can\'t delete Rent: it has transactions."',
        ],
        youShouldSee: "Click Delete on an envelope with transactions: it stays, and the message explains why. A new envelope from the form can still be deleted.",
        testYourself: "Add an envelope with the form and delete it (works). Then try Delete on one of your sample envelopes that has a transaction.",
        mdn: [MDN.ifElse],
        checks: [
          {
            name: "Envelope with transactions stays",
            run: withCleanUp(() => {
              const missing = needArray("envelopes") || needArray("transactions") || needFunction("hasTransactions");
              if (missing) return missing;
              const env = addTestEnvelope("QL Test");
              g("transactions").push({ id: "t-ql-test", type: "purchase", amountCents: 100, description: "QL", date: "2026-12-07", envelopeId: TEST_ENVELOPE_ID });
              g("renderEnvelopes")();
              const button = itemFor(env) && itemFor(env).querySelector("button.delete-button");
              if (!button) return fail("a Delete button on the test envelope", "no button.delete-button in its item");
              const error = catchErrors(() => button.click());
              if (error) return errorResult("the envelope stays", error);
              const stillThere = g("envelopes").includes(env);
              return { pass: stillThere, called: "click Delete on QL Test (it has a purchase)", wanted: "QL Test is still in envelopes", got: stillThere ? "still there" : "it was deleted" };
            }),
          },
          {
            name: "Message explains why",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Test");
              g("transactions").push({ id: "t-ql-test", type: "purchase", amountCents: 100, description: "QL", date: "2026-12-07", envelopeId: TEST_ENVELOPE_ID });
              g("renderEnvelopes")();
              const button = itemFor(env) && itemFor(env).querySelector("button.delete-button");
              if (!button) return fail("a Delete button on the test envelope", "no button.delete-button in its item");
              const error = catchErrors(() => button.click());
              if (error) return errorResult("a message", error);
              const text = messageText();
              const expected = "Can't delete QL Test: it has transactions.";
              return { pass: text === expected, called: "click Delete on QL Test (it has a purchase)", wanted: show(expected), got: show(text) };
            }),
          },
          {
            name: "Envelope without transactions still deletes",
            run: withCleanUp(() => {
              const env = addTestEnvelope("QL Delete Me");
              const button = itemFor(env) && itemFor(env).querySelector("button.delete-button");
              if (!button) return fail("a Delete button on the test envelope", "no button.delete-button in its item");
              const error = catchErrors(() => button.click());
              if (error) return errorResult("the envelope is removed", error);
              const stillThere = g("envelopes").includes(env);
              return { pass: !stillThere, called: 'click Delete on "QL Delete Me" (no transactions)', wanted: "removed", got: stillThere ? "still there" : "removed" };
            }),
          },
        ],
      },
    ],
  });
})();
