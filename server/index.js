import express from "express";
import "dotenv/config";

const app = express();
app.use(express.json());

const PORT = process.env.API_PORT || 8787;
const CASHFREE_APP_ID = process.env.CASHFREE_API_ID;
const CASHFREE_SECRET = process.env.CASHFREE_SECRET_KEY;

const CF_BASE = "https://sandbox.cashfree.com/pg";
const CF_API_VERSION = "2022-09-01";

app.post("/api/create-order", async (req, res) => {
  try {
    const amount = Number(req.body?.amount) || 1;
    const orderId = `order_${Date.now()}`;

    const payload = {
      order_id: orderId,
      order_amount: amount,
      order_currency: "INR",
      order_note: "Panipuri Box purchase",
      customer_details: {
        customer_id: `cust_${Date.now()}`,
        customer_email: "kapilkp2003@gmail.com",
        customer_phone: "6376659237"
      }
    };

    const r = await fetch(`${CF_BASE}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": CASHFREE_APP_ID,
        "x-client-secret": CASHFREE_SECRET,
        "x-api-version": CF_API_VERSION
      },
      body: JSON.stringify(payload)
    });

    const data = await r.json();
    if (!r.ok) {
      return res.status(400).json({
        error: data?.message || "Cashfree order creation failed",
        details: data
      });
    }

    return res.json({
      orderId,
      paymentSessionId: data.payment_session_id
    });
  } catch (e) {
    return res.status(500).json({ error: e?.message || "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`API server listening on http://localhost:${PORT}`);
});
