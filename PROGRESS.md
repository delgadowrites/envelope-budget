# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sat Dec 12, 2026_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and Chapter 2 up to **rejecting an empty name**.
- **Next:** add a **Rename button** to each envelope (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 12:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes: `Rent $0.00`, `Food -$640.00`, `Travel $550.00` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00` to the list, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |

New envelopes disappear when you reload the page. That's expected: saving comes in Chapter 3.

## Map of your code (`script.js`)

| Lines | Name | What it is | What it does |
|---|---|---|---|
| 1–5 | `envelopes` | array of envelope objects | Your sample envelopes. Each has `id`, `name`, `targetCents` |
| 7–11 | `transactions` | array of transaction objects | Your sample money in, moves and purchases |
| 13–17 | `formatCents(cents)` | function | Turns cents into dollar text: `1250` → `"$12.50"` |
| 19–25 | `getTotalCents(transactions)` | function (practice) | Adds up every `amountCents`. The app doesn't use it |
| 27–35 | `getMoneyIn(transactions)` | function (practice) | Should add up only `"money in"`. **Has a bug**, see below. The app doesn't use it |
| 37–47 | `getAvailable(transactions)` | function | Money in − money moved out of Available |
| 49–64 | `getEnvelopeBalance(targetEnvelopeId, transactions)` | function | One envelope's balance: moved in − moved out − spent |
| 66–76 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` per envelope |
| 68 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 70 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 71 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 72 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 78 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 79–90 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 81 | `inputValue` | variable (inside the listener) | The text typed in the box, with spaces at the start and end removed |
| 91 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 93–95 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| id | Element | What it's for |
|---|---|---|
| `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| `add-envelope-form` | `<form>` | The add-envelope form |
| `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| `envelope-message` | `<p>` | Messages like `Added: Pets` |
| `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |

## Small fixes to do sometime (not urgent)

1. **`getMoneyIn`, line 31:** `total += amountCents;` → `amountCents` on its own isn't a variable, so calling this function stops with `ReferenceError: amountCents is not defined`. It needs to be the current transaction's `amountCents`. Compare it with line 22 in `getTotalCents`. The app doesn't use this function, so nothing on the page breaks.
2. **`index.html`, line 24:** the `<script src="script.js">` tag is after `</body>`. Browsers still run it, but the correct place is just above `</body>`, inside it.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your listener (line 86) uses `createEnvelope`, which is written below it (line 93). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

---

## Next step: Add a Rename button to each envelope

Each envelope in the list gets a **Rename** button. Clicking it doesn't do anything yet; that's the step after this one.

**Where:** in `renderEnvelopes`, inside the `for` loop, between these two lines:

```js
    item.textContent = envelope.name + " " + balanceText;   // line 73
    list.append(item);                                       // line 74
```

**What to write** (4 lines, in this order):

1. Create a `<button>` element and store it in a `const` called `renameButton`.
2. Set `renameButton`'s text to `Rename`.
3. Set `renameButton`'s `className` to `"rename-button"`. `className` is how JavaScript sets an element's `class` attribute (JavaScript can't use the word `class` for this, because `class` already means something else in JavaScript).
4. Put the button inside the `<li>`: append `renameButton` to `item`, not to `list`.

**Why between lines 73 and 74:**
- **After line 73:** setting `item.textContent` replaces everything inside the `<li>`. If the button were added first, line 73 would erase it.
- **Before line 74:** the button goes into the `<li>` first, then the finished `<li>` goes into the list.

**Checks:**

| Do this | Expected |
|---|---|
| Save, refresh the page | Each envelope shows its name, balance and a Rename button: `Rent $0.00 [Rename]` |
| Add an envelope called `Pets` | `Pets $0.00 [Rename]` also has a button (because `renderEnvelopes()` builds every item again) |
| Firefox DevTools → Inspector, open the list | Each item looks like `<li>Rent $0.00<button class="rename-button">Rename</button></li>` |
| In the Console: `document.querySelectorAll(".rename-button").length` | `3` (one per envelope; `4` after adding Pets) |
| Click a Rename button | Nothing happens yet. That's expected |

**Commit message suggestion:** `Add a Rename button to each envelope`

---

## Coming up (Chapter 2, rest)

1. **Rename on click:** clicking Rename asks for a new name (`prompt`) and changes that envelope's name
2. **Cancel and blank names:** Cancel or an empty name leaves the name as it was
3. **Delete button** on each envelope
4. **Delete on click:** removes that envelope
5. **`hasTransactions(targetEnvelopeId, transactions)`:** `true` if any transaction uses that envelope
6. **Protect envelopes with transactions:** Delete shows `Can't delete <name>: it has transactions.` instead of deleting

Then **Chapter 3:** logging money in from the page, and **saving to `localStorage`**, so changes survive a reload.
