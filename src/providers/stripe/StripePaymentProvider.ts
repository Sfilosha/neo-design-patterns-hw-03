import { PaymentProvider } from "../../core/PaymentProvider";

export class StripePaymentProvider implements PaymentProvider {
  authorize(amount: number): string {
    console.log(`[Stripe] Authorizing $${amount}`);
    return "transaction-id";
  }

  capture(transactionId: string): void {
    console.log(`[Stripe] Capturing transaction ${transactionId}`);
  }

  refund(transactionId: string): void {
    console.log(`[Stripe] Refunding transaction ${transactionId}`);
  }
}
