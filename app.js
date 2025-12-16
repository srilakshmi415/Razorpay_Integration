const express = require("express");
const crypto = require("crypto");

const app = express();
app.use(express.json({
  verify: (req, res, buf) => { req.rawBody = buf; }
}));

const razorpaySecret = "12345678";
const paymentSessions = new Map();

// **JSON ENDPOINT** ✅ They want res.json()
app.get("/api/live-payments", (req, res) => {
  const recent = Array.from(paymentSessions.values()).slice(-5);
  
  res.json({
    success: true,
    payments: recent,
    latest: recent[0],
    count: recent.length
  });
});

// Webhook (unchanged)
app.post("/razorpay-webhook", (req, res) => {
  console.log("Webhook hit!");
  
  const signature = req.headers["x-razorpay-signature"];
  const expectedSignature = crypto
    .createHmac("sha256", razorpaySecret)
    .update(req.rawBody)
    .digest("hex");

  if (signature !== expectedSignature) {
    return res.status(400).send("Invalid signature");
  }

  if (req.body.event === "payment.captured") {
    const pay = req.body.payload.payment.entity;
    const paymentId = pay.id;
    const amount = pay.amount / 100;
    
    paymentSessions.set(paymentId, {
      payment_id: paymentId,
      amount: amount,
      status: "completed",
      timestamp: new Date().toISOString()
    });
    
    console.log(`✅ PAYMENT: ${paymentId} = ₹${amount}`);
  }

  res.status(200).json({ status: "ok" });
});

// Fallback endpoint
app.get("/api/payment/:paymentId", (req, res) => {
  const payment = paymentSessions.get(req.params.paymentId);
  res.json(payment ? {
    success: true,
    payment_id: payment.payment_id,
    amount: payment.amount,
    status: payment.status
  } : { success: false, message: "Payment not found" });
});

app.listen(3000, () => {
  console.log(`🚀 Server: http://localhost:3000`);
  console.log(`📡 Frontend polls: http://localhost:3000/api/live-payments`);
});
