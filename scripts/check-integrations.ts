import { getMpesaConfig } from "../lib/mpesa-config";

try {
  const config = getMpesaConfig();
  console.log(`M-Pesa configuration: ready (${config.environment})`);
  console.log(`Transaction type: ${config.transactionType}`);
  console.log("Daraja credentials: present (values hidden)");
  console.log("Callback: public HTTPS URL and expected path");
  console.log("WhatsApp: administered in Site Settings; phone validation runs when saved");
} catch (error) {
  console.error(
    "Integration configuration: NOT READY",
    error instanceof Error ? error.message : "Unknown configuration error",
  );
  process.exitCode = 1;
}
