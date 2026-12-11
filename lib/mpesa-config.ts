export type MpesaEnvironment = "sandbox" | "production";
export type MpesaTransactionType = "CustomerPayBillOnline" | "CustomerBuyGoodsOnline";

export type MpesaConfig = {
  environment: MpesaEnvironment;
  apiBaseUrl: string;
  consumerKey: string;
  consumerSecret: string;
  passkey: string;
  shortcode: string;
  transactionType: MpesaTransactionType;
  callbackUrl: string;
};

function requiredSetting(
  env: Record<string, string | undefined>,
  name: string,
): string {
  const value = env[name]?.trim();
  if (!value) throw new Error(`Missing required M-Pesa setting: ${name}`);
  if (/^(replace-with|your[-_]|change[-_]?me|placeholder)/i.test(value)) {
    throw new Error(`M-Pesa setting ${name} still contains a placeholder.`);
  }
  return value;
}

function publicCallbackUrl(value: string): string {
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error("MPESA_CALLBACK_URL must be a valid public HTTPS URL.");
  }

  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.port ||
    url.hostname === "localhost" ||
    url.hostname.endsWith(".localhost") ||
    [".local", ".test", ".example"].some((suffix) => url.hostname.endsWith(suffix)) ||
    /^(10\.|127\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(url.hostname) ||
    url.hostname === "::1"
  ) {
    throw new Error("MPESA_CALLBACK_URL must use a publicly reachable HTTPS domain.");
  }

  url.pathname = url.pathname.replace(/\/{2,}/g, "/");
  if (url.pathname !== "/api/mpesa/callback") {
    throw new Error("MPESA_CALLBACK_URL must end at /api/mpesa/callback.");
  }
  return url.toString();
}

export function getMpesaConfig(
  env: Record<string, string | undefined> = process.env,
): MpesaConfig {
  const environment = (env.MPESA_ENVIRONMENT ?? "sandbox").trim().toLowerCase();
  if (environment !== "sandbox" && environment !== "production") {
    throw new Error("MPESA_ENVIRONMENT must be sandbox or production.");
  }

  const transactionType =
    env.MPESA_TRANSACTION_TYPE?.trim() || "CustomerPayBillOnline";
  if (
    transactionType !== "CustomerPayBillOnline" &&
    transactionType !== "CustomerBuyGoodsOnline"
  ) {
    throw new Error(
      "MPESA_TRANSACTION_TYPE must be CustomerPayBillOnline (PayBill) or CustomerBuyGoodsOnline (Till).",
    );
  }

  const shortcode = requiredSetting(env, "MPESA_SHORTCODE");
  if (!/^\d+$/.test(shortcode)) {
    throw new Error("MPESA_SHORTCODE must contain digits only.");
  }

  return {
    environment,
    apiBaseUrl:
      environment === "production"
        ? "https://api.safaricom.co.ke"
        : "https://sandbox.safaricom.co.ke",
    consumerKey: requiredSetting(env, "MPESA_CONSUMER_KEY"),
    consumerSecret: requiredSetting(env, "MPESA_CONSUMER_SECRET"),
    passkey: requiredSetting(env, "MPESA_PASSKEY"),
    shortcode,
    transactionType,
    callbackUrl: publicCallbackUrl(requiredSetting(env, "MPESA_CALLBACK_URL")),
  };
}
