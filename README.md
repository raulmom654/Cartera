# Cartera — Personal Finance Tracker (PWA)

An offline-first personal finance web app designed to install cleanly on Android (**MXN** default currency).

## Features

- **Credit & Debit Cards + Cash Wallet** — Register cards with last 4 digits, color theme, live balances, credit limit & utilization bar, monthly cut-off/statement day, payment due-day countdowns, and optional card notes.
- **Expenses, Income & Card Payments** — Track cash flow with live balance updates. **Pay Card** records transfer from debit/cash to a credit card without double-counting as an expense.
- **Notes on Every Record** — Add a note to every income, expense, or card payment and search across notes, categories, and cards in **Activity**.
- **Custom Categories** — Create, edit, and organize **Income** and **Expense** categories with icons, colors, and monthly breakdowns.
- **100% Private & Offline** — No backend or account required. All financial records are stored locally on your device (`localStorage`) with JSON backup export/import.

## Install on Android

1. Open the hosted HTTPS URL (GitHub Pages: `https://raulmom654.github.io/Cartera/`) in **Chrome on Android**.
2. Tap the **⋮** menu → **Install app** (or **Add to Home screen**).
3. Cartera installs with its app icon and works offline afterward.

> First load displays clearly labeled sample MXN data so you can explore the layout. Tap **Start fresh** to clear demo data and enter your own cards and records.

## Optional: Deploy to Google Cloud Run

The repo also includes `Dockerfile`, `nginx.conf.template`, and `.dockerignore`:

```bash
gcloud run deploy cartera \
  --source . \
  --region us-central1 \
  --allow-unauthenticated
```
