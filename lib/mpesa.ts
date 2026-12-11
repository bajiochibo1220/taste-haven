import axios from "axios";

// All credentials come from server-side env only.
const base = () =>
  process.env.MPESA_ENVIRONMENT === "production"
    ? "https://api.safaricom.co.ke"
    : "https://sandbox.safaricom.co.ke";

async function getToken(): Promise<string> {
  const auth = Buffer.from(
    `${process.env.MPESA_CONSUMER_KEY}:${process.env.MPESA_CONSUMER_SECRET}`
  ).toString("base64");
  const { data } = await axios.get(`${base()}/oauth/v1/generate?grant_type=client_credentials`, {
    headers: { Authorization: `Basic ${auth}` },
  });
  return data.access_token;
}

// Daraja expects YYYYMMDDHHmmss; use Nairobi time (UTC+3).
const timestamp = () => new Date(Date.now() + 3 * 3600_000).toISOString().replace(/\D/g, "").slice(0, 14);

export async function stkPush(opts: { phone: string; amount: number; reference: string }) {
  const token = await getToken();
  const ts = timestamp();
  const shortcode = process.env.MPESA_SHORTCODE!;
  const password = Buffer.from(shortcode + process.env.MPESA_PASSKEY + ts).toString("base64");
  const { data } = await axios.post(
    `${base()}/mpesa/stkpush/v1/processrequest`,
    {
      BusinessShortCode: shortcode,
      Password: password,
      Timestamp: ts,
      TransactionType: process.env.MPESA_TRANSACTION_TYPE ?? "CustomerPayBillOnline",
      Amount: Math.ceil(opts.amount),
      PartyA: opts.phone,
      PartyB: shortcode,
      PhoneNumber: opts.phone,
      CallBackURL: process.env.MPESA_CALLBACK_URL,
      AccountReference: opts.reference.slice(0, 12),
      TransactionDesc: "Taste Haven order",
    },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return data as { CheckoutRequestID: string; MerchantRequestID: string; ResponseCode: string };
}
