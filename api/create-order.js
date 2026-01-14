export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const CASHFREE_APP_ID = process.env.CASHFREE_API_ID;
  const CASHFREE_SECRET = process.env.CASHFREE_SECRET_KEY;

  /*  This sets the base URL for the Cashfree Payment Gateway API.
      1.If process.env.CASHFREE_PG_BASE exists → use that.
      2.Otherwise (?? = “if not defined”), use the default:   */
  const CF_BASE = process.env.CASHFREE_PG_BASE ?? "https://sandbox.cashfree.com/pg";
  const CF_API_VERSION = "2022-09-01";

  /*  It ensures your environment variables are actually set.
If either CASHFREE_APP_ID or CASHFREE_SECRET is missing, your app stops right there and sends this error to the frontend:
{ "error": "Cashfree credentials missing on the server" }
500 means Internal Server Error (something wrong on the backend).
This prevents your server from calling Cashfree with invalid credentials (which would fail anyway).  */
  if (!CASHFREE_APP_ID || !CASHFREE_SECRET) {
    return res.status(500).json({
      error: "Cashfree credentials missing on the server"
    });
  }

  try {
    const amount = Number(req.body?.amount ?? 1);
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

    const response = await fetch(`${CF_BASE}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-client-id": CASHFREE_APP_ID,
        "x-client-secret": CASHFREE_SECRET,
        "x-api-version": CF_API_VERSION
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(400).json({
        error: data?.message || "Cashfree order creation failed",
        details: data
      });
    }

    return res.status(200).json({
      orderId,
      paymentSessionId: data.payment_session_id
    });
  } catch (err) {
    console.error("Cashfree order error:", err);
    return res.status(500).json({
      error: err?.message || "Server error"
    });
  }
}
