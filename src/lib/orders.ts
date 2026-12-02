import fs from "fs";
import path from "path";
import { productPacks } from "./config";

export interface OrderRecord {
  orderId: string;
  packId: string;
  packWeight: string;
  unitPrice: number;
  quantity: number;
  amount: number;
  currency: "INR";
  status: "PENDING" | "PAID" | "FAILED" | "EXPIRED";
  createdAt: number;
  paidAt?: number;
  paytmTxnId?: string;
  customerNote?: string;
}

const isProduction = process.env.NODE_ENV === "production";
const redisUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();
const isDatabaseConfigured = Boolean(redisUrl && redisToken);

// Local JSON file path: data/orders.json (ONLY for local development)
const DATA_DIR = path.join(process.cwd(), "data");
const ORDERS_FILE = path.join(DATA_DIR, "orders.json");

// In-memory cache for local development
const globalOrders = global as unknown as { __razi_chai_orders?: Map<string, OrderRecord> };
if (!globalOrders.__razi_chai_orders) {
  globalOrders.__razi_chai_orders = new Map<string, OrderRecord>();
}
const localOrderCache = globalOrders.__razi_chai_orders;

// ---------------------------------------------------------------------------
// Upstash Redis Cloud Storage (Production Persistent Storage)
// ---------------------------------------------------------------------------
async function setRedisOrder(order: OrderRecord): Promise<void> {
  if (!redisUrl || !redisToken) {
    throw new Error("Upstash Redis credentials are not configured.");
  }
  // Store with 7-day expiration for pending orders; permanent record for verified orders
  const key = `order:${order.orderId}`;
  const endpoint = `${redisUrl.replace(/\/$/, "")}/set/${encodeURIComponent(key)}`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${redisToken}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(order),
  });

  if (!response.ok) {
    throw new Error(`Upstash Redis set failed with HTTP ${response.status}: ${response.statusText}`);
  }
}

async function getRedisOrder(orderId: string): Promise<OrderRecord | undefined> {
  if (!redisUrl || !redisToken) {
    throw new Error("Upstash Redis credentials are not configured.");
  }
  const key = `order:${orderId}`;
  const endpoint = `${redisUrl.replace(/\/$/, "")}/get/${encodeURIComponent(key)}`;

  const response = await fetch(endpoint, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${redisToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Upstash Redis get failed with HTTP ${response.status}: ${response.statusText}`);
  }

  const data = await response.json();
  if (!data || data.result === null || data.result === undefined) {
    return undefined;
  }

  if (typeof data.result === "string") {
    try {
      return JSON.parse(data.result);
    } catch {
      return undefined;
    }
  }

  return data.result as OrderRecord;
}

// ---------------------------------------------------------------------------
// Local File Storage (ONLY for local testing)
// ---------------------------------------------------------------------------
function ensureLocalDataFile(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(ORDERS_FILE)) {
      fs.writeFileSync(ORDERS_FILE, JSON.stringify({}, null, 2), "utf-8");
    }
  } catch (err) {
    console.error("Local data directory initialization error:", err);
  }
}

function loadLocalOrders(): void {
  try {
    ensureLocalDataFile();
    if (fs.existsSync(ORDERS_FILE)) {
      const raw = fs.readFileSync(ORDERS_FILE, "utf-8");
      if (raw.trim()) {
        const parsed: Record<string, OrderRecord> = JSON.parse(raw);
        for (const [id, order] of Object.entries(parsed)) {
          localOrderCache.set(id, order);
        }
      }
    }
  } catch (err) {
    console.error("Error reading local orders.json:", err);
  }
}

function saveLocalOrders(): void {
  try {
    ensureLocalDataFile();
    const obj: Record<string, OrderRecord> = {};
    for (const [id, order] of localOrderCache.entries()) {
      obj[id] = order;
    }
    fs.writeFileSync(ORDERS_FILE, JSON.stringify(obj, null, 2), "utf-8");
  } catch (err) {
    console.error("Error saving local orders.json:", err);
  }
}

// Initialize local storage in development
if (!isProduction && !isDatabaseConfigured) {
  loadLocalOrders();
}

// ---------------------------------------------------------------------------
// Public Order API Functions (Safe & Production-Guarded)
// ---------------------------------------------------------------------------

/**
 * Creates and registers a new order on the server.
 * In production: Uses persistent database (Upstash Redis). Does NOT fall back to local file.
 * In development: Uses database if configured, or falls back to data/orders.json.
 */
export async function createServerOrder(
  packId: string,
  quantity: number,
  customerNote?: string
): Promise<OrderRecord> {
  const pack = productPacks.find((p) => p.id === packId);
  if (!pack) {
    throw new Error(`Invalid pack ID: ${packId}`);
  }

  const validQty = Math.max(1, Math.floor(quantity || 1));
  const amount = pack.price * validQty;
  const orderId = `RC_${Date.now()}_${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  const order: OrderRecord = {
    orderId,
    packId: pack.id,
    packWeight: pack.weight,
    unitPrice: pack.price,
    quantity: validQty,
    amount,
    currency: "INR",
    status: "PENDING",
    createdAt: Date.now(),
    customerNote,
  };

  // Production check: Strict cloud database requirement
  if (isProduction) {
    if (!isDatabaseConfigured) {
      throw new Error(
        "Production deployment error: Persistent database storage (UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN) is not configured. Local file storage is disabled in production to prevent data loss."
      );
    }
    await setRedisOrder(order);
    return order;
  }

  // Development mode:
  if (isDatabaseConfigured) {
    await setRedisOrder(order);
  } else {
    localOrderCache.set(orderId, order);
    saveLocalOrders();
  }

  return order;
}

/**
 * Retrieves an order by its unique order ID.
 * In production: Queries persistent database. Does NOT fall back to local file.
 * In development: Queries database if configured, or local orders.json.
 */
export async function getServerOrder(orderId: string): Promise<OrderRecord | undefined> {
  if (isProduction) {
    if (!isDatabaseConfigured) {
      throw new Error(
        "Production deployment error: Persistent database storage (UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN) is not configured. Local file storage is disabled in production."
      );
    }
    return await getRedisOrder(orderId);
  }

  // Development mode:
  if (isDatabaseConfigured) {
    return await getRedisOrder(orderId);
  }

  if (!localOrderCache.has(orderId)) {
    loadLocalOrders();
  }
  return localOrderCache.get(orderId);
}

/**
 * Verification safeguard: Validates that Paytm's returned transaction details
 * exactly match the original server-created order in orderId, amount, and currency.
 */
export async function verifyOrderMatch(
  orderId: string,
  paytmOrderId: string,
  paytmAmount: string | number,
  paytmCurrency?: string
): Promise<{ matches: boolean; reason?: string; order?: OrderRecord }> {
  const originalOrder = await getServerOrder(orderId);
  if (!originalOrder) {
    return {
      matches: false,
      reason: `Order ${orderId} was not found on the server. Transaction cannot be validated.`,
    };
  }

  // 1. Confirm Order ID matches
  if (paytmOrderId !== originalOrder.orderId) {
    return {
      matches: false,
      reason: `Order ID mismatch: Server expected ${originalOrder.orderId}, but Paytm reported ${paytmOrderId}.`,
      order: originalOrder,
    };
  }

  // 2. Confirm Amount matches (normalized comparison)
  const numericPaytmAmount = typeof paytmAmount === "string" ? parseFloat(paytmAmount) : paytmAmount;
  const tolerance = 0.001;
  if (Math.abs(numericPaytmAmount - originalOrder.amount) > tolerance) {
    return {
      matches: false,
      reason: `Amount mismatch: Server expected ₹${originalOrder.amount.toFixed(2)}, but Paytm reported ₹${numericPaytmAmount.toFixed(2)}.`,
      order: originalOrder,
    };
  }

  // 3. Confirm Currency
  if (paytmCurrency && paytmCurrency.toUpperCase() !== "INR") {
    return {
      matches: false,
      reason: `Currency mismatch: Expected INR, received ${paytmCurrency}.`,
      order: originalOrder,
    };
  }

  return { matches: true, order: originalOrder };
}

/**
 * Marks the order as successfully paid with the confirmed Paytm transaction ID.
 */
export async function markOrderPaid(orderId: string, paytmTxnId: string): Promise<OrderRecord> {
  const order = await getServerOrder(orderId);
  if (!order) {
    throw new Error(`Order ${orderId} not found.`);
  }

  order.status = "PAID";
  order.paidAt = Date.now();
  order.paytmTxnId = paytmTxnId;

  if (isProduction || isDatabaseConfigured) {
    await setRedisOrder(order);
  } else {
    localOrderCache.set(orderId, order);
    saveLocalOrders();
  }

  return order;
}

/**
 * Marks the order as failed.
 */
export async function markOrderFailed(orderId: string): Promise<OrderRecord | undefined> {
  const order = await getServerOrder(orderId);
  if (order && order.status === "PENDING") {
    order.status = "FAILED";
    if (isProduction || isDatabaseConfigured) {
      await setRedisOrder(order);
    } else {
      localOrderCache.set(orderId, order);
      saveLocalOrders();
    }
  }
  return order;
}
