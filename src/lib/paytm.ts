import PaytmChecksum from "paytmchecksum";

/**
 * Paytm Staging Configuration - Test Environment Only
 * Keep all Merchant Keys strictly on the server side.
 */
export const PAYTM_STAGING_CONFIG = {
  host: process.env.PAYTM_HOST || "https://securestage.paytmpayments.com",
  mid: process.env.PAYTM_MID || "",
  merchantKey: process.env.PAYTM_MERCHANT_KEY || "",
  website: process.env.PAYTM_WEBSITE || "WEBSTAGING",
  channelId: process.env.PAYTM_CHANNEL_ID || "WEB",
  industryTypeId: process.env.PAYTM_INDUSTRY_TYPE_ID || "Retail",
};

/**
 * Validates that staging environment credentials are set in .env.local
 */
export function validatePaytmStagingConfig(): { configured: boolean; error?: string } {
  if (!PAYTM_STAGING_CONFIG.mid || PAYTM_STAGING_CONFIG.mid === "your_staging_mid_here") {
    return {
      configured: false,
      error: "PAYTM_MID is not configured. Please add your Paytm Staging MID to .env.local.",
    };
  }
  if (!PAYTM_STAGING_CONFIG.merchantKey || PAYTM_STAGING_CONFIG.merchantKey === "your_staging_merchant_key_here") {
    return {
      configured: false,
      error: "PAYTM_MERCHANT_KEY is not configured. Please add your Paytm Staging Merchant Key to .env.local.",
    };
  }
  return { configured: true };
}

export interface PaytmInitiateResponse {
  head: {
    responseTimestamp?: string;
    version?: string;
    signature?: string;
  };
  body: {
    resultInfo: {
      resultStatus: string;
      resultCode: string;
      resultMsg: string;
    };
    txnToken?: string;
    isPromoCodeValid?: boolean;
    authenticated?: boolean;
  };
}

export interface PaytmStatusResponse {
  head: {
    responseTimestamp?: string;
    version?: string;
    signature?: string;
  };
  body: {
    resultInfo: {
      resultStatus: string; // "TXN_SUCCESS" | "TXN_FAILURE" | "PENDING"
      resultCode: string;
      resultMsg: string;
    };
    txnId?: string;
    bankTxnId?: string;
    orderId?: string;
    txnAmount?: string;
    txnType?: string;
    gatewayName?: string;
    bankName?: string;
    mid?: string;
    paymentMode?: string;
    currency?: string;
    txnDate?: string;
  };
}

/**
 * Calls Paytm's Initiate Transaction API (v1) in Staging mode.
 * Generates an official cryptographic signature with PaytmChecksum using PAYTM_MERCHANT_KEY.
 */
export async function initiateStagingTransaction(
  orderId: string,
  amount: number,
  customerId?: string
): Promise<{ success: boolean; txnToken?: string; error?: string; raw?: unknown }> {
  const validation = validatePaytmStagingConfig();
  if (!validation.configured) {
    return { success: false, error: validation.error };
  }

  const { host, mid, merchantKey, website } = PAYTM_STAGING_CONFIG;
  const custId = customerId || `CUST_${orderId}`;

  const paytmParamsBody = {
    requestType: "Payment",
    mid,
    websiteName: website,
    orderId,
    callbackUrl: `${host}/theia/paytmCallback?ORDER_ID=${orderId}`,
    txnAmount: {
      value: amount.toFixed(2),
      currency: "INR",
    },
    userInfo: {
      custId,
    },
  };

  try {
    // Generate signature using Paytm's official checksum utility
    const signature = await PaytmChecksum.generateSignature(
      JSON.stringify(paytmParamsBody),
      merchantKey
    );

    const postPayload = {
      body: paytmParamsBody,
      head: {
        signature,
      },
    };

    const endpoint = `${host}/theia/api/v1/initiateTransaction?mid=${encodeURIComponent(mid)}&orderId=${encodeURIComponent(orderId)}`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(postPayload),
    });

    if (!response.ok) {
      return {
        success: false,
        error: `Paytm Initiate Transaction API returned HTTP ${response.status}: ${response.statusText}`,
      };
    }

    const data: PaytmInitiateResponse = await response.json();

    if (data.body?.resultInfo?.resultStatus === "S" && data.body?.txnToken) {
      return {
        success: true,
        txnToken: data.body.txnToken,
        raw: data,
      };
    } else {
      return {
        success: false,
        error: data.body?.resultInfo?.resultMsg || "Failed to acquire transaction token from Paytm.",
        raw: data,
      };
    }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Error initiating transaction with Paytm Staging.",
    };
  }
}

/**
 * Queries Paytm's Transaction Status API (v3) in Staging mode.
 * Cryptographically verifies response authenticity using PaytmChecksum.verifySignature.
 */
export async function queryStagingTransactionStatus(
  orderId: string
): Promise<{
  success: boolean;
  signatureVerified: boolean;
  status?: string;
  orderId?: string;
  txnId?: string;
  txnAmount?: string;
  currency?: string;
  raw?: PaytmStatusResponse;
  error?: string;
}> {
  const validation = validatePaytmStagingConfig();
  if (!validation.configured) {
    return {
      success: false,
      signatureVerified: false,
      error: validation.error,
    };
  }

  const { host, mid, merchantKey } = PAYTM_STAGING_CONFIG;

  const statusBody = {
    mid,
    orderId,
  };

  try {
    // Generate signature for the status query body
    const signature = await PaytmChecksum.generateSignature(
      JSON.stringify(statusBody),
      merchantKey
    );

    const payload = {
      body: statusBody,
      head: {
        signature,
      },
    };

    const endpoint = `${host}/v3/order/status`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return {
        success: false,
        signatureVerified: false,
        error: `Paytm Transaction Status API returned HTTP ${response.status}`,
      };
    }

    const data: PaytmStatusResponse = await response.json();

    // Verify response signature if present
    let isSignatureValid = false;
    if (data.head?.signature && data.body) {
      isSignatureValid = await PaytmChecksum.verifySignature(
        JSON.stringify(data.body),
        merchantKey,
        data.head.signature
      );
    }

    const resultStatus = data.body?.resultInfo?.resultStatus;

    return {
      success: true,
      signatureVerified: isSignatureValid,
      status: resultStatus,
      orderId: data.body?.orderId,
      txnId: data.body?.txnId,
      txnAmount: data.body?.txnAmount,
      currency: data.body?.currency || "INR",
      raw: data,
    };
  } catch (err) {
    return {
      success: false,
      signatureVerified: false,
      error: err instanceof Error ? err.message : "Error querying transaction status from Paytm.",
    };
  }
}
