// Runtime validation coverage for: Daraja environment and merchant configuration.
import { describe, expect, it } from "vitest";
import { getMpesaConfig } from "./mpesa-config";

const validEnv: Record<string, string | undefined> = {
  MPESA_ENVIRONMENT: "sandbox",
  MPESA_CONSUMER_KEY: "test-consumer-key",
  MPESA_CONSUMER_SECRET: "test-consumer-secret",
  MPESA_PASSKEY: "test-passkey",
  MPESA_SHORTCODE: "123456",
  MPESA_TRANSACTION_TYPE: "CustomerPayBillOnline",
  MPESA_CALLBACK_URL: "https://tastehaven.co.ke/api/mpesa/callback",
};

describe("M-Pesa configuration", () => {
  it("uses the Daraja sandbox endpoint and PayBill type", () => {
    const config = getMpesaConfig(validEnv);
    expect(config.apiBaseUrl).toBe("https://sandbox.safaricom.co.ke");
    expect(config.transactionType).toBe("CustomerPayBillOnline");
    expect(config.callbackUrl).toBe("https://tastehaven.co.ke/api/mpesa/callback");
  });

  it("selects Buy Goods for a Till configuration", () => {
    const config = getMpesaConfig({
      ...validEnv,
      MPESA_TRANSACTION_TYPE: "CustomerBuyGoodsOnline",
    });
    expect(config.transactionType).toBe("CustomerBuyGoodsOnline");
  });

  it("selects the production API only when production is explicit", () => {
    const config = getMpesaConfig({ ...validEnv, MPESA_ENVIRONMENT: "production" });
    expect(config.apiBaseUrl).toBe("https://api.safaricom.co.ke");
  });

  it("rejects local callback URLs and paths other than the callback route", () => {
    expect(() =>
      getMpesaConfig({ ...validEnv, MPESA_CALLBACK_URL: "http://localhost:3000/api/mpesa/callback" }),
    ).toThrow(/publicly reachable HTTPS/);
    expect(() =>
      getMpesaConfig({ ...validEnv, MPESA_CALLBACK_URL: "https://tastehaven.co.ke/callback" }),
    ).toThrow(/\/api\/mpesa\/callback/);
  });

  it("rejects missing and placeholder credentials", () => {
    expect(() => getMpesaConfig({ ...validEnv, MPESA_PASSKEY: "" })).toThrow(/MPESA_PASSKEY/);
    expect(() =>
      getMpesaConfig({ ...validEnv, MPESA_CONSUMER_KEY: "replace-with-key" }),
    ).toThrow(/placeholder/);
  });
});
