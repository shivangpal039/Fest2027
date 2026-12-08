import { useState } from "react";
import { eventsApi } from "../api/apiClient.js";

function PaymentModal({ user, selectedEvents, totalAmount, onClose, onSuccess }) {
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");

  const handleRazorpayPayment = async () => {
    setPaying(true);
    setError("");

    try {
      if (!window.Razorpay) {
        throw new Error("Razorpay SDK failed to load. Refresh the page and try again.");
      }

      if (!import.meta.env.VITE_RAZORPAY_KEY_ID) {
        throw new Error("Missing VITE_RAZORPAY_KEY_ID in client/.env.");
      }

      const orderData = await eventsApi.createOrder(totalAmount);

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: orderData.order.amount,
        currency: orderData.order.currency,
        name: "Fest 2027",
        description: `${selectedEvents.length} Event Registration(s)`,
        order_id: orderData.order.id,
        prefill: {
          name: user?.name || "Fest Participant",
          email: user?.email || "student@fest2027.in",
          contact: "9999999999",
        },
        method: {
          upi: true,
          netbanking: true,
          wallet: true,
          card: true,
          paylater: false,
          emi: false,
        },
        theme: {
          color: "#FF2E9A",
        },
        handler: async function (response) {
          try {
            const verifyData = await eventsApi.verifyPayment({
              userId: user?.id || user?._id,
              events: selectedEvents.map(({ id, title, category, fee }) => ({
                eventId: id,
                title,
                category,
                fee,
              })),
              totalAmount,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });

            onSuccess(verifyData.registration);
          } catch (verifyErr) {
            setError(verifyErr.message);
            setPaying(false);
          }
        },
        modal: {
          ondismiss: function () {
            setPaying(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", function (response) {
        setError(response.error?.description || "Test payment failed");
        setPaying(false);
      });

      rzp.open();
    } catch (err) {
      setError(err.message);
      setPaying(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F2C]/85 backdrop-blur-md px-4">
      <div className="relative w-full max-w-md border-2 border-black bg-[#101A4D] p-6 text-white hard">
        
        <div className="mb-3 flex items-center justify-between">
          <span className="font-display -rotate-2 border-2 border-black bg-[#FF2E9A] px-2.5 py-0.5 text-[11px] uppercase text-white hard">
            Arena Checkout
          </span>
          <button
            onClick={onClose}
            disabled={paying}
            aria-label="Close checkout"
            className="border-2 border-black bg-white px-2.5 py-1 text-xs font-black text-[#0A0F2C] transition hover:bg-[#E8263D] hover:text-white cursor-pointer disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        
        <div className="pb-4 border-b-2 border-black">
          <h2 className="font-display text-2xl uppercase leading-none tracking-tight">
            Pass <span className="text-[#D6F23A]">Summary</span>
          </h2>
          <p className="mt-1.5 text-xs text-slate-300">
            Issuing seat pass to <span className="font-bold text-white">{user?.name || "Participant"}</span>
          </p>
        </div>

        
        <div className="my-4 space-y-2.5 max-h-60 overflow-y-auto pr-1">
          {selectedEvents.map((ev) => (
            <div
              key={ev.id}
              className="flex items-center justify-between border-2 border-black bg-[#0A0F2C] px-3.5 py-2.5 text-sm"
            >
              <div>
                <p className="font-bold text-white">{ev.title}</p>
                <p className="text-xs text-slate-400">
                  {ev.category} • {ev.timing}
                </p>
              </div>
              <span className="font-display border border-black bg-[#FFC400] px-2 py-0.5 text-xs text-[#0A0F2C]">
                ₹{ev.fee}
              </span>
            </div>
          ))}
        </div>

        
        <div className="flex items-center justify-between border-t-2 border-dashed border-white/25 pt-4 mb-5">
          <span className="font-display text-xs uppercase tracking-wider text-slate-300">
            Total Payable
          </span>
          <span className="font-display text-2xl text-[#D6F23A]">
            ₹{totalAmount}.00
          </span>
        </div>

        
        {error && (
          <p className="mb-4 border-2 border-black bg-[#E8263D] px-3.5 py-2.5 text-xs font-bold text-white hard">
            {error}
          </p>
        )}

        
        <button
          onClick={handleRazorpayPayment}
          disabled={paying}
          className="font-display w-full py-3.5 border-2 border-black bg-[#D6F23A] hover:bg-[#2447FF] text-[#0A0F2C] hover:text-white disabled:opacity-50 text-sm uppercase tracking-wider transition hard cursor-pointer"
        >
          {paying ? "Opening Razorpay..." : `Pay ₹${totalAmount} via UPI`}
        </button>
      </div>
    </div>
  );
}

export default PaymentModal;