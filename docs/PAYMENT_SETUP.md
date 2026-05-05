# Razorpay Payment Setup

## Environment

```bash
NEXT_PUBLIC_RAZORPAY_KEY_ID=
RAZORPAY_KEY_ID=
RAZORPAY_KEY_SECRET=
RAZORPAY_WEBHOOK_SECRET=
```

## Flow

1. Client calls `/api/payments/create-order`.
2. Server reads amount from `site_settings.pricing`.
3. Razorpay checkout opens.
4. Client posts checkout response to `/api/payments/verify`.
5. Server verifies signature and creates all-access purchase.
6. Webhook `/api/payments/webhook` handles captured/failed payment events.

## Webhook

Set webhook URL:

```text
https://your-domain.com/api/payments/webhook
```

Enable payment captured and payment failed events.

## Test Mode

Use Razorpay test keys first. Do not switch to live until QA checklist is complete.
