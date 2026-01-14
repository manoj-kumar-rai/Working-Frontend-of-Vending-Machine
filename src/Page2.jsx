import React, { useState } from "react";

function Page2() {
  const pricePerBox = 20;
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  // Decrease quantity but not below 1
  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  // Increase quantity but not above 10
  const handleIncrease = () => {
    setQuantity((prev) => (prev < 10 ? prev + 1 : 10));
  };

  const total = quantity * pricePerBox;

  const makePayment = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: 
        
        JSON.stringify({ amount: total }),
      });
      
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Failed to create order");

      // Check if Cashfree SDK is loaded
      if (!window.Cashfree) {
        throw new Error("Cashfree SDK not loaded");
      }

      // Initialize Cashfree with graceful fallbacks for different SDK shapes
      const CF = window.Cashfree;
      console.log("Cashfree SDK type:", typeof CF);

      let cashfree;
      try {
        // Some builds expose a callable (function-style)
        cashfree = CF({ mode: "sandbox" });
      } catch (e1) {
        try {
          // Others require 'new' (class-style)
          cashfree = new CF({ mode: "sandbox" });
        } catch (e2) {
          // And some expose methods directly on the global object
          cashfree = CF;
        }
      }

      const payload = {
        paymentSessionId: data.paymentSessionId,
        redirectTarget: "_self",
        returnUrl: `${window.location.origin}/?order_id=${data.orderId}`,
      };

      // Prefer instance.checkout, else try static checkout on CF
      if (cashfree && typeof cashfree.checkout === "function") {
        await cashfree.checkout(payload);
      } else if (CF && typeof CF.checkout === "function") {
        await CF.checkout(payload);
      } else {
        console.error("Cashfree SDK object:", cashfree);
        console.error("Cashfree global:", CF);
        throw new Error(
          "Cashfree SDK 'checkout' API not available. Check the loaded SDK version and script tag."
        );
      }
    } catch (err) {
      console.error("Payment error:", err);
      alert(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      {/* Back Button */}
      <div className="w-full flex items-start mb-6">
        <button
          onClick={() => window.history.back()}
          className="text-2xl font-bold text-gray-700"
        >
          ←
        </button>
      </div>

      {/* Box Info */}
      <h2 className="text-3xl font-bold text-gray-800">Panipuri Box</h2>
      <p className="text-gray-500 mb-4">(6 pieces)</p>
      <p className="text-lg font-semibold mb-6">₹ {pricePerBox} per box</p>

      {/* Quantity Control */}
      <div className="flex items-center bg-white shadow-md rounded-lg px-6 py-3 gap-6">
        <button
          onClick={handleDecrease}
          className="text-green-600 text-3xl font-bold"
        >
          −
        </button>
        <span className="text-2xl font-bold">{quantity}</span>
        <button
          onClick={handleIncrease}
          className="text-green-600 text-3xl font-bold"
        >
          +
        </button>
      </div>

      {/* Total */}
      <p className="text-xl font-semibold mt-6">Total: ₹ {total}</p>

      {/* Payment Button */}
      <button
        onClick={makePayment}
        disabled={loading}
        className="mt-6 px-8 py-3 border-2 border-gray-800 rounded-full text-lg font-bold text-gray-800 hover:bg-gray-100 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "PROCESSING..." : "MAKE PAYMENT"}
      </button>
      <p className="text-gray-600 mt-2">Proceed to secure checkout</p>
    </div>
  );
}

export default Page2;
