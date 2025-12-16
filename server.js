// require("dotenv").config();
// const express = require("express");
// const Razorpay = require("razorpay");
// const crypto = require("crypto");
// const bodyParser = require("body-parser");

// const app = express();
// app.use(bodyParser.json());
// const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID;
// const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET;
// const razorpay = new Razorpay({
//   key_id: RAZORPAY_KEY_ID,
//   key_secret: RAZORPAY_KEY_SECRET
// });

// // ---------------------
// // CREATE ORDER (optional)
// // ---------------------
// app.post("/create-order", async (req, res) => {
//   const { amount } = req.body;

//   try {
//     const order = await razorpay.orders.create({
//       amount: amount * 100, // IN RUPEES → Converted to paise
//       currency: "INR"
//     });

//     res.json(order);
//   } catch (err) {
//     res.status(500).json(err);
//   }
// });

// // ---------------------
// // WEBHOOK ENDPOINT (Dynamic Verification)
// // ---------------------
// app.post("/razorpay-webhook", (req, res) => {
//   const secret = "12345678"; // set same in Razorpay dashboard

//   // Verify signature
//   const shasum = crypto.createHmac("sha256", secret);
//   shasum.update(JSON.stringify(req.body));
//   const digest = shasum.digest("hex");

//   if (digest !== req.headers["x-razorpay-signature"]) {
//     return res.status(400).json({ success: false, message: "Invalid Signature" });
//   }

//   // Extract payment details dynamically
//   const paymentEntity = req.body.payload.payment.entity;

//   const response = {
//     message: "Payment verification successful",
//     paymentId: paymentEntity.id,
//     status: paymentEntity.status,
//     amount: paymentEntity.amount / 100,
//     email: paymentEntity.email,
//     contact: paymentEntity.contact
//   };

//   console.log("✔️ Verified Payment: ", response);

//   res.json(response);
// });

// // ---------------------
// app.listen(3000, () => {
//   console.log("Server running on port 3000");
// });




const express = require("express");
const crypto = require("crypto");

const app = express();

// ----------------------------
// Middleware to capture RAW body
// ----------------------------
app.use(
  express.json({
    verify: (req, res, buf) => {
      req.rawBody = buf; // needed for signature verification
    },
  })
);

// ---------------------------------
// Razorpay Webhook Endpoint
// ---------------------------------
// app.post("/razorpay-webhook", (req, res) => {
//   console.log("🔔 Webhook hit!");

//   const razorpaySecret = "12345678"; // <<---- replace this

//   // Razorpay signature from headers
//   const signature = req.headers["x-razorpay-signature"];

//   // Create expected signature
//   const expectedSignature = crypto
//     .createHmac("sha256", razorpaySecret)
//     .update(req.rawBody)
//     .digest("hex");

//   // Validate the signature
//   if (signature !== expectedSignature) {
//     console.log("❌ Invalid signature");
//     return res.status(400).send("Invalid signature");
//   }

//   console.log("✔ Signature verified");
//   console.log("📦 Webhook body:", req.body);

//   // You can handle events here:
//   switch (req.body.event) {
//     case "payment.captured":
//       console.log("💰 Payment Captured:", req.body.payload.payment.entity.id);
//       break;

//     case "order.paid":
//       console.log("🛒 Order Paid:", req.body.payload.order.entity.id);
//       break;

//     default:
//       console.log("ℹ️ Other Event:", req.body.event);
//   }

//   res.status(200).json({ status: "ok" });
// });


app.post("/razorpay-webhook", (req, res) => {
  console.log(" Webhook hit!");

  const razorpaySecret = "12345678";
  const signature = req.headers["x-razorpay-signature"];

  const expectedSignature = crypto
    .createHmac("sha256", razorpaySecret)
    .update(req.rawBody)
    .digest("hex");

  if (signature !== expectedSignature) {
    console.log(" Invalid signature");
    return res.status(400).send("Invalid signature");
  }

  console.log(" Signature verified");
  console.log(" Webhook body:", req.body);

  switch (req.body.event) {
    case "payment.captured":
      const pay = req.body.payload.payment.entity;

      console.log("Payment Captured:", pay.id);
      console.log(" Amount:", pay.amount / 100, "INR");
      console.log(" Email:", pay.email);
      console.log(" Contact:", pay.contact);
      console.log(" Method:", pay.method);
      console.log(" Bank:", pay.bank);
      console.log(" Order ID:", pay.order_id);

      break;

    case "qr_code.created":
      console.log("QR Code Created:", req.body.payload.qr_code.entity.id);
      break;

    default:
      console.log("Other Event:", req.body.event);
  }

  res.status(200).json({ status: "ok" });
});

// ---------------------------------
// Start server
// ---------------------------------
const PORT = 3000;

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
