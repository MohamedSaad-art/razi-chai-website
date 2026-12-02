"use client";

import { useState, useCallback } from "react";
import Script from "next/script";
import Link from "next/link";
import { siteConfig, productPacks, whatsappOrderUrl, paymentMethods } from "@/lib/config";
import ProductImage from "@/components/ProductImage";

declare global {
  interface Window {
    Paytm?: {
      CheckoutJS?: {
        init: (config: Record<string, unknown>) => Promise<void>;
        invoke: () => void;
      };
    };
  }
}

interface VerifiedOrderDetails {
  orderId: string;
  packWeight: string;
  quantity: number;
  amount: number;
  paytmTxnId?: string;
  paidAt?: number;
}

export default function OrderPage() {
  const [packId, setPackId] = useState<string>("100g");
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [verifiedOrder, setVerifiedOrder] = useState<VerifiedOrderDetails | null>(null);
  const [pendingOrderId, setPendingOrderId] = useState<string | null>(null);

  const pack = productPacks.find((p) => p.id === packId) || productPacks[0];
  const total = pack.price * qty;

  const stagingMid = process.env.NEXT_PUBLIC_PAYTM_MID || "";
  const isMidConfigured = stagingMid && stagingMid !== "your_staging_mid_here";
  const scriptUrl = isMidConfigured
    ? `https://securestage.paytmpayments.com/merchantpgpui/checkoutjs/merchants/${encodeURIComponent(stagingMid)}.js`
    : "";

  const message = `Hi, I would like to order Razi Chai Powder.\nPack: ${pack.weight}\nQuantity: ${qty}\nTotal: ₹${total}`;
  const waLink = whatsappOrderUrl(message);

  // Server-side verification safeguard
  const verifyPaymentWithServer = useCallback(async (orderIdToVerify: string) => {
    setLoading(true);
    setErrorMessage(null);
    try {
      const res = await fetch("/api/paytm/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId: orderIdToVerify }),
      });

      const data = await res.json();

      if (data.success && data.verified && data.order) {
        setVerifiedOrder({
          orderId: data.order.orderId,
          packWeight: data.order.packWeight,
          quantity: data.order.quantity,
          amount: data.order.amount,
          paytmTxnId: data.order.paytmTxnId,
          paidAt: data.order.paidAt,
        });
        setPendingOrderId(null);
      } else {
        setErrorMessage(data.error || "Payment verification failed. Please try again or contact us.");
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Network error verifying payment with server.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initiate Paytm transaction in Staging
  const handlePaytmPayment = useCallback(async () => {
    setLoading(true);
    setErrorMessage(null);

    try {
      // 1. Request transaction token from our secure Next.js server route
      const res = await fetch("/api/paytm/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packId: pack.id, qty }),
      });

      const data = await res.json();

      if (!data.success) {
        if (data.notConfigured) {
          setErrorMessage(
            "Paytm Staging test credentials are not yet configured in .env.local. " +
            "Please copy .env.example to .env.local and insert your test MID and Merchant Key."
          );
        } else {
          setErrorMessage(data.error || "Unable to initiate payment with Paytm Staging.");
        }
        setLoading(false);
        return;
      }

      setPendingOrderId(data.orderId);

      // 2. Invoke Paytm Checkout JS
      if (typeof window !== "undefined" && window.Paytm?.CheckoutJS) {
        const config = {
          root: "",
          flow: "DEFAULT",
          data: {
            orderId: data.orderId,
            token: data.txnToken,
            tokenType: "TXN_TOKEN",
            amount: String(data.amount.toFixed(2)),
          },
          handler: {
            notifyMerchant: function (eventName: string, eventData: unknown) {
              console.log("[Paytm Staging event]", eventName, eventData);
            },
            transactionStatus: async function (paymentStatus: unknown) {
              console.log("[Paytm Staging status received]", paymentStatus);
              // Trigger strict server verification
              await verifyPaymentWithServer(data.orderId);
            },
          },
        };

        await window.Paytm.CheckoutJS.init(config);
        window.Paytm.CheckoutJS.invoke();
        setLoading(false);
      } else {
        // If CheckoutJS script is still loading or MID placeholder is used
        setErrorMessage(
          "Paytm Checkout script is initializing. If you haven't set your NEXT_PUBLIC_PAYTM_MID in .env.local yet, please add it and restart the server."
        );
        setLoading(false);
      }
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : "Failed to connect to payment server.");
      setLoading(false);
    }
  }, [pack.id, qty, verifyPaymentWithServer]);

  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      {/* Official Paytm Staging Checkout JS loader */}
      {scriptUrl && (
        <Script
          src={scriptUrl}
          strategy="lazyOnload"
          crossOrigin="anonymous"
        />
      )}

      <h1 className="font-serif text-3xl text-razi-burgundy mb-2">Order Razi Chai Powder</h1>
      <p className="text-sm text-razi-brown/80 mb-8">
        Select your pack size and quantity below. Dispatch across India directly from Tirunelveli.
      </p>

      {/* Success Confirmation Card (Server-Verified) */}
      {verifiedOrder && (
        <div className="bg-emerald-50 border-2 border-emerald-500 rounded-2xl p-6 mb-8 text-emerald-900 shadow-md">
          <div className="flex items-center gap-3 mb-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-full bg-emerald-500 text-white text-xl font-bold">
              ✓
            </span>
            <div>
              <h2 className="font-serif text-xl font-bold text-emerald-950">
                Payment Verified & Order Confirmed!
              </h2>
              <p className="text-xs text-emerald-700">Verified securely with Paytm Staging</p>
            </div>
          </div>
          <div className="bg-white/80 rounded-xl p-4 text-sm space-y-1.5 border border-emerald-200">
            <div className="flex justify-between">
              <span className="text-gray-600">Order ID:</span>
              <span className="font-mono font-bold text-gray-900">{verifiedOrder.orderId}</span>
            </div>
            {verifiedOrder.paytmTxnId && (
              <div className="flex justify-between">
                <span className="text-gray-600">Paytm Txn ID:</span>
                <span className="font-mono text-gray-700">{verifiedOrder.paytmTxnId}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-gray-600">Item:</span>
              <span className="font-semibold text-gray-900">
                Razi Chai Powder {verifiedOrder.packWeight} x {verifiedOrder.quantity}
              </span>
            </div>
            <div className="flex justify-between border-t border-emerald-200 pt-1.5">
              <span className="text-gray-600 font-medium">Total Paid:</span>
              <span className="font-bold text-emerald-800 text-base">₹{verifiedOrder.amount}</span>
            </div>
          </div>
          <p className="text-xs text-emerald-800 mt-4">
            Thank you for ordering Razi Chai Powder! Your fresh batch packet is being prepared for dispatch.
          </p>
          <button
            type="button"
            onClick={() => setVerifiedOrder(null)}
            className="mt-4 text-xs font-semibold text-emerald-800 underline hover:text-emerald-950"
          >
            ← Place another order
          </button>
        </div>
      )}

      {/* Main Order Card */}
      {!verifiedOrder && (
        <div className="bg-white rounded-xl shadow-lg border border-razi-burgundy/10 overflow-hidden mb-6">
          <div className="relative h-72 sm:h-80 md:h-96 bg-gradient-to-b from-razi-cream/80 to-white/95 p-4 flex items-center justify-center">
            <ProductImage
              key={pack.id}
              src={pack.image}
              fallback={pack.imageFallback}
              alt={`Razi Chai Powder ${pack.weight}`}
              fill
              className="object-contain p-4 drop-shadow-md"
              sizes="(max-width: 768px) 100vw, 600px"
              priority
            />
            {pack.id === "100g" && (
              <div className="absolute top-3 right-3 bg-razi-maroon/90 backdrop-blur-sm text-razi-gold border border-razi-gold/30 text-xs font-bold px-3 py-1 rounded-full shadow">
                Original 100g Pack · ₹75
              </div>
            )}
            {pack.id === "250g" && (
              <div className="absolute top-3 right-3 bg-razi-burgundy/90 backdrop-blur-sm text-razi-gold border border-razi-gold/30 text-xs font-bold px-3 py-1 rounded-full shadow">
                Original 250g Pack · ₹180
              </div>
            )}
            {pack.id === "500g" && (
              <div className="absolute top-3 right-3 bg-razi-gold/90 backdrop-blur-sm text-razi-maroon border border-razi-gold/50 text-xs font-bold px-3 py-1 rounded-full shadow">
                Family 500g Pack · ₹350
              </div>
            )}
          </div>

          <div className="p-6">
            <p className="font-semibold text-razi-maroon mb-3">Select pack size</p>
            <div className="grid grid-cols-3 gap-3 mb-6">
              {productPacks.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPackId(p.id)}
                  className={`py-3 px-2 rounded-xl font-medium transition flex flex-col items-center justify-center text-center ${
                    packId === p.id
                      ? "bg-razi-burgundy text-razi-cream shadow-md"
                      : "bg-razi-cream text-razi-maroon border border-razi-burgundy/20 hover:border-razi-burgundy/50"
                  }`}
                >
                  <span className="font-bold text-base">{p.weight}</span>
                  <span
                    className={`text-sm mt-0.5 ${
                      packId === p.id ? "text-razi-gold font-bold" : "text-razi-maroon font-semibold"
                    }`}
                  >
                    ₹{p.price}
                  </span>
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between py-4 border-t border-b border-razi-burgundy/10 mb-4">
              <span className="font-medium text-razi-maroon">Quantity</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setQty((n) => Math.max(1, n - 1))}
                  className="w-10 h-10 rounded-lg bg-razi-cream border border-razi-burgundy/20 font-bold text-razi-burgundy hover:bg-razi-burgundy hover:text-razi-cream transition"
                >
                  -
                </button>
                <span className="w-10 text-center font-bold text-lg">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((n) => n + 1)}
                  className="w-10 h-10 rounded-lg bg-razi-cream border border-razi-burgundy/20 font-bold text-razi-burgundy hover:bg-razi-burgundy hover:text-razi-cream transition"
                >
                  +
                </button>
              </div>
            </div>

            <p className="mt-2 text-2xl font-serif font-bold text-razi-gold">Total: ₹{total}</p>
          </div>
        </div>
      )}

      {/* Error / Information Notification */}
      {errorMessage && (
        <div className="bg-amber-50 border border-amber-300 rounded-xl p-4 text-amber-900 text-sm mb-4 leading-relaxed">
          <p className="font-semibold text-amber-950 mb-1">⚠️ Paytm Payment Note</p>
          <p>{errorMessage}</p>
        </div>
      )}

      {/* Pending Order Verification Fallback */}
      {pendingOrderId && !verifiedOrder && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 text-blue-900 text-sm flex items-center justify-between">
          <div>
            <p className="font-semibold">Transaction Initiated ({pendingOrderId})</p>
            <p className="text-xs text-blue-700">Completed payment in the modal? Verify with server below.</p>
          </div>
          <button
            type="button"
            onClick={() => verifyPaymentWithServer(pendingOrderId)}
            disabled={loading}
            className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            {loading ? "Verifying..." : "Verify Status"}
          </button>
        </div>
      )}

      {/* Primary Payment: Paytm Staging */}
      {!verifiedOrder && (
        <button
          type="button"
          id="paytm-pay-btn"
          onClick={handlePaytmPayment}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-razi-burgundy py-4 font-semibold text-white transition hover:bg-razi-maroon mb-3 shadow disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {loading ? (
            <span>Processing with Paytm Staging...</span>
          ) : (
            <span>Pay with Paytm (Test Mode) · ₹{total}</span>
          )}
        </button>
      )}

      {/* Secondary Ordering Option: WhatsApp */}
      <a
        href={waLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-green-600 text-white py-4 rounded-xl font-semibold hover:bg-green-700 transition mb-4 shadow"
      >
        Order on WhatsApp
      </a>

      {/* Payment methods badges */}
      <section className="bg-razi-cream/50 rounded-xl p-5 mb-6">
        <h2 className="font-semibold text-razi-maroon mb-2">Easy payment methods</h2>
        <ul className="flex flex-wrap gap-3 text-sm text-razi-brown/90">
          {paymentMethods.map((method) => (
            <li key={method} className="flex items-center gap-1.5">
              <span className="text-razi-gold">✓</span> {method}
            </li>
          ))}
        </ul>
        <p className="text-xs text-razi-brown/70 mt-2">
          Paytm Staging mode supports test cards, test UPI IDs, and Paytm Wallet. WhatsApp orders and COD also available.
        </p>
      </section>

      <p className="text-center text-sm text-razi-brown/80">
        For bulk or wholesale orders,{" "}
        <Link href="/contact" className="text-razi-burgundy font-medium hover:underline">
          contact us
        </Link>
        .
      </p>
    </div>
  );
}
