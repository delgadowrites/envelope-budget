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
        ticket: "Set up `index.html` with the empty spots that JavaScript fills in later, and connect `script.js` to the page.",
        conceptReview: [
          {
            "name": "elements, attributes, and `<script src>`",
            "text": "An element is one piece of a page, written with tags: an opening tag like `<p>` and a closing tag like `</p>`. An attribute is an extra setting inside the opening tag, written `name=\"value\"`. The `id` attribute gives an element a unique name, so JavaScript can find it later. The `src` attribute on a `<script>` says which JavaScript file to load.",
            "rows": [
              [
                "<p id=\"greeting\"></p>",
                "an empty `<p>` element whose `id` is `greeting`"
              ],
              [
                "<script src=\"app.js\"></script>",
                "loads and runs `app.js`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `index.html`, inside `<body>`: add a `<section>` element with the attribute `id=\"envelopes-screen\"`. This is the Envelopes screen.",
          "Inside the `<section>`: add a `<p>` element with the attribute `id=\"available-amount\"`. Leave it empty: type nothing between `<p id=\"available-amount\">` and `</p>`. This is the Available amount.",
          "Inside the `<section>`, below the `<p>`: add a `<ul>` element with the attribute `id=\"envelope-list\"`. Leave it empty. This is the Envelope list.",
          "At the very bottom of `<body>`, just above `</body>`: add the 2 `<script>` tags from the example below, in that order."
        ],
        example: {
          label: "Bottom of <body>",
          code: '<script src="script.js"></script>\n<script src="quest-log/quest-log.js"></script>',
        },
        gotchas: [
          "Write `id` values with hyphens, never spaces: `available-amount`. With a space, the Available amount result shows ❌ after Check quest.",
          "Keep the `script.js` tag above the Quest Log tag. The Quest Log checks your code, so your code has to load first.",
          "Open the page with Live Server (right-click `index.html` → Open with Live Server). A double-clicked file breaks a check in Quest 1-13."
        ],
        youShouldSee: "A blank page (the spots are empty) with the Quest Log on top.",
        testYourself: "Firefox DevTools → Inspector:\nfind the <section>, <p> and <ul>\nand check their id values.",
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
              if (appScript.type === "module") return fail(wanted, 'the tag has type="module"', "Remove the `type` attribute from the `script.js` tag. With `type=\"module\"`, the Quest Log can't see your variables and functions.");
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
        ticket: "Create the sample envelopes in `script.js`. It's not your real money yet; it gives the next quests something to work with.",
        conceptReview: [
          {
            "name": "arrays, objects, and properties",
            "text": "An array is a list of values in order, written inside `[ ]`. An object is a group of named values, written inside `{ }`. Each named value is a property, written `name: value`. An array of objects is a list where every item has the same properties.",
            "rows": [
              [
                "const books = [\n  { title: \"Dune\", pages: 412 },\n  { title: \"Emma\", pages: 474 }\n];",
                "an array of 2 book objects; each has a `title` property and a `pages` property"
              ],
              [
                "books.length",
                "`2` (the number of items)"
              ],
              [
                "books[0].title",
                "`\"Dune\"` (`[0]` means the first item in the array; `.title` gets the value of that item's `title` property)"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, create a variable: `const envelopes = [ ];`",
          "Between the `[ ]`, add at least 3 envelope objects, separated by commas (see the example).",
          "Give each envelope object these 3 properties: `id`, `name`, `targetCents`.",
          "`id`: text that starts with `env-`, e.g. `\"env-rent\"`. Each envelope's `id` must be different.",
          "`name`: text, e.g. `\"Rent\"`.",
          "`targetCents`: the monthly target in cents, as a whole number (e.g. `150000` for $1,500.00). Or `null` if the envelope has no target."
        ],
        example: {
          label: "One envelope object (use your own values)",
          code: '{ id: "env-gas", name: "Gas", targetCents: 20000 }',
        },
        gotchas: [
          "Put a comma between objects, and between properties. A missing comma stops the whole script, and the Console shows a `SyntaxError`.",
          "Text goes in quotes (`\"Rent\"`). Numbers and `null` don't.",
          "`targetCents` is in cents: $1,500.00 → `150000`, $80.00 → `8000`."
        ],
        youShouldSee: "Nothing new on the page yet. The data only lives in `script.js` for now.",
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
        ticket: "Create the sample transactions in `script.js`: money coming in, money moved between places, and money spent. Every balance in the app is calculated from this list.",
        conceptReview: [
          {
            "name": "extra properties, and `null`",
            "text": "Objects in the same array share most properties, and some objects have extra properties only they need. `null` is a value that means \"nothing here, on purpose\". It's written without quotes.",
            "rows": [
              [
                "{ type: \"walk\", minutes: 20 }",
                "a walk: no extra property"
              ],
              [
                "{ type: \"bus\", minutes: 30, route: \"R4\" }",
                "a bus trip has an extra property: `route`"
              ],
              [
                "{ type: \"bus\", minutes: 10, route: null }",
                "`route` is empty on purpose"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, below `envelopes`, create a variable: `const transactions = [ ];`",
          "Between the `[ ]`, add transaction objects separated by commas: at least one of each type, `\"money in\"`, `\"move\"` and `\"purchase\"` (see the example).",
          "Give every transaction these 5 properties: `id` (text starting with `t-`, e.g. `\"t-1\"`; each one different), `type` (`\"money in\"`, `\"move\"` or `\"purchase\"`), `amountCents` (a whole number above 0), `description` (text), `date` (text like `\"2026-12-07\"`).",
          "Give every `\"purchase\"` one more property, `envelopeId`: the `id` of the envelope the money was spent from. It must match an `id` in `envelopes`.",
          "Give every `\"move\"` two more properties: `fromEnvelopeId` (where the money leaves) and `toEnvelopeId` (where it arrives). Each one is an envelope `id` from `envelopes`, or `null`, which means Available.",
          "Make at least one `\"move\"` with `fromEnvelopeId: null` (money moved out of Available into an envelope)."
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
          "`type` must match exactly: `\"money in\"` is lowercase with a space. A different spelling makes the Transaction properties result show ❌ after Check quest.",
          "`null` has no quotes. `\"null\"` in quotes is text, not `null`.",
          "Envelope ids must match `envelopes` letter for letter. A mismatch makes the Envelope links result show ❌ after Check quest."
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
        ticket: "Amounts are saved in cents, but people read dollars. Write `formatCents(cents)`: it turns a number of cents into dollar text for the screen.",
        conceptReview: [
          {
            "name": "`return`, and money text",
            "text": "`return` sends a value back to the code that called the function. `console.log` only prints to the Console; it doesn't send anything back. `toLocaleString` turns a number into text; with the currency settings below, it adds the `$` and the commas.",
            "rows": [
              [
                "function double(number) {\n  return number * 2;\n}\ndouble(4)",
                "`8`"
              ],
              [
                "(1234.5).toLocaleString(\"en-US\",\n  { style: \"currency\", currency: \"USD\" })",
                "`\"$1,234.50\"`"
              ],
              [
                "(-3).toLocaleString(\"en-US\",\n  { style: \"currency\", currency: \"USD\" })",
                "`\"-$3.00\"`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, create a function: `function formatCents(cents) { }`. `cents` is the parameter: a name for the value that goes inside the `( )` when the function is used. In `formatCents(1250)`, `cents` holds `1250`.",
          "Inside the function: divide `cents` by `100` to get dollars (`1250` → `12.5`).",
          "Turn the dollars into money text with `.toLocaleString(\"en-US\", { style: \"currency\", currency: \"USD\" })` (see the concept review).",
          "`return` that text.",
          "Results to aim for: `formatCents(1250)` → `\"$12.50\"` · `formatCents(0)` → `\"$0.00\"` · `formatCents(5)` → `\"$0.05\"` · `formatCents(123456)` → `\"$1,234.56\"` · `formatCents(-500)` → `\"-$5.00\"`"
        ],
        gotchas: [
          "Use `return`, not `console.log`. Check quest uses the value your function sends back with `return`. With no `return`, the function sends back `undefined` (JavaScript's word for \"no value\").",
          "Wrap the division in parentheses: `(cents / 100).toLocaleString(...)`. Without them, only `100` gets formatted, and the result isn't money text."
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(formatCents(1250));   // \"$12.50\"\nconsole.log(formatCents(-500));   // \"-$5.00\"",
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
        ticket: "Practice step: write `getTotalCents(transactions)`. It adds up the `amountCents` of every transaction in a list. The app won't use this function; it's the loop-and-total pattern the next 4 quests build on.",
        conceptReview: [
          {
            "name": "`for...of` with a running total",
            "text": "A `for...of` loop runs the code inside its `{ }` once for each item in an array. Each of those runs is called a pass: an array with 2 items means 2 passes. The variable named in the loop (below, `score`) holds the item for the current pass: the first item on pass 1, the second item on pass 2. To add things up: create a total with `let` before the loop, add to it inside the loop, and `return` it after the loop.",
            "rows": [
              [
                "const scores = [\n  { points: 3 },\n  { points: 5 }\n];\nlet total = 0;\nfor (let score of scores) {\n  total += score.points;\n}",
                "`total` is `8` (0 + 3 + 5)"
              ],
              [
                "scores",
                "the whole array (plural name)"
              ],
              [
                "score",
                "one object: the first item on pass 1, the second on pass 2 (singular name)"
              ],
              [
                "total += 3;",
                "same as `total = total + 3;`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, create a function: `function getTotalCents(transactions) { }`. The parameter `transactions` is the list of transaction objects to add up.",
          "Inside the function, first line: create a variable with `let total = 0;` (you can choose the name).",
          "Below it: add a `for...of` loop through the `transactions` parameter, e.g. `for (let transaction of transactions) { }`.",
          "Inside the loop: add the current transaction's `amountCents` to the total with `+=`.",
          "Below the loop's closing `}`: `return` the total."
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
          "Use `let` for the total, not `const`. `+=` changes the variable, and a `const` can't change: the Console shows `TypeError: Assignment to constant variable`.",
          "Use `transaction.amountCents` (the current object), not `transactions.amountCents`. The whole array has no `amountCents` property, so you'd get `undefined` and the total becomes `NaN`.",
          "Put `return` after the loop's closing `}`. A `return` inside the loop ends the whole function during the first pass, before the other items are added."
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
        ticket: "Practice step: write `getMoneyIn(transactions)`. It adds up the `amountCents` of only the transactions whose `type` is `\"money in\"`. Same loop as Quest 1-5, plus one `if`.",
        conceptReview: [
          {
            "name": "`if` inside a loop",
            "text": "An `if` inside the loop decides, for each item, whether to run some code. The condition is the check inside the `( )` after `if`, e.g. `score.team === \"red\"`; it's either true or false. When the condition is false, nothing happens for that item, and the loop moves on to the next one by itself.",
            "rows": [
              [
                "const scores = [\n  { team: \"red\", points: 3 },\n  { team: \"blue\", points: 5 },\n  { team: \"red\", points: 2 }\n];\nlet total = 0;\nfor (let score of scores) {\n  if (score.team === \"red\") {\n    total += score.points;\n  }\n}",
                "`total` is `5` (only red: 3 + 2)"
              ]
            ]
          }
        ],
        acceptance: [
          "Create a function: `function getMoneyIn(transactions) { }`.",
          "Inside it, start like Quest 1-5: `let total = 0;`, then a `for...of` loop through `transactions`.",
          "Inside the loop: add an `if` that checks the current transaction's `type`: `if (transaction.type === \"money in\") { }`.",
          "Inside the `if`: add the transaction's `amountCents` to the total.",
          "Write no code for the other types. When the `if` is false, the loop moves on by itself.",
          "Below the loop: `return` the total."
        ],
        gotchas: [
          "`===` compares two values (is this the same as that?). `=` puts a value into a variable or property, which changes it. Using `=` in the `if` changes `type` instead of checking it.",
          "`\"money in\"` must match exactly: lowercase, with a space."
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
        ticket: "Available = money that came in but hasn't been moved into an envelope yet. Write `getAvailable(transactions)`: it's `getMoneyIn` plus one more row that subtracts money moved out of Available.",
        conceptReview: [
          {
            "name": "`else if`, and `&&`",
            "text": "`else if` adds a second condition that's checked only when the first one was false. In these quests, each `if` or `else if` part (its condition plus the code in its `{ }`) is called a row. `&&` means AND: the whole condition is true only when both sides are true.",
            "rows": [
              [
                "if (score.team === \"red\") {\n  total += score.points;\n} else if (score.team === \"blue\" && score.penalty === true) {\n  total -= score.points;\n}",
                "red → add · blue with a penalty → subtract · anything else → no change"
              ],
              [
                "true && true",
                "`true`"
              ],
              [
                "true && false",
                "`false`"
              ]
            ]
          }
        ],
        acceptance: [
          "Create a function: `function getAvailable(transactions) { }`. Start it like `getMoneyIn`: `let total = 0;`, then a `for...of` loop.",
          "Inside the loop, Row 1: `if` the transaction's `type` is `\"money in\"` → add its `amountCents`.",
          "Directly after Row 1's closing `}`, Row 2: `else if` the transaction's `type` is `\"move\"` `&&` its `fromEnvelopeId` is `null` → subtract its `amountCents` with `-=`. (That's money moved out of Available into an envelope.)",
          "Write no code for anything else (a `\"purchase\"`, or a move between two envelopes). That money was already in an envelope.",
          "Below the loop: `return` the total."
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
          "`null` has no quotes: `transaction.fromEnvelopeId === null`.",
          "Don't write a row with `return` for \"no change\". `return` ends the whole function right away, and Check quest gets `undefined`."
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
        ticket: "Start `getEnvelopeBalance(targetEnvelopeId, transactions)`: it will return one envelope's balance. Part 1 handles only money moved into that envelope. Part 2 (Quest 1-9) handles money going out.",
        conceptReview: [
          {
            "name": "comparing with a parameter",
            "text": "A parameter is a name for a value that goes inside the `( )` when the function is used: in `getTeamPoints(\"red\", scores)`, `teamName` holds `\"red\"`. Comparing with a parameter, instead of fixed text like `\"red\"`, lets one function work for any team, or any envelope.",
            "rows": [
              [
                "function getTeamPoints(teamName, scores) {\n  let total = 0;\n  for (let score of scores) {\n    if (score.team === teamName) {\n      total += score.points;\n    }\n  }\n  return total;\n}",
                ""
              ],
              [
                "getTeamPoints(\"red\", scores)",
                "`5` (`teamName` is `\"red\"` this time)"
              ],
              [
                "getTeamPoints(\"blue\", scores)",
                "`5` (`teamName` is `\"blue\"` this time)"
              ]
            ]
          }
        ],
        acceptance: [
          "Create a function: `function getEnvelopeBalance(targetEnvelopeId, transactions) { }`. `targetEnvelopeId` is the `id` of the envelope you want the balance of, e.g. `\"env-rent\"`.",
          "Inside it: `let balance = 0;`, then a `for...of` loop through `transactions`.",
          "Inside the loop, Row 1: `if` the transaction's `type` is `\"move\"` `&&` its `toEnvelopeId === targetEnvelopeId` → add its `amountCents` to `balance`.",
          "Below the loop: `return balance;`",
          "That's all for now. Quest 1-9 adds the rows for money going out."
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
          "A purchase object also has a property called `envelopeId`. That's why the parameter has a different name, `targetEnvelopeId`: so the two never get mixed up."
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(getEnvelopeBalance(\"env-rent\", transactions));\n// use one of YOUR envelope ids\n// = money moved into that envelope",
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
        ticket: "Finish `getEnvelopeBalance`: add 2 more rows, for money moved out of the envelope and money spent from it. Then it returns the full balance.",
        conceptReview: [
          {
            "name": "a chain of `else if` rows",
            "text": "JavaScript checks the rows (each `if` / `else if` part) from top to bottom and runs only the first one whose condition is true. If no condition is true, nothing runs, and the loop moves on to the next item.",
            "rows": [
              [
                "if (n > 10) {\n  label = \"big\";\n} else if (n > 5) {\n  label = \"medium\";\n}",
                ""
              ],
              [
                "n is 12",
                "`label = \"big\"` (stops at the first match)"
              ],
              [
                "n is 7",
                "`label = \"medium\"`"
              ],
              [
                "n is 2",
                "no condition is true: `label` doesn't change"
              ]
            ]
          }
        ],
        acceptance: [
          "Keep Row 1 from Quest 1-8.",
          "Directly after Row 1's closing `}`, add Row 2: `else if` the transaction's `type` is `\"move\"` `&&` its `fromEnvelopeId === targetEnvelopeId` → subtract its `amountCents` (money moved out of this envelope).",
          "After Row 2, add Row 3: `else if` the transaction's `type` is `\"purchase\"` `&&` its `envelopeId === targetEnvelopeId` → subtract its `amountCents` (money spent from this envelope).",
          "Write no code for anything else."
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
          "Row 3 compares two different things: `transaction.envelopeId` (the purchase's property) and `targetEnvelopeId` (your parameter).",
          "No `return` inside the loop. You need to look at every transaction before you know the balance; an early `return` makes Check quest get `undefined`."
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(getEnvelopeBalance(\"env-rent\", transactions));\n// moved in − moved out − spent",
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
        ticket: "The first time JavaScript changes the page: write `renderEnvelopes()` and make it put your Available amount, in dollars, into the Available amount spot.",
        conceptReview: [
          {
            "name": "finding an element, and `textContent`",
            "text": "`document` is the whole page. `document.getElementById(\"...\")` finds the element with that `id`. Setting its `textContent` property puts text inside that element. Defining a function doesn't run it; calling it, with `()`, does.",
            "rows": [
              [
                "document.getElementById(\"greeting\")",
                "the element whose `id` is `greeting`"
              ],
              [
                "document.getElementById(\"greeting\").textContent = \"Hi!\";",
                "the page now shows Hi! in that element"
              ],
              [
                "function sayHi() { ... }",
                "defines the function (nothing runs yet)"
              ],
              [
                "sayHi();",
                "calls it: now the code inside runs"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, create a function: `function renderEnvelopes() { }` (no parameters). \"Render\" means draw on the page.",
          "Inside it: find the Available amount with `document.getElementById(\"available-amount\")` and set its `textContent` to `formatCents(getAvailable(transactions))`. That runs `getAvailable` first (cents), then `formatCents` turns those cents into dollar text.",
          "At the very bottom of `script.js`, outside every function: call it with `renderEnvelopes();`"
        ],
        gotchas: [
          "Don't put `const` in front of `document.getElementById(...).textContent = ...`. You're changing an element that already exists, not creating a variable; with `const`, the Console shows a `SyntaxError`.",
          "Spell the id with a hyphen, `\"available-amount\"`, exactly like in `index.html`. A different spelling makes `getElementById` return `null`, and the Console shows a `TypeError`.",
          "Without the `renderEnvelopes();` call at the bottom, nothing appears."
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
        ticket: "Make `renderEnvelopes()` also fill the Envelope list: one item (`<li>`) per envelope, showing its name. Balances come in Quest 1-12.",
        conceptReview: [
          {
            "name": "`createElement` and `append`",
            "text": "`document.createElement(\"li\")` makes a new `<li>` element that isn't on the page yet. `append` puts it inside another element, at the end. Inside a `for...of` loop, this makes one element per item.",
            "rows": [
              [
                "const item = document.createElement(\"li\");",
                "a new, empty `<li>` (not on the page yet)"
              ],
              [
                "item.textContent = \"Milk\";",
                "`<li>Milk</li>`"
              ],
              [
                "list.append(item);",
                "the `<li>` appears at the end of `list`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `renderEnvelopes`, below the Available line: find the Envelope list with `document.getElementById(\"envelope-list\")` and store it in a `const`. The quests call this variable `list`: `const list = document.getElementById(\"envelope-list\");`. \"Store it in a variable\" means save it under a name, so the next lines can use that name instead of finding the element again. You can choose another name; the later quests then mean your name wherever they say `list`.",
          "Below that: add a `for...of` loop through `envelopes`: `for (let envelope of envelopes) { }`. The quests call the loop variable `envelope`: it holds the current envelope object on each pass.",
          "Inside the loop: create a new `<li>` with `document.createElement(\"li\")` and store it in a `const`. The quests call this variable `item`: `const item = document.createElement(\"li\");`",
          "Next line: set `item.textContent` to the current envelope's name, `envelope.name`.",
          "Next line: put the `<li>` into the list with `list.append(item);`. `list` is the Envelope list from step 1, and `item` is the `<li>` from step 3. If you named them something else, use your names instead."
        ],
        gotchas: [
          "`getElementById` takes the `id` alone: `\"envelope-list\"`. (`querySelector` is a different function of `document` that needs a `#` in front: `\"#envelope-list\"`. A function that belongs to an object, like these two belong to `document`, is called a method.)",
          "Create the `<li>` inside the loop, so each pass (each run for one envelope) makes a new one. Created outside the loop, you get only one item.",
          "Use `envelope.name` (one object). `envelopes` (the whole array) shows up as `[object Object],[object Object]...`."
        ],
        youShouldSee: "One item per envelope with its name, e.g.\n• rent\n• food\n• travel",
        testYourself: "Firefox DevTools → Inspector:\n<ul id=\"envelope-list\"> has one <li> per envelope.",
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
        ticket: "Make each item show the envelope's name and its balance in dollars, e.g. \"Gas $20.00\".",
        conceptReview: [
          {
            "name": "joining text, and a call inside a call",
            "text": "`+` between pieces of text joins them into one. When a function call sits inside another call's `( )`, the inner one runs first, and its result goes into the outer one.",
            "rows": [
              [
                "\"Gas\" + \" \" + \"$20.00\"",
                "`\"Gas $20.00\"`"
              ],
              [
                "getEnvelopeBalance(\"env-gas\", transactions)",
                "`2000` (cents)"
              ],
              [
                "formatCents(getEnvelopeBalance(\"env-gas\", transactions))",
                "`\"$20.00\"` (inner call first, then outer)"
              ]
            ]
          }
        ],
        acceptance: [
          "Inside the loop, above the `item.textContent` line: create a `const` for the balance text. The quests call it `balanceText`; you can choose another name.",
          "Set it to `formatCents(getEnvelopeBalance(envelope.id, transactions))`: the current envelope's balance in cents, turned into dollar text. `envelope` is the loop variable from Quest 1-11 (`for (let envelope of envelopes)`). If you named it something else, use your name instead.",
          "Change the `item.textContent` line to join three pieces with `+`: `envelope.name + \" \" + balanceText` (the name, a space, and the balance text from step 1)."
        ],
        gotchas: [
          "Check the spelling of `transactions`. A typo makes the Console show `ReferenceError: ... is not defined`."
        ],
        youShouldSee: "Each item shows name and balance, e.g.\n• rent $0.00\n• food $0.00\n• travel -$1.50",
        testYourself: "console.log(formatCents(getEnvelopeBalance(\"env-rent\", transactions)));\n// should match the rent item on the page",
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
        ticket: "Later, `renderEnvelopes()` runs again every time something changes. Each run adds items, so the list has to be emptied first, or the items pile up.",
        conceptReview: [
          {
            "name": "`replaceChildren()`",
            "text": "Calling `replaceChildren()` with nothing inside the `( )` removes everything inside an element. Empty the list once, before the loop adds the new items.",
            "rows": [
              [
                "list.replaceChildren();",
                "`list` is now empty"
              ],
              [
                "renderEnvelopes();\nrenderEnvelopes();",
                "without emptying: every item shows twice"
              ]
            ]
          }
        ],
        acceptance: [
          "In `renderEnvelopes`, right after the line that finds the list, and above the loop: add `list.replaceChildren();`. `list` is the Envelope list variable from Quest 1-11. If you named it something else, use your name instead.",
          "In `index.html`, keep the Available amount (`<p>`) and the Envelope list (`<ul>`) empty: nothing typed between their tags. JavaScript fills them."
        ],
        gotchas: [
          "Put `replaceChildren()` above the loop. Inside the loop, it deletes each item right after adding it, leaving only the last one."
        ],
        youShouldSee: "The page looks the same as before. The difference shows when `renderEnvelopes()` runs twice.",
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
        ticket: "Add a small form to the Envelopes screen: a text box for an envelope name, an Add envelope button, and an empty spot for messages.",
        conceptReview: [
          {
            "name": "form elements, and `for` vs `id`",
            "text": "An attribute is an extra setting in an opening tag, written `name=\"value\"`. `id` gives this element a name. `for` is only used on a `<label>`: its value is the `id` of another element, the one the label describes. So the label points to the input; it doesn't name itself. A `<form>` groups a text box and a button, and a `<button type=\"submit\">` inside it submits the form.",
            "rows": [
              [
                "<input id=\"city-input\" type=\"text\">",
                "a one-line text box whose `id` is `city-input` (`<input>` has no closing tag)"
              ],
              [
                "<label for=\"city-input\">City</label>",
                "a label pointing to `city-input`; clicking City puts the cursor in that box"
              ],
              [
                "<button type=\"submit\">Save</button>",
                "inside a `<form>`: clicking it submits the form"
              ]
            ]
          }
        ],
        acceptance: [
          "In `index.html`, inside `<section id=\"envelopes-screen\">`, above `<ul id=\"envelope-list\">`: add a `<form>` element with the attribute `id=\"add-envelope-form\"`.",
          "Inside the `<form>`: add a `<label>` element with the attribute `for=\"envelope-name-input\"`. Between its tags, type: `Envelope name`",
          "Inside the `<form>`, below the label: add an `<input>` element with 2 attributes: `id=\"envelope-name-input\"` and `type=\"text\"`.",
          "Inside the `<form>`, below the input: add a `<button>` element with the attribute `type=\"submit\"`. Between its tags, type: `Add envelope`",
          "Below `</form>`, still inside the `<section>`: add an empty `<p>` element with the attribute `id=\"envelope-message\"`."
        ],
        example: {
          label: "Shape (different names from yours)",
          code: '<form id="city-form">\n  <label for="city-input">City</label>\n  <input id="city-input" type="text">\n  <button type="submit">Save</button>\n</form>\n<p id="city-message"></p>',
        },
        gotchas: [
          "The label's `for` value and the input's `id` value must be exactly the same text: `envelope-name-input`. If they differ, clicking the label won't move the cursor, and the Label result shows ❌ after Check quest."
        ],
        youShouldSee: "A text box and an Add envelope button above the list. Clicking the button reloads the page for now; Quest 2-2 stops that.",
        testYourself: "Click the words Envelope name:\nthe cursor should jump into the box.",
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
              if (input.required) return fail("no `required` attribute on the input", "the input has `required`", "Remove the `required` attribute. It makes the browser block empty names itself; this app checks for empty names in JavaScript instead (Quest 2-6).");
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
        ticket: "Your first event: when the form is submitted, JavaScript takes over. The page doesn't reload, and a message appears.",
        conceptReview: [
          {
            "name": "events, listeners, and `preventDefault`",
            "text": "An event is something that happens on the page: a click, a key press, a form being submitted. A listener is a function that runs when that event happens. `addEventListener` connects a listener to an element, so the browser runs it each time that event happens on that element. A form's `\"submit\"` event happens when its submit button is clicked or Enter is pressed in the box. After that, the browser reloads the page unless your code stops it. `event.preventDefault()` stops the reload.",
            "rows": [
              [
                "const form = document.getElementById(\"city-form\");\nform.addEventListener(\"submit\", function (event) {\n  event.preventDefault();\n  console.log(\"Saved!\");\n});",
                "submitting prints Saved! and the page doesn't reload"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, above the `renderEnvelopes();` call at the bottom, outside every function: find the form with `document.getElementById(\"add-envelope-form\")` and store it in a `const`. The quests call this variable `form`: `const form = document.getElementById(\"add-envelope-form\");`",
          "Below that: connect a listener for the `\"submit\"` event to the form: `form.addEventListener(\"submit\", function (event) { });`. `form` is the variable from step 1. If you named it something else, use your name instead.",
          "Inside the listener function, first line: `event.preventDefault();`",
          "Next line: find the Envelope message with `document.getElementById(\"envelope-message\")` and set its `textContent` to `\"Submitted\"`. (Quest 2-3 changes this text.)"
        ],
        gotchas: [
          "Listen for `\"submit\"` on the form, not `\"click\"` on the button. `\"submit\"` also catches pressing Enter in the box.",
          "Write `event` between the function's `( )`. Without it, `event.preventDefault()` makes the Console show `ReferenceError: event is not defined`.",
          "Keep the listener outside `renderEnvelopes`. That function runs many times, and each run would connect one more listener, so one submit would run your code several times."
        ],
        youShouldSee: "Type anything and click Add envelope: \"Submitted\" appears under the form, and your text stays in the box (no reload).",
        testYourself: "Press Enter inside the box:\nsame result as clicking the button.",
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
        title: "Get what was typed",
        zone: "Think",
        ticket: "When the form is submitted, show what's in the box, e.g. \"You typed: Pets\".",
        conceptReview: [
          {
            "name": "`value` vs `textContent`",
            "text": "An `<input>`'s `value` property is the text currently typed in the box. Use `value` for an `<input>`, not `textContent`. `textContent` is the text between an opening tag and its closing tag, like `Hi` in `<p>Hi</p>`. An `<input>` has no closing tag, so its `textContent` is always `\"\"` (empty), even when the box has text in it. Put the line that gets the box's `value` inside the listener function (between its `{ }`), so it runs each time the form is submitted.",
            "rows": [
              [
                "document.getElementById(\"city-input\").value",
                "the text in the box, e.g. `\"Rochester\"`"
              ],
              [
                "\"You typed: \" + city",
                "`\"You typed: Rochester\"`"
              ],
              [
                "document.getElementById(\"city-input\").textContent",
                "`\"\"`, always empty for an `<input>`, so use `value`"
              ]
            ]
          }
        ],
        acceptance: [
          "Inside the submit listener, below `event.preventDefault();`: create a `const` that holds the text typed in the box. The quests call it `newName`: `const newName = document.getElementById(\"envelope-name-input\").value;` You can choose another name; Quests 2-5 and 2-6 then mean your name wherever they say `newName`.",
          "Change the message line: set the Envelope message's `textContent` to `\"You typed: \" + newName` instead of `\"Submitted\"`. `newName` is the variable from step 1. If you named it something else, use your name instead."
        ],
        gotchas: [
          "Put the line that gets the box's `value` inside the listener function (between its `{ }`). Code inside the listener runs each time the form is submitted, so it gets the text that's in the box at that moment. Code outside runs only once, when the page loads and the box is still empty, so it gets `\"\"`.",
          "Keep the space after the colon in `\"You typed: \"`, or the message shows `You typed:Pets`."
        ],
        youShouldSee: "Type Pets and click Add envelope: the message says You typed: Pets.",
        testYourself: "Try a few different names;\nthe message changes each time.",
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
        ticket: "Write `createEnvelope(name)`: it builds a new envelope object with a unique `id`, ready to be added to the list in Quest 2-5.",
        conceptReview: [
          {
            "name": "a function that returns an object, and unique ids",
            "text": "A function can build an object and `return` it. `crypto.randomUUID()` returns random id text that's different every time it's called, so two envelopes never share an `id`.",
            "rows": [
              [
                "function makeBook(title) {\n  return { title: title, pages: 0 };\n}\nmakeBook(\"Emma\")",
                "`{ title: \"Emma\", pages: 0 }`"
              ],
              [
                "crypto.randomUUID()",
                "`\"3b1f9c2e-…\"` (different every call)"
              ],
              [
                "\"book-\" + crypto.randomUUID()",
                "`\"book-3b1f9c2e-…\"`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, outside every function and listener: create a function: `function createEnvelope(name) { }`.",
          "Inside it: `return` a new object with 3 properties: `id` set to `\"env-\" + crypto.randomUUID()`, `name` set to the `name` parameter, and `targetCents` set to `null`.",
          "Only build and return the object. Adding it to `envelopes` is Quest 2-5."
        ],
        gotchas: [
          "`name: name` is correct: the property is called `name`, and its value is the parameter, also called `name`.",
          "`crypto.randomUUID()` only works on Live Server (or https). With a double-clicked file, the Console shows `TypeError: crypto.randomUUID is not a function`."
        ],
        youShouldSee: "Nothing new on the page yet.",
        testYourself: "console.log(createEnvelope(\"Pets\"));\n// { id: \"env-…\", name: \"Pets\", targetCents: null }",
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
        ticket: "Make the form really add the envelope: it goes into `envelopes`, the page updates to show it, and the box empties.",
        conceptReview: [
          {
            "name": "`push`, and updating the page",
            "text": "`push` adds an item to the end of an array. `const` stops you from replacing the whole array, but you can still change what's inside it. Changing `envelopes` doesn't change the page by itself. After changing it, call `renderEnvelopes()`: it builds the list on the page again from `envelopes`, so the page shows the change.",
            "rows": [
              [
                "const books = [];\nbooks.push({ title: \"Emma\" });",
                "`books` now has 1 item"
              ],
              [
                "input.value = \"\";",
                "empties the text box"
              ]
            ]
          }
        ],
        acceptance: [
          "In the submit listener, directly below the line from Quest 2-3 that creates `newName`, `const newName = document.getElementById(\"envelope-name-input\").value;`: add the new envelope with `envelopes.push(createEnvelope(newName));`. `newName` is the `const` you created in Quest 2-3 to hold the text typed in the box. If you named it something else, use your name instead.",
          "Next line: call `renderEnvelopes();` so the page shows it.",
          "Next line: empty the box with `document.getElementById(\"envelope-name-input\").value = \"\";`. Here `.value` is on the left side of `=`, so this line sets (changes) the text in the box. In the `newName` line, `.value` is on the right side of `=`, so that line gets the text.",
          "Change the message line to set the Envelope message's `textContent` to `\"Added: \" + newName` (`newName` is the same variable from Quest 2-3)."
        ],
        gotchas: [
          "`push` first, then `renderEnvelopes()`. In the other order, `renderEnvelopes()` builds the page before the new envelope is in `envelopes`, so it doesn't appear.",
          "Changes disappear when you reload the page. That's expected: saving comes in Chapter 3."
        ],
        youShouldSee: "Type Pets and click Add envelope: \"Pets $0.00\" appears at the bottom of the list, the box empties, and the message says Added: Pets.",
        testYourself: "After adding, type envelopes in the Console and press Enter:\nthe new envelope is the last item.",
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
        ticket: "Stop empty names: submitting an empty box (or only spaces) adds nothing, and a message asks for a name instead.",
        conceptReview: [
          {
            "name": "`trim()`, and stopping early with `return`",
            "text": "`trim()` removes spaces from the start and end of text. `return` inside the listener ends the listener early: nothing below it runs. Here that's exactly what you want: stop before adding.",
            "rows": [
              [
                "\"  Pets \".trim()",
                "`\"Pets\"`"
              ],
              [
                "\"   \".trim()",
                "`\"\"` (empty text)"
              ],
              [
                "if (city === \"\") {\n  message.textContent = \"Type a city.\";\n  return;\n}",
                "when `city` is empty: show the message and stop"
              ]
            ]
          }
        ],
        acceptance: [
          "Find the line you wrote in Quest 2-3 that creates `newName`: `const newName = document.getElementById(\"envelope-name-input\").value;` Add `.trim()` right after `.value`, before the `;`. The line becomes: `const newName = document.getElementById(\"envelope-name-input\").value.trim();`. `.trim()` removes spaces at the start and end of the typed text. If you named `newName` something else, it's the line that creates your variable.",
          "Directly below that `newName` line: add `if (newName === \"\") { }`. `newName` is the `const` from Quest 2-3 that holds the text typed in the box. If you named it something else, use your name instead.",
          "Inside that `if`: set the Envelope message's `textContent` to `\"Type a name for the envelope.\"`, then write `return;`",
          "Leave the add code below as it is. It only runs when there's a name, because `return` stops the listener first."
        ],
        gotchas: [
          "Your listener has two lines with `.value` in them. Add `.trim()` only to the line that creates `newName`, where `.value` is on the right side of `=` (it gets the text). Not to the line that empties the box, `... .value = \"\";`, where `.value` is on the left side of `=` (it sets the text).",
          "Here `return` is the goal: it stops the listener, so nothing gets added. (In Quest 1-9, `return` inside the loop was a bug, because the loop had to see every item.)",
          "The message must match exactly, with the capital T and the period: `Type a name for the envelope.`"
        ],
        youShouldSee: "Click Add envelope with an empty box: nothing is added, and the message says Type a name for the envelope.",
        testYourself: "Type \"  Pets  \" (spaces around it) and add it:\nit's added as Pets.",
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
        ticket: "Give each envelope item a Rename button. It doesn't do anything yet; that's Quest 2-8.",
        conceptReview: [
          {
            "name": "an element inside an element, and `className`",
            "text": "You can `append` a new element inside another new element, not just inside the list. The `className` property sets an element's `class` attribute. (JavaScript can't use the word `class` for this, because `class` already means something else in JavaScript.) Set the `<li>`'s `textContent` before adding the button; setting it afterwards erases the button.",
            "rows": [
              [
                "const item = document.createElement(\"li\");\nitem.textContent = \"Milk\";\nconst button = document.createElement(\"button\");\nbutton.textContent = \"Edit\";\nbutton.className = \"edit-button\";\nitem.append(button);",
                "`<li>Milk<button class=\"edit-button\">Edit</button></li>`"
              ]
            ]
          }
        ],
        acceptance: [
          "In the loop in `renderEnvelopes`, below the `item.textContent` line: create a `<button>` with `document.createElement(\"button\")` and store it in a `const`. The quests call it `renameButton`: `const renameButton = document.createElement(\"button\");`",
          "Next line: set its `textContent` to `\"Rename\"`.",
          "Next line: set its `className` to `\"rename-button\"`.",
          "Next line: put the button into the `<li>` (not into the list): `item.append(renameButton);`. `item` is the `<li>` variable from Quest 1-11, and `renameButton` is the button from step 1. If you named them something else, use your names instead."
        ],
        gotchas: [
          "Append the button to the `<li>`, so each envelope gets its own button. Appended to the list, the buttons end up outside the items, and Check quest shows ❌.",
          "Keep the `<li>`'s `textContent` line above the button code, or the button disappears."
        ],
        youShouldSee: "Each item: name, balance and a Rename button, e.g. rent $0.00 [Rename].",
        testYourself: "Firefox DevTools → Inspector:\neach <li> has a <button class=\"rename-button\"> inside it.",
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
        ticket: "Make the Rename button work: clicking it asks for a new name and changes that envelope's name.",
        conceptReview: [
          {
            "name": "a click listener in the loop, `prompt`, and changing a property",
            "text": "The loop runs once per envelope, and each run connects a listener to that envelope's Rename button. Inside that listener, `envelope` still means the envelope from that same run, so each button renames its own envelope. `prompt` shows a pop-up box asking for text, and returns what the person typed. Setting a property, like `book.title = \"Dune\"`, changes that object.",
            "rows": [
              [
                "button.addEventListener(\"click\", function () {\n  console.log(book.title);\n});",
                "clicking this button prints this book's title"
              ],
              [
                "prompt(\"New title:\", \"Emma\")",
                "a pop-up box with Emma already typed in; returns the text the person typed"
              ],
              [
                "book.title = \"Dune\";",
                "this book object's `title` is now `\"Dune\"`"
              ]
            ]
          }
        ],
        acceptance: [
          "In the loop, below the Rename button code: connect a listener for the `\"click\"` event to the Rename button: `renameButton.addEventListener(\"click\", function () { });`. `renameButton` is the button variable from Quest 2-7. If you named it something else, use your name instead.",
          "Inside the listener: `const typedName = prompt(\"New name for \" + envelope.name + \":\", envelope.name);` This creates a new `const`, `typedName`, that holds what the person types in the pop-up box. The second value inside `prompt( )` fills the box with the current name. `envelope` is the loop variable from Quest 1-11 (`for (let envelope of envelopes)`).",
          "Next line: set `envelope.name` to `typedName` (the `const` from step 2).",
          "Next line: call `renderEnvelopes();` so the page shows the new name."
        ],
        gotchas: [
          "Write the loop as `for (let envelope of envelopes)`, with `let`. With `var`, every button would rename the last envelope.",
          "Cancel and blank names come in Quest 2-9. For now, clicking Cancel sets the name to `null`.",
          "Changes disappear when you reload the page. That's expected: saving comes in Chapter 3."
        ],
        youShouldSee: "Click Rename on rent, type Housing, click OK: the item now says Housing.",
        testYourself: "After renaming, type envelopes in the Console:\nthat object's name changed.",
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
        ticket: "Clicking Cancel, or OK with a blank name, leaves the name as it was. Spaces around a new name are removed.",
        conceptReview: [
          {
            "name": "`prompt` returns `null` on Cancel",
            "text": "When the person clicks Cancel, `prompt` returns `null` instead of text. Check for `null` first: `null` has no `trim()`, so calling `.trim()` on it causes an error.",
            "rows": [
              [
                "click OK after typing Dune",
                "`prompt` returns `\"Dune\"`"
              ],
              [
                "click Cancel",
                "`prompt` returns `null`"
              ],
              [
                "if (answer === null) {\n  return;\n}",
                "stops the listener: nothing changes"
              ]
            ]
          }
        ],
        acceptance: [
          "In the Rename button's click listener, directly below the `prompt` line: add `if (typedName === null) { return; }`. `typedName` is the `const` from Quest 2-8 that holds what the person typed.",
          "Below that: create a new `const` that holds the typed name without spaces at the start and end. The quests call it `cleanName`: `const cleanName = typedName.trim();`",
          "Below that: add `if (cleanName === \"\") { return; }`",
          "Change the rename line to `envelope.name = cleanName;` (it used `typedName` before)."
        ],
        gotchas: [
          "Check for `null` before calling `.trim()`. Otherwise, clicking Cancel makes the Console show `TypeError: typedName is null`."
        ],
        youShouldSee: "Click Rename, then Cancel: nothing changes, and there's no error in the Console.",
        testYourself: "Click Rename, delete all the text, click OK:\nthe name stays the same.",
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
        ticket: "Give each envelope item a Delete button next to Rename. It doesn't do anything yet.",
        conceptReview: [
          {
            "name": "same pattern as Quest 2-7",
            "text": "This is the Rename button pattern again, with different text and a different `className`. Repeating a pattern you already know is how it sticks.",
            "rows": [
              [
                "deleteButton.textContent = \"Delete\";\ndeleteButton.className = \"delete-button\";",
                "a Delete button with its own class"
              ]
            ]
          }
        ],
        acceptance: [
          "In the loop, below the Rename button code: create a second `<button>` and store it in a `const`. The quests call it `deleteButton`: `const deleteButton = document.createElement(\"button\");`",
          "Next line: set its `textContent` to `\"Delete\"`.",
          "Next line: set its `className` to `\"delete-button\"`.",
          "Next line: put the button into the `<li>`: `item.append(deleteButton);` (`item` is the `<li>` variable from Quest 1-11)."
        ],
        gotchas: [
          "Give it a different variable name from the Rename button's. Reusing `renameButton` makes the Console show `SyntaxError: redeclaration of const renameButton`."
        ],
        youShouldSee: "Each item: name, balance, [Rename] [Delete].",
        testYourself: "Firefox DevTools → Inspector:\neach <li> has both buttons.",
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
        ticket: "Make the Delete button work: clicking it removes that envelope from `envelopes` and from the page. (The rule that protects envelopes with transactions comes in Quest 2-13.)",
        conceptReview: [
          {
            "name": "`indexOf` and `splice`",
            "text": "`indexOf` finds an item's position (its index) in an array. `splice(index, 1)` removes 1 item at that position.",
            "rows": [
              [
                "const fruits = [\"apple\", \"pear\", \"fig\"];\nfruits.indexOf(\"pear\")",
                "`1` (positions start at 0)"
              ],
              [
                "fruits.splice(1, 1);",
                "`fruits` is now `[\"apple\", \"fig\"]`"
              ]
            ]
          }
        ],
        acceptance: [
          "In the loop, below the Delete button code: connect a `\"click\"` listener to the Delete button, the same way as the Rename button's: `deleteButton.addEventListener(\"click\", function () { });`. `deleteButton` is the button variable from Quest 2-10. If you named it something else, use your name instead.",
          "Inside the listener: find the envelope's position with `const index = envelopes.indexOf(envelope);`. This creates a new `const`, `index`, that holds the position. `envelope` is the loop variable from Quest 1-11.",
          "Next line: remove it with `envelopes.splice(index, 1);`",
          "Next line: set the Envelope message's `textContent` to `\"Deleted: \" + envelope.name`.",
          "Next line: call `renderEnvelopes();`"
        ],
        gotchas: [
          "`splice(index, 1)`: the `1` means remove one item. Without it, `splice` removes everything from that position to the end.",
          "Changes disappear when you reload the page. That's expected: saving comes in Chapter 3."
        ],
        youShouldSee: "Click Delete on an envelope: it disappears, and the message says Deleted: plus its name.",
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
        ticket: "Write `hasTransactions(targetEnvelopeId, transactions)`: it returns `true` if any transaction uses that envelope, and `false` if none do. Quest 2-13 uses it to protect envelopes from being deleted.",
        conceptReview: [
          {
            "name": "returning early from a loop, on purpose",
            "text": "To answer a yes/no question about a list, `return true` as soon as one match is found: the answer is already yes, so there's no need to look further. If the loop finishes without a match, `return false` after it.",
            "rows": [
              [
                "function hasRed(scores) {\n  for (let score of scores) {\n    if (score.team === \"red\") {\n      return true;\n    }\n  }\n  return false;\n}",
                "stops at the first red and returns `true`; with no red, returns `false`"
              ]
            ]
          }
        ],
        acceptance: [
          "In `script.js`, outside every function: create a function: `function hasTransactions(targetEnvelopeId, transactions) { }`.",
          "Inside it: add a `for...of` loop through `transactions`.",
          "Inside the loop, Row 1: `if` the transaction's `type` is `\"purchase\"` `&&` its `envelopeId === targetEnvelopeId` → `return true;`",
          "Row 2: `else if` the `type` is `\"move\"` `&&` its `fromEnvelopeId === targetEnvelopeId` → `return true;`",
          "Row 3: `else if` the `type` is `\"move\"` `&&` its `toEnvelopeId === targetEnvelopeId` → `return true;`",
          "Below the loop's closing `}`: `return false;`"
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
          "Here `return true` inside the loop is the goal (unlike Quest 1-9, where every item had to be counted).",
          "Put `return false;` after the loop's closing `}`, not in an `else` inside the loop. Inside, it would stop at the first transaction that doesn't match."
        ],
        youShouldSee: "Nothing new on the page.",
        testYourself: "console.log(hasTransactions(\"env-rent\", transactions));\n// true or false, for one of YOUR envelope ids",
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
        ticket: "Protect envelopes that have transactions: deleting one would break the history, so clicking Delete on it shows a message instead.",
        conceptReview: [
          {
            "name": "your own true/false function in an `if`",
            "text": "A function that returns `true` or `false` can go straight into an `if`. The code inside runs only when the function returns `true`.",
            "rows": [
              [
                "if (hasRed(scores)) {\n  console.log(\"Red team played\");\n}",
                "prints only when `hasRed` returns `true`"
              ]
            ]
          }
        ],
        acceptance: [
          "In the Delete button's click listener, as the first lines (above `indexOf`): add `if (hasTransactions(envelope.id, transactions)) { }`.",
          "Inside that `if`: set the Envelope message's `textContent` to `\"Can't delete \" + envelope.name + \": it has transactions.\"`, then write `return;`",
          "Leave the rest as it is: envelopes without transactions still get deleted."
        ],
        gotchas: [
          "The message contains an apostrophe (`Can't`), so wrap that text in double quotes `\" \"`. Single quotes `' '` would end the text at the apostrophe, and the Console shows a `SyntaxError`.",
          "Keep the check above `splice`, so nothing gets removed."
        ],
        youShouldSee: "Click Delete on an envelope with transactions: it stays, and the message explains why. A new envelope from the form can still be deleted.",
        testYourself: "Add an envelope with the form and delete it (works).\nThen click Delete on a sample envelope that has a transaction.",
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
