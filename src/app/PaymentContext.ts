import { PaymentProviderFactory } from "../core/PaymentProviderFactory";

export class PaymentContext {
  constructor(private factory: PaymentProviderFactory) {}

  processPayment(amount: number): void {
    const provider = this.factory.createPaymentProvider();
    const transactionId = provider.authorize(amount);

    // console.log("DEBUG:", transactionId, typeof transactionId);

    provider.capture(transactionId);
    provider.refund(transactionId);
  }

  
}
