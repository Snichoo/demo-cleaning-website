import Stripe from "https://esm.sh/stripe@14.21.0";

export class StripeService {
  private stripe: Stripe;

  constructor(secretKey: string) {
    this.stripe = new Stripe(secretKey, {
      apiVersion: "2023-10-16",
    });
  }

  async findOrCreateCustomer(email: string, firstName?: string, lastName?: string): Promise<string> {
    const logStep = (step: string, details?: any) => {
      const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
      console.log(`[STRIPE-SERVICE] ${step}${detailsStr}`);
    };

    logStep("Finding or creating customer", { email, firstName, lastName });

    // Search for existing customer
    const existingCustomers = await this.stripe.customers.list({
      email: email,
      limit: 1
    });

    if (existingCustomers.data.length > 0) {
      const customerId = existingCustomers.data[0].id;
      logStep("Found existing customer", { customerId });
      return customerId;
    }

    // Create new customer
    const customer = await this.stripe.customers.create({
      email: email,
      name: firstName && lastName ? `${firstName} ${lastName}` : undefined,
      invoice_settings: {
        default_payment_method: undefined,
        custom_fields: null,
        rendering_options: null,
        footer: null
      }
    });

    logStep("Created new customer", { customerId: customer.id });
    return customer.id;
  }

  async attachPaymentMethod(paymentMethodId: string, customerId: string): Promise<void> {
    const logStep = (step: string, details?: any) => {
      const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
      console.log(`[STRIPE-SERVICE] ${step}${detailsStr}`);
    };

    logStep("Attaching payment method to customer", { paymentMethodId, customerId });

    await this.stripe.paymentMethods.attach(paymentMethodId, {
      customer: customerId,
    });

    logStep("Payment method attached successfully");
  }

  async createDelayedPaymentSubscription(
    amount: number,
    customerId: string,
    paymentMethodId: string,
    serviceDate: string,
    frequency: string,
    metadata: Record<string, string> = {}
  ) {
    const logStep = (step: string, details?: any) => {
      const detailsStr = details ? ` - ${JSON.stringify(details)}` : '';
      console.log(`[STRIPE-SERVICE] ${step}${detailsStr}`);
    };

    logStep("Creating delayed payment", { amount, customerId, serviceDate, frequency });

    const today = new Date();
    const chargeDate = new Date(serviceDate);
    chargeDate.setDate(chargeDate.getDate() + 1); // 1 day after service
    chargeDate.setHours(0, 0, 0, 0); // Reset time to start of day
    
    const msPerDay = 24 * 60 * 60 * 1000;
    const diffInMs = chargeDate.getTime() - today.getTime();
    const delayDays = Math.max(2, Math.ceil(diffInMs / msPerDay)); // Minimum 2 days delay
    
    logStep("Calculated delay period", { 
      serviceDate, 
      chargeDate: chargeDate.toISOString(), 
      delayDays,
      frequency
    });

    const isOneTime = frequency.toLowerCase() === "one time";

    if (isOneTime) {
      // For one-time payments, create a subscription with trial period that cancels after first payment
      const price = await this.stripe.prices.create({
        unit_amount: amount,
        currency: "aud",
        recurring: { 
          interval: "month",
          interval_count: 1
        },
        product_data: {
          name: `One-Time Cleaning Service`
        },
        metadata: { 
          frequency: frequency,
          type: "one_time_service",
          ...metadata
        }
      });

      logStep("Created price for one-time payment", { 
        priceId: price.id, 
        amount
      });

      // Create subscription with trial period that charges full amount once then cancels
      const subscription = await this.stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: price.id }],
        default_payment_method: paymentMethodId,
        trial_period_days: delayDays,
        payment_behavior: 'allow_incomplete',
        proration_behavior: 'none', // Prevent proration - charge full amount
        cancel_at_period_end: true, // Cancel at end of first billing period - no future charges
        payment_settings: {
          payment_method_options: {},
          save_default_payment_method: 'off'
        },
        automatic_tax: { enabled: false },
        metadata: {
          ...metadata,
          type: "one_time_service",
          service_date: serviceDate,
          charge_date: chargeDate.toISOString(),
          frequency: frequency
        }
      });

      logStep("Created subscription for one-time payment", {
        subscriptionId: subscription.id,
        status: subscription.status,
        trialEnd: subscription.trial_end,
        trialEndDate: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null,
        cancelAtPeriodEnd: subscription.cancel_at_period_end
      });

      return subscription;
    } else {
      // For recurring payments, create a subscription with trial period
      let interval: "month" | "week" = "month";
      let intervalCount = 1;
      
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
          frequency: frequency,
          ...metadata
        }
      });

      logStep("Created price for recurring payment", { 
        priceId: price.id, 
        amount, 
        interval,
        intervalCount
      });

      // Create subscription with trial period
      const subscription = await this.stripe.subscriptions.create({
        customer: customerId,
        items: [{ price: price.id }],
        default_payment_method: paymentMethodId,
        trial_period_days: delayDays,
        payment_behavior: 'allow_incomplete',
        proration_behavior: 'none',
        payment_settings: {
          payment_method_options: {},
          save_default_payment_method: 'off'
        },
        automatic_tax: { enabled: false },
        metadata: {
          ...metadata,
          type: "recurring_service",
          service_date: serviceDate,
          charge_date: chargeDate.toISOString(),
          frequency: frequency
        }
      });

      logStep("Created subscription for recurring payment", {
        subscriptionId: subscription.id,
        status: subscription.status,
        trialEnd: subscription.trial_end,
        trialEndDate: subscription.trial_end ? new Date(subscription.trial_end * 1000).toISOString() : null
      });

      return subscription;
    }
  }
}