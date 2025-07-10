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

  async createDelayedPaymentSubscription(
    amount: number,
    customerId: string,
    paymentMethodId: string,
    serviceDate: string,
    frequency: string,
    metadata: Record<string, string>
  ): Promise<Stripe.Subscription> {
    // Calculate trial days until 1 day after service
    const today = new Date();
    today.setHours(0, 0, 0, 0); // Reset time to start of day for accurate comparison
    
    const chargeDate = new Date(serviceDate);
    chargeDate.setDate(chargeDate.getDate() + 1); // 1 day after service
    chargeDate.setHours(0, 0, 0, 0); // Reset time to start of day
    
    const msPerDay = 24 * 60 * 60 * 1000;
    const diffInMs = chargeDate.getTime() - today.getTime();
    const trialDays = Math.max(2, Math.ceil(diffInMs / msPerDay)); // Minimum 2 days trial
    
    logStep("Calculated trial period", { 
      serviceDate, 
      chargeDate: chargeDate.toISOString(), 
      trialDays,
      frequency
    });

    // Determine billing interval based on frequency
    let interval: "month" | "week" = "month";
    let intervalCount = 1;
    let isOneTime = false;
    
    switch (frequency.toLowerCase()) {
      case "weekly":
        interval = "week";
        intervalCount = 1;
        break;
      case "fortnightly":
        interval = "week";
        intervalCount = 2;
        break;
      case "monthly":
        interval = "month";
        intervalCount = 1;
        break;
      case "one time":
      default:
        interval = "month"; // Required for subscriptions, but we'll cancel it after first charge
        intervalCount = 1;
        isOneTime = true;
        break;
    }

    // Create a price for this amount and frequency
    const price = await this.stripe.prices.create({
      unit_amount: amount,
      currency: "aud",
      recurring: { 
        interval,
        interval_count: intervalCount
      },
      product_data: {
        name: `Cleaning Service - ${frequency}`
      },
      metadata: { 
        one_time_service: isOneTime.toString(),
        frequency: frequency,
        ...metadata
      }
    });

    logStep("Created price", { 
      priceId: price.id, 
      amount, 
      interval,
      isOneTime
    });

    // Prepare subscription data
    const subscriptionData: Stripe.SubscriptionCreateParams = {
      customer: customerId,
      items: [{ price: price.id }],
      default_payment_method: paymentMethodId,
      trial_period_days: trialDays,
      payment_behavior: 'allow_incomplete', // Prevent immediate payment
      proration_behavior: 'none', // Don't prorate during trial
      metadata: {
        ...metadata,
        type: isOneTime ? "one_time_service" : "recurring_service",
        service_date: serviceDate,
        charge_date: chargeDate.toISOString(),
        frequency: frequency
      }
    };

    // Only set cancel_at for one-time payments (trial period hack)
    if (isOneTime) {
      // Set cancel date to 2 days after charge to ensure it only charges once
      subscriptionData.cancel_at = Math.floor(Date.now() / 1000) + ((trialDays + 2) * 86400);
      logStep("One-time payment: setting cancel_at", { cancelAt: subscriptionData.cancel_at });
    } else {
      logStep("Recurring payment: no cancel_at set");
    }

    // Create subscription
    logStep("About to create subscription with data", {
      customerId,
      priceId: price.id,
      trialDays,
      paymentMethodId,
      isOneTime
    });
    
    const subscription = await this.stripe.subscriptions.create(subscriptionData);

    logStep("Created subscription", {
      subscriptionId: subscription.id,
      status: subscription.status,
      trialEnd: subscription.trial_end,
      trialEndDate: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null,
      cancelAt: subscription.cancel_at,
      cancelAtDate: subscription.cancel_at ? new Date(subscription.cancel_at * 1000).toISOString() : null,
      isRecurring: !isOneTime,
      currentPeriodEnd: subscription.current_period_end ? new Date(subscription.current_period_end * 1000).toISOString() : null,
      latestInvoice: subscription.latest_invoice
    });

    return subscription;
  }
}