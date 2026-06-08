# AmbagClear

AmbagClear is a full-stack Next.js Stellar testnet app for proof-based group expense settlement.

## Problem

Group expenses often get lost in chats and screenshots. Students, roommates, barkada trips, thesis groups, student orgs, and event committees need a shared view of who paid, who owes, and who already settled.

## Solution

AmbagClear lets a group add members, expenses, and split participants. It calculates balances, suggests simplified settlements, and lets the paying member settle native XLM on Stellar testnet through Freighter. Every saved settlement includes a transaction hash and Stellar Expert testnet link.

## Why Stellar

Stellar testnet payments give the demo fast settlement, wallet signing through Freighter, Horizon transaction submission, and public transaction proof without secret key handling or custody.

## MVP Features

- Create one localStorage-backed group.
- Add members with validated Stellar public keys.
- Add expenses with receipt, photo, or chat proof URLs.
- Calculate member balances and suggested settlements.
- Connect Freighter and submit native XLM testnet payments.
- Store settlement transaction hashes in localStorage.
- Show a public group ledger with Stellar Expert links.
- Seed the thesis overnight demo scenario.

## Tech Stack

- Next.js latest stable with App Router
- TypeScript
- Tailwind CSS
- `@stellar/stellar-sdk` v14-compatible patterns
- `@stellar/freighter-api`
- Stellar testnet, Horizon testnet, Freighter wallet
- localStorage for MVP data

## Setup

Requirements:

- Node.js 18+
- npm
- Chrome
- Freighter wallet
- Stellar testnet account with friendbot-funded XLM

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

```bash
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_STELLAR_HORIZON_URL=https://horizon-testnet.stellar.org
```

## How To Get Testnet XLM

Create or switch Freighter to a Stellar testnet account, then fund the account with Stellar friendbot from the Stellar Laboratory or Freighter testnet funding flow. Use testnet XLM only.

## How To Run Locally

```bash
npm run dev
```

Open `http://localhost:3000`.

## Demo Script

1. Open `/demo`.
2. Click **Load thesis group demo**.
3. Open `/balances` and show the suggested settlements.
4. Open `/settle`, connect the Freighter wallet for the member who owes money, and submit the native XLM testnet payment.
5. Open `/ledger` and show the transaction hash plus Stellar Expert testnet link.

Demo story: Three students are preparing for a thesis defense. Angelo pays 900 XLM testnet for food. Bea pays 300 XLM for printing. Carlo pays nothing upfront. AmbagClear calculates balances. Carlo connects Freighter and settles. The group ledger shows the settlement transaction link.

## Known Limitations

- MVP stores data in localStorage, so data is browser-local.
- One group is supported.
- Settlement verification relies on saved transaction hashes and Stellar Expert links.
- No authentication, database, custody, secret key input, mainnet support, or Soroban contracts.

## Future Improvements

- USDC support
- Multi-group dashboard
- QR invite links
- Receipt image uploads
- Group export as PDF or CSV
- Payment reminders
- Member approval flow
- Recurring household bills
- Expense categories
- Private group links
- Soroban-based settlement agreement

## Submission Summary

AmbagClear is a tightly scoped Stellar testnet Payments / Financial Inclusion demo. It turns messy group expense splitting into a transparent peer-to-peer settlement ledger where every completed balance payment has public transaction proof.
