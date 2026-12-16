# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Tue Dec 15, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and **all of Chapter 2** (add, rename, delete envelopes; envelopes with transactions can't be deleted).
- **Chapter 3 so far:** step 1 done, the **Money in form** shows on the page (its button doesn't log anything yet).
- **Next:** Chapter 3, step 2: **read the Money in form** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 15:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes, each with Rename and Delete buttons: `Rent $0.00 [Rename] [Delete]`, `Food -$640.00 …`, `Travel $550.00 …` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00 [Rename] [Delete]`, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |
| Click Rename on Rent, type `Housing`, OK | The list shows `Housing $0.00 [Rename] [Delete]` |
| Click Rename, then Cancel, or leave it blank | Nothing changes |
| Click Rename, type `  Housing  `, OK | Renamed to `Housing`, without the spaces |
| Click Delete on Food | Food stays. Message: `Can't delete Food: it has transactions.` |
| Click Delete on Travel | Travel stays. Message: `Can't delete Travel: it has transactions.` |
| Click Delete on Rent | Rent disappears. Message: `Deleted: Rent` |
| Add Pets, click Delete on Pets | Pets disappears. Message: `Deleted: Pets` |
| Rename Food to `Groceries`, click Delete on it | It stays. Message: `Can't delete Groceries: it has transactions.` |
| After any of these | Available stays **$4,190.00** |
| Look below the envelope list | `Amount` box, `Description` box, `Add money` button |
| Click the word `Amount` / `Description` | The cursor jumps into that box |
| Console: `document.getElementById("money-in-amount").inputMode` | `"decimal"` (number pad on a phone) |
| Click `Add money` | The page reloads and the address gets a `?`. Expected until step 2 adds a submit listener |

New envelopes, renames and deletes are undone when you reload the page. That's expected: saving comes later in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents` |
| 7–11 | `transactions` | array of transaction objects | Your sample money in, moves and purchases |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–25 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 27–35 | `getMoneyIn(transactions)` | function (practice) | Adds up only `"money in"`. The app doesn't use it |
| 37–47 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 49–64 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 66–73 | `hasTransactions(targetEnvelopeId, transactions)` | function | `true` as soon as one transaction's `envelopeId`, `toEnvelopeId` or `fromEnvelopeId` matches; `false` if none do |
| 75–115 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with working Rename and Delete buttons) per envelope |
| 77 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 79 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 80 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 81 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 83 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 87–98 | the Rename click listener | arrow function connected to `renameButton` | Asks for a name, stops on Cancel or a blank name, otherwise changes `envelope.name` and rebuilds the page |
| 88 | `typedName` | variable (inside the Rename listener) | What `prompt` returned: the typed text, or `null` if Cancel was clicked |
| 92 | `cleanName` | variable (inside the Rename listener) | `typedName` without spaces at the start and end |
| 99 | `deleteButton` | variable (inside the loop) | The current envelope's Delete button, `<button class="delete-button">` |
| 103–112 | the Delete click listener | arrow function connected to `deleteButton` | Stops with `Can't delete <name>: it has transactions.` if the envelope is used; otherwise removes it, shows `Deleted: <name>`, rebuilds the page |
| 104–107 | the protection `if` | inside the Delete listener | Calls `hasTransactions(envelope.id, transactions)`; if `true`, shows the message and `return`s |
| 108 | `index` | variable (inside the Delete listener) | This envelope's position in `envelopes`, from `indexOf` |
| 117 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 118–129 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 120 | `inputValue` | variable (inside the submit listener) | The text typed in the box, with spaces at the start and end removed |
| 130 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 132–134 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| Lines | id / class | Element | What it's for |
|---|---|---|---|
| 11–22 | `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| 12–13 | `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| 14–18 | `add-envelope-form` | `<form>` | The add-envelope form |
| 16 | `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| 19 | `envelope-message` | `<p>` | Messages like `Added: Pets`, `Deleted: Pets`, `Can't delete Food: …` |
| 20–21 | `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| — | class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |
| — | class `delete-button` | `<button>` | One Delete button inside each envelope's `<li>`. JavaScript creates them |
| 23–32 | `activity-screen` | `<section>` | Holds the Money in form. Later: the whole Activity screen |
| 24–30 | `money-in-form` | `<form>` | The Money in form |
| 26 | `money-in-amount` | `<input inputmode="decimal">` | The Amount box. Phones show a number pad |
| 28 | `money-in-description` | `<input>` | The Description box |
| 29 | — | `<button type="submit">` | `Add money` |
| 31 | `money-in-message` | `<p>` | Messages for the Money in form. Empty for now |
| 33 | — | `<script src="script.js">` | Loads your JavaScript, last thing inside `<body>` |

## Small fixes

None open. (Dec 14: empty lines added around `hasTransactions`.)

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your submit listener (line 125) uses `createEnvelope`, which is written below it (line 132). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

### Worth knowing: `() => { }` vs `function () { }`

Your click listeners (lines 87 and 103) are arrow functions, `() => { }`. Your submit listener (line 118) uses `function (event) { }`. For these listeners they work the same way; arrow functions are just a shorter way to write a function.

### Worth knowing: why `envelope.name` still works after `splice` (line 110)

`splice` on line 109 takes the envelope object out of the array, but the `envelope` variable still holds that object. So line 110 can still read its name.

---


## Next step (Chapter 3, step 2): Read the Money in form

Connect a submit listener to the Money in form. It stops the page from reloading and gets the text typed in both boxes. For now it only shows that text in the Console, so you can see that it reads the boxes correctly. The next step turns the amount text into cents.

### No new concept in this step

Everything here is something you've already written in your add-envelope submit listener (lines 117–129). This step uses those same pieces on a second form.

```js
117  const envForm = document.getElementById("add-envelope-form")
118  envForm.addEventListener("submit", function (event) {
119    event.preventDefault();
120    const inputValue = document.getElementById("envelope-name-input").value.trim();
```

### Where

File `script.js`, between the end of your add-envelope submit listener and the first `renderEnvelopes();` call:

```js
129  });
130  renderEnvelopes();
```

### What to write

1. **Create** a `const` called `moneyInForm`, set to `document.getElementById("money-in-form")`. Same as `envForm` on line 117.
2. **Connect** a `"submit"` listener to `moneyInForm` with `function (event) { }`, the same as line 118.
3. Inside it, first line: **call** `event.preventDefault();`. It stops the browser's built-in behavior, which reloads the page when a form is submitted.
4. Next: **create** a `const` called `amountText`, set to the text in the Amount box with the spaces at the start and end removed: `document.getElementById("money-in-amount").value.trim()`.
5. Next: **create** a `const` called `descriptionText`, set the same way from the `money-in-description` box.
6. Next: **write** `console.log("Amount:", amountText, "Description:", descriptionText);`. This line is temporary. A later step replaces it.

**Look-alike reminder:** `.value` is the text **typed in a box** (`<input>`). `.textContent` is the text **inside an element** like `<p>`. For reading what someone typed, it's always `.value`.

### Why there

- **When it runs:** line 118's listener and your new one are connected once, when the page loads. The code **inside** your new listener runs later, each time someone clicks `Add money` or presses Enter in one of its boxes.
- **Next to the other form listener:** it keeps both forms' code together. It also works anywhere after the form exists, and the form exists because `<script>` is the last thing in `<body>`.
- **`preventDefault()` first:** if a later line has an error, the reload is already stopped, so you can still read the error in the Console instead of watching it vanish.

### Checks

Reload the page and open the Console.

| Do this | Expected |
|---|---|
| Type `12.50` in Amount, `paycheck` in Description, click `Add money` | The page does **not** reload. Console: `Amount: 12.50 Description: paycheck` |
| Press Enter while the cursor is in the Description box | The same Console line again |
| Type `  12.50  ` (spaces around it), click `Add money` | Console: `Amount: 12.50 Description: paycheck` (no spaces) |
| Empty both boxes, click `Add money` | Console: `Amount:  Description: ` (nothing after either label). Expected: the input checks come in step 4 |
| Look at Available | Still **$4,190.00**. Expected: logging the money comes in step 5 |
| Add envelope, Rename, Delete | Work the same as before |

**Gotcha:** if the Console shows `Uncaught TypeError: Cannot read properties of null (reading 'addEventListener')` when the page loads, the id in step 1 doesn't match `money-in-form` exactly. That error also stops the rest of your script, so the envelope list may be empty too.

**Gotcha:** if the page still reloads and the Console line flashes and disappears, `event.preventDefault();` is missing. Check that it's the first line inside the listener and spelled exactly, with the `()` and `;`.

**Commit message suggestion:** `Read the Money in form on submit`

---

## Coming up (rest of Chapter 3)

- **Step 3, dollars → cents:** turn text like `"12.50"` into `1250`
- **Step 4, input checks:** reject an empty amount, `0`, a negative number, text, or more than 2 decimal places, with a plain message in `money-in-message`
- **Step 5, log it:** create a `"money in"` transaction (with today's date), add it to `transactions`, rebuild the page so Available goes up
- **Step 6, save** everything to `localStorage` under the key `envelope-budget`
- **Step 7, load** it back when the page opens, so changes survive a reload
