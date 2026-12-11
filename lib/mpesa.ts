import axios from "axios";

function requiredSetting(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required M-Pesa setting: ${name}`);
  return value;
}

function baseUrl(): string {
  const environment = (process.env.MPESA_ENVIRONMENT ?? "sandbox").trim().toLowerCase();
  if (environment === "production") return "https://api.safaricom.co.ke";
  if (environment === "sandbox") return "https://sandbox.safaricom.co.ke";
  throw new Error("MPESA_ENVIRONMENT must be sandbox or production.");
}

async function getToken(): Promise<string> {
  const auth = Buffer.from(
    `${requiredSetting("MPESA_CONSUMER_KEY")}:${requiredSetting("MPESA_CONSUMER_SECRET")}`
  ).toString("base64");
  const { data } = await axios.get(`${baseUrl()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  return data.access_token;
}

// Daraja expects YYYYMMDDHHmmss; use Nairobi time (UTC+3).
const timestamp = () => new Date(Date.now() + 3 * 3600_000).toISOString().replace(/\D/g, "").slice(0, 14);

export async function stkPush(opts: { phone: string; amount: number; reference: string }) {
  const token = await getToken();
  const ts = timestamp();
  const shortcode = requiredSetting("MPESA_SHORTCODE");
  const passkey = requiredSetting("MPESA_PASSKEY");
  const callbackUrl = new URL(requiredSetting("MPESA_CALLBACK_URL"));
  if (callbackUrl.protocol !== "https:") throw new Error("MPESA_CALLBACK_URL must use public HTTPS.");
  if (["localhost", "127.0.0.1"].includes(callbackUrl.hostname) || callbackUrl.hostname.endsWith(".local")) {
    throw new Error("MPESA_CALLBACK_URL must use a publicly reachable domain.");
  }
  callbackUrl.pathname = callbackUrl.pathname.replace(/\/{2,}/g, "/");
  if (!callbackUrl.pathname.endsWith("/api/mpesa/callback")) {
    throw new Error("MPESA_CALLBACK_URL must end in /api/mpesa/callback.");
  }
  const password = Buffer.from(shortcode + passkey + ts).toString("base64");
  const { data } = await axios.post(
    `${baseUrl()}/mpesa/stkpush/v1/processrequest`,
    {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: ts,
      TransactionType: process.env.MPESA_TRANSACTION_TYPE?.trim() || "CustomerPayBillOnline",
      Amount: Math.ceil(opts.amount),
      PartyA: opts.phone,
      PartyB: shortcode,
      PhoneNumber: opts.phone,
      CallBackURL: callbackUrl.toString(),
      AccountReference: opts.reference.slice(0, 12),
      TransactionDesc: "Taste Haven order",
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  if (String(data.ResponseCode) !== "0") {
    throw new Error(typeof data.ResponseDescription === "string" ? data.ResponseDescription : "M-Pesa rejected the payment request.");
  }
  return data as { CheckoutRequestID: string; MerchantRequestID: string; ResponseCode: string };
}
