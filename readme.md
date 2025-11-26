# Razorpay Webhook Payment Verification (Node.js)

This project demonstrates how to verify Razorpay payments **dynamically** using **webhooks** instead of verifying manually with `paymentId`.

When any customer makes a payment, Razorpay sends an event to your webhook URL:
```
POST /razorpay-webhook
```

Your server receives:
- payment.authorized  
- payment.captured  
- order.paid  
- refund events  
…and more.

This allows **automatic** payment verification with no manual steps.

---

## 🚀 Features
- Razorpay webhook listener (`/razorpay-webhook`)
- Validates signature using HMAC SHA256
- Extracts:
  - Payment ID  
  - Amount  
  - Email  
  - Contact  
  - Payment method  
  - Order ID  
- Logs all payment details to terminal

---

## 📦 Installation

```
npm install
```

Create a `.env` (if needed), though webhook secret is static in `server.js` for demo.

---

## ▶️ Start Server

```
node server.js
```

Server starts:
```
🚀 Server running on http://localhost:3000
```

---

## 🌐 Expose server using ngrok

```
ngrok http 3000
```

You will get a public URL like:

```
https://your-ngrok-url.ngrok-free.dev
```

Use this URL in Razorpay Dashboard:

```
Webhooks → Add Webhook → https://your-ngrok-url.ngrok-free.dev/razorpay-webhook
```

Webhook Secret must match:
```
12345678
```

---

## 📄 server.js Overview

This file:

- Captures raw body for signature verification  
- Verifies Razorpay webhook signature  
- Prints payment details dynamically  
- Returns status back to Razorpay

---

## 🧪 Example Output (Actual Output From Your System)

When a payment is made, your terminal shows:

```
🔔 Webhook hit!
✔ Signature verified
📦 Webhook body: {
  entity: 'event',
  account_id: 'acc_MZO7Ltv9RezT71',
  event: 'payment.authorized',
  contains: [ 'payment' ],
  payload: { payment: [Object] },
  created_at: 1764134436
}
ℹ️ Other Event: payment.authorized

🔔 Webhook hit!
✔ Signature verified
📦 Webhook body: {
  entity: 'event',
  account_id: 'acc_MZO7Ltv9RezT71',
  event: 'payment.captured',
  contains: [ 'payment' ],
  payload: { payment: [Object] },
  created_at: 1764134437
}
💰 Payment Captured: pay_RkFdB7V6v0d5Sl
💵 Amount: 100 INR
📧 Email: test@example.com
📱 Contact: +919999999999
💳 Method: card
🔗 Order ID: order_RkFcdBBGH67KD
```

This confirms:
- Webhook triggered successfully  
- Signature verified  
- Payment is captured  
- All dynamic data (amount, email, phone, etc.) is received  

---

## ✔️ You Are Fully Ready

You can now:
- Store payment in database  
- Update order status  
- Notify frontend  
- Send confirmation email  

Webhook = Fully automated payment verification 🎉

---
