# QuickPay - KakaoPay Checkout Demo

Portfolio-ready demo of a small commerce flow with KakaoPay "ready/approve" integration. Built with Next.js App Router and a lightweight mock catalog for product browsing and direct purchase.

## Highlights

- KakaoPay ready/approve API integration (server routes)
- Product list + product detail with direct buy action
- Clean Next.js App Router structure with client/server separation
- Mock catalog and in-memory pending-payment store for quick demo

## Tech Stack

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

## Project Structure

```
app/
  api/payments/kakaopay/       # ready/approve server routes
  (customer)/products/         # product pages (app router)
src/
  area/user/pages/products/    # UI pages and buy button
  server/catalog/              # mock catalog
  server/payments/             # in-memory pending store
```

## Getting Started

Install and run:

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment Variables

Create `.env.local`:

```
APP_URL=http://localhost:3000
KAKAOPAY_CID=your_cid
KAKAOPAY_SECRET_KEY=your_secret_key
```

## KakaoPay Flow

1. Click "카카오페이로 바로결제" on a product detail page.
2. Server creates a payment with `/api/payments/kakaopay/ready`.
3. User is redirected to KakaoPay payment page.
4. After approval, `/api/payments/kakaopay/approve` is called to finalize.

## Notes

- Product data is mocked in `src/server/catalog/mock-catalog.ts`.
- Pending payment data is stored in memory for demo purposes.

## License

Private portfolio use.
