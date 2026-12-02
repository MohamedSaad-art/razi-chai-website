import { NextRequest, NextResponse } from "next/server";
import { createServerOrder } from "@/lib/orders";
import { initiateStagingTransaction, PAYTM_STAGING_CONFIG, validatePaytmStagingConfig } from "@/lib/paytm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { packId, qty, customerNote } = body;

    if (!packId) {
      return NextResponse.json(
        { success: false, error: "Pack ID is required." },
        { status: 400 }
      );
    }

    // 1. Create registered order on the server with authentic price calculation
    let order;
    try {
      order = await createServerOrder(packId, Number(qty) || 1, customerNote);
    } catch (err) {
      return NextResponse.json(
        { success: false, error: err instanceof Error ? err.message : "Invalid pack selection." },
        { status: 400 }
      );
    }

    // 2. Validate Paytm Staging credentials
    const validation = validatePaytmStagingConfig();
    if (!validation.configured) {
      return NextResponse.json(
        {
          success: false,
          notConfigured: true,
          orderId: order.orderId,
          amount: order.amount,
          error: validation.error,
        },
        { status: 400 }
      );
    }

    // 3. Initiate transaction with Paytm Staging API
    const initiateResult = await initiateStagingTransaction(order.orderId, order.amount);

    if (!initiateResult.success || !initiateResult.txnToken) {
      return NextResponse.json(
        {
          success: false,
          orderId: order.orderId,
          amount: order.amount,
          error: initiateResult.error || "Failed to initiate transaction with Paytm Staging.",
        },
        { status: 502 }
      );
    }

    // 4. Return order and txnToken to client (NEVER returning the merchant key)
    return NextResponse.json({
      success: true,
      orderId: order.orderId,
      txnToken: initiateResult.txnToken,
      amount: order.amount,
      mid: PAYTM_STAGING_CONFIG.mid,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Internal Server Error",
      },
      { status: 500 }
    );
  }
}
