import { NextRequest, NextResponse } from "next/server";
import { getServerOrder, verifyOrderMatch, markOrderPaid, markOrderFailed } from "@/lib/orders";
import { queryStagingTransactionStatus, validatePaytmStagingConfig } from "@/lib/paytm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { orderId } = body;

    if (!orderId) {
      return NextResponse.json(
        { success: false, error: "Order ID is required for verification." },
        { status: 400 }
      );
    }

    // 1. Retrieve the original order registered by the server
    const originalOrder = await getServerOrder(orderId);
    if (!originalOrder) {
      return NextResponse.json(
        {
          success: false,
          error: `Order ${orderId} does not exist on the server. Payment cannot be verified.`,
        },
        { status: 404 }
      );
    }

    // If order is already paid and verified, return success immediately
    if (originalOrder.status === "PAID") {
      return NextResponse.json({
        success: true,
        verified: true,
        order: originalOrder,
        message: "Order has already been verified and confirmed.",
      });
    }

    // 2. Validate Paytm configuration
    const validation = validatePaytmStagingConfig();
    if (!validation.configured) {
      return NextResponse.json(
        {
          success: false,
          notConfigured: true,
          error: validation.error,
        },
        { status: 400 }
      );
    }

    // 3. Query Paytm's Transaction Status API in Staging mode
    const statusResult = await queryStagingTransactionStatus(orderId);

    if (!statusResult.success || !statusResult.status) {
      return NextResponse.json(
        {
          success: false,
          error: statusResult.error || "Failed to retrieve transaction status from Paytm.",
        },
        { status: 502 }
      );
    }

    // 4. Check if Paytm reported TXN_SUCCESS
    if (statusResult.status !== "TXN_SUCCESS") {
      await markOrderFailed(orderId);
      return NextResponse.json(
        {
          success: false,
          status: statusResult.status,
          error: `Payment was not completed. Paytm status: ${statusResult.status}`,
        },
        { status: 400 }
      );
    }

    // 5. Cryptographic signature check
    if (!statusResult.signatureVerified) {
      await markOrderFailed(orderId);
      return NextResponse.json(
        {
          success: false,
          error: "Paytm response signature verification failed. Potential data tampering detected.",
        },
        { status: 400 }
      );
    }

    // 6. MANDATORY SAFEGUARD:
    // Confirm order ID and amount returned by Paytm match the original server-created order
    const matchCheck = await verifyOrderMatch(
      orderId,
      statusResult.orderId || "",
      statusResult.txnAmount || "0",
      statusResult.currency
    );

    if (!matchCheck.matches) {
      await markOrderFailed(orderId);
      return NextResponse.json(
        {
          success: false,
          safeguardFailed: true,
          error: matchCheck.reason || "Order validation safeguard failed: Order ID or Amount mismatch.",
        },
        { status: 400 }
      );
    }

    // 7. All checks passed: Confirm order as PAID
    const confirmedOrder = await markOrderPaid(orderId, statusResult.txnId || "TXN_CONFIRMED");

    return NextResponse.json({
      success: true,
      verified: true,
      order: confirmedOrder,
      message: "Payment successfully verified and confirmed with Paytm Staging.",
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Internal Server Error during verification",
      },
      { status: 500 }
    );
  }
}
