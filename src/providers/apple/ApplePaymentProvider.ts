import { PaymentProvider } from "../../core/PaymentProvider";

export class ApplePaymentProvider implements PaymentProvider {
  authorize(amount: number): string {
    console.log(`[Apple Pay] Authorizing $${amount}`);
    return "transaction-id";
  }

  capture(transactionId: string): void {
    console.log(`[Apple Pay] Capturing transaction ${transactionId}`);
  }

  refund(transactionId: string): void {
    console.log(`[Apple Pay] Refunding transaction ${transactionId}`);
  }
}
