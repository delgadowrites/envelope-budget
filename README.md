# Envelope Budget

A phone-first budgeting app based on the envelope method: every dollar goes into an envelope, and you spend from the envelope.

**[Open the app](https://delgadowrites.github.io/envelope-budget/)**

![The Envelopes screen and the Activity screen](screenshot.png)

## What it does

- Add money to **Available**, then move it into envelopes
- Log purchases paid with cash or a credit card
- Track what you owe on the card, and log card payments
- Set a monthly target for an envelope and see a progress bar
- Warn you when an envelope goes below $0
- Export your data to a file, and import it back

## Your data

Everything is saved in your own browser. There are no accounts, and nothing is sent to a server. Each device keeps its own data, so use **Export** to back it up.

## Add it to an iPhone

1. Open the app in Safari.
2. Tap **Share**, then **Add to Home Screen**.
3. Always open it from the icon. The icon and Safari keep separate data.

## Built with

HTML, CSS and JavaScript, with no frameworks. Hosted on GitHub Pages.

- Amounts are stored in cents, so there are no decimal rounding errors.
- Balances are never saved. They're calculated from the list of transactions.

## Run it on your computer

Download this repo and open `index.html` in a browser.
