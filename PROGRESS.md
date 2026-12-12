# Envelope Budget: Progress

Open this file first when you come back. It says what works, what each part of your code is, and exactly what to do next.

_Last updated: Sat Dec 12, 2026 (evening)_

---

## Where you are

- **Done:** Chapter 1 (envelopes and balances show on the page) and Chapter 2 up to the **Rename button** (it shows; clicking it doesn't do anything yet).
- **Next:** make **Rename work on click** (details at the bottom).
- **roadmap.sh:** all 15 JavaScript Foundations lessons done, including Just Enough Browser JavaScript (the DOM, events).

## What works right now

Checked by running your code on Dec 12:

| You do | The page does |
|---|---|
| Open the page | Shows Available **$4,190.00** and 3 envelopes, each with a Rename button: `Rent $0.00 [Rename]`, `Food -$640.00 [Rename]`, `Travel $550.00 [Rename]` |
| Type `Pets`, click Add envelope | Adds `Pets $0.00 [Rename]`, empties the box, message: `Added: Pets` |
| Type `  Pets  ` (spaces around it) | Adds it as `Pets`, without the spaces |
| Click Add envelope with an empty box, or only spaces | Adds nothing, message: `Type a name for the envelope.` |
| Click a Rename button | Nothing yet (that's the next step) |

New envelopes disappear when you reload the page. That's expected: saving comes in Chapter 3.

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
| 66–80 | `renderEnvelopes()` | function | Builds the page: shows Available, empties the list, then adds one `<li>` (with a Rename button) per envelope |
| 68 | `list` | variable (inside `renderEnvelopes`) | The Envelope list, `<ul id="envelope-list">` |
| 70 | `envelope` | loop variable (inside `renderEnvelopes`) | The current envelope object on each pass of the loop |
| 71 | `item` | variable (inside the loop) | The new `<li>` for the current envelope |
| 72 | `balanceText` | variable (inside the loop) | The current envelope's balance as dollar text, e.g. `"$550.00"` |
| 74 | `renameButton` | variable (inside the loop) | The current envelope's Rename button, `<button class="rename-button">` |
| 82 | `envForm` | variable | The form, `<form id="add-envelope-form">` |
| 83–94 | the submit listener | function connected to `envForm` | Runs each time the form is submitted (button click or Enter) |
| 85 | `inputValue` | variable (inside the listener) | The text typed in the box, with spaces at the start and end removed |
| 95 | `renderEnvelopes();` | function call | Builds the page once when it first loads |
| 97–99 | `createEnvelope(name)` | function | Returns a new envelope object: `{ id: "env-…", name: name, targetCents: null }` |

### Page elements (`index.html`)

| id / class | Element | What it's for |
|---|---|---|
| `envelopes-screen` | `<section>` | Holds everything on the Envelopes screen |
| `available-amount` | `<p>` | Available, in dollars. JavaScript fills it |
| `add-envelope-form` | `<form>` | The add-envelope form |
| `envelope-name-input` | `<input>` | The box where you type a new envelope's name |
| `envelope-message` | `<p>` | Messages like `Added: Pets` |
| `envelope-list` | `<ul>` | The envelope list. JavaScript fills it |
| class `rename-button` | `<button>` | One Rename button inside each envelope's `<li>`. JavaScript creates them |

## Small fixes

Both fixed on Dec 12: `getMoneyIn` now uses `transaction.amountCents`, and the `<script>` tag is inside `<body>`.

### Worth knowing: why `createEnvelope` works even though it's at the bottom

Your listener (line 90) uses `createEnvelope`, which is written below it (line 97). It still works because JavaScript reads every `function name() { }` declaration before it runs any code. That's called hoisting. It only applies to functions written with the `function` keyword, not to `const` variables.

---

## Next step: Rename on click

Clicking an envelope's Rename button asks for a new name in a pop-up box, then changes that envelope's name on the page.

### New concept: `prompt`

`prompt` shows a pop-up box with a message, a text box, and OK / Cancel buttons. It returns the text the person typed when they click OK. The second value inside `prompt( )` is text that's already filled in when the box opens.

| Code | Result |
|---|---|
| `prompt("Your city?", "Rochester")` | Pop-up says `Your city?`, with `Rochester` already typed in the box |
| Person changes it to `Buffalo`, clicks OK | `prompt` returns `"Buffalo"` |
| Person clicks Cancel | `prompt` returns `null` (the step after this one handles that) |

**Where:** in `renderEnvelopes`, inside the `for` loop, between these two lines:

```js
    item.append(renameButton);   // line 77
    list.append(item);           // line 78
```

**What to write:**

1. Connect a `"click"` listener to `renameButton`, the same way your submit listener is connected to `envForm` on line 83, but with the event `"click"`. This one doesn't need `event` between its `( )`, because there's no default behavior to stop.
2. Inside the listener, first line: create a `const` called `typedName` and set it to:
   `prompt("New name for " + envelope.name + ":", envelope.name)`
   That opens a pop-up like `New name for Rent:` with `Rent` already typed in the box.
3. Next line: set `envelope.name` to `typedName`. That changes the `name` property of this envelope object inside your `envelopes` array.
4. Next line: call `renderEnvelopes();`. Changing `envelope.name` doesn't change the page by itself; `renderEnvelopes()` builds the list again from `envelopes`, so the new name shows.

**Why each button renames its own envelope:** the loop runs once per envelope. On each pass, `envelope` holds that pass's envelope, and the listener created during that pass keeps using that same `envelope` when it's clicked later. So Rent's button changes Rent, Food's button changes Food. This works because the loop is written with `let` (line 70).

**Checks:**

| Do this | Expected |
|---|---|
| Click Rename on Rent | Pop-up: `New name for Rent:` with `Rent` already in the box |
| Type `Housing`, click OK | The list shows `Housing $0.00 [Rename]` |
| Console: `envelopes[0].name` | `"Housing"` |
| Click Rename on Housing again | The pop-up now says `New name for Housing:` |
| Add `Pets`, then rename it to `Dog` | `Dog $0.00 [Rename]` |
| Click Rename, then Cancel | The name shows as `null`. That's expected for now; the next step fixes it |
| Reload the page | Names go back to Rent, Food, Travel. Expected: saving comes in Chapter 3 |

**Commit message suggestion:** `Rename an envelope when its Rename button is clicked`

---

## Coming up (Chapter 2, rest)

1. **Cancel and blank names:** Cancel (`null`) or an empty name leaves the name as it was
2. **Delete button** on each envelope
3. **Delete on click:** removes that envelope
4. **`hasTransactions(targetEnvelopeId, transactions)`:** `true` if any transaction uses that envelope
5. **Protect envelopes with transactions:** Delete shows `Can't delete <name>: it has transactions.` instead of deleting

Then **Chapter 3:** logging money in from the page, and **saving to `localStorage`**, so changes survive a reload.
