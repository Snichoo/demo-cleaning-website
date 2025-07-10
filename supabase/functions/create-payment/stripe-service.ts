// Stripe service for payment processing

import Stripe from "https://esm.sh/stripe@14.21.0";

const logStep = (step: string, details?: any) => {
  const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
  console.log(`[STRIPE-SERVICE] ${step}${detailsStr}`);
};

export class StripeService {
  private stripe: Stripe;

  constructor(secretKey: string) {
    this.stripe = new Stripe(secretKey, { apiVersion: "2023-10-16" });
  }

  async findOrCreateCustomer(email: string, firstName: string, lastName: string): Promise<string> {
    // Check if customer exists
    const customers = await this.stripe.customers.list({ 
      email: email, 
      limit: 1 
    });
    
    let customerId;
    if (customers.data.length > 0) {
      customerId = customers.data[0].id;
      logStep("Found existing customer", { customerId });
    } else {
      // Create new customer
      const customer = await this.stripe.customers.create({
        email: email,
        name: `${firstName} ${lastName}`,
      });
      customerId = customer.id;
      logStep("Created new customer", { customerId });
    }

    return customerId;
  }

  async attachPaymentMethod(paymentMethodId: string, customerId: string): Promise<void> {
    await this.stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });
    logStep("Payment method attached to customer");
  }

  async createPaymentIntent(
    amount: number, 
    customerId: string, 
    paymentMethodId: string, 
    returnUrl: string,
    metadata: Record<string, string>
  ): Promise<Stripe.PaymentIntent> {
    const paymentIntent = await this.stripe.paymentIntents.create({
      amount: amount,
      currency: "aud",
      customer: customerId,
      payment_method: paymentMethodId,
      confirmation_method: "manual",
      confirm: true,
      return_url: returnUrl,
      metadata: metadata
    });

    logStep("Payment intent created", { 
      paymentIntentId: paymentIntent.id, 
      status: paymentIntent.status,
      amount: paymentIntent.amount
    });

    return paymentIntent;
  }
}