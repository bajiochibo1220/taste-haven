import axios from "axios";
import { getMpesaConfig } from "./mpesa-config";

async function getToken(apiBaseUrl: string, consumerKey: string, consumerSecret: string): Promise<string> {
  const auth = Buffer.from(`${consumerKey}:${consumerSecret}`).toString("base64");
  const { data } = await axios.get(`${apiBaseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
    timeout: 15_000,
  });
  if (typeof data?.access_token !== "string" || !data.access_token) {
    throw new Error("M-Pesa OAuth did not return an access token.");
  }
  return data.access_token;
}

const timestamp = () => new Date(Date.now() + 3 * 3600_000).toISOString().replace(/\D/g, "").slice(0, 14);

export async function stkPush(opts: { phone: string; amount: number; reference: string }) {
  const config = getMpesaConfig();
  if (!/^254[17]\d{8}$/.test(opts.phone)) {
    throw new Error("M-Pesa phone number must be a Kenyan mobile number in 254 format.");
  }
  if (!Number.isFinite(opts.amount) || opts.amount <= 0 || !opts.reference.trim()) {
    throw new Error("M-Pesa amount and order reference must be valid.");
  }

  const token = await getToken(config.apiBaseUrl, config.consumerKey, config.consumerSecret);
  const ts = timestamp();
  const password = Buffer.from(config.shortcode + config.passkey + ts).toString("base64");
  const { data } = await axios.post(
    `${config.apiBaseUrl}/mpesa/stkpush/v1/processrequest`,
    {
      BusinessShortCode: config.shortcode,
      Password: password,
      Timestamp: ts,
      TransactionType: config.transactionType,
      Amount: Math.ceil(opts.amount),
      PartyA: opts.phone,
      PartyB: config.shortcode,
      PhoneNumber: opts.phone,
      CallBackURL: config.callbackUrl,
      AccountReference: opts.reference.slice(0, 12),
      TransactionDesc: "Taste Haven order",
    },
    { headers: { Authorization: `Bearer ${token}` }, timeout: 15_000 },
  );
  if (String(data.ResponseCode) !== "0") {
    throw new Error(typeof data.ResponseDescription === "string" ? data.ResponseDescription : "M-Pesa rejected the payment request.");
  }
  return data as { CheckoutRequestID: string; MerchantRequestID: string; ResponseCode: string };
}
