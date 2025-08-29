// Stripe Payment Integration
import { loadStripe, Stripe } from '@stripe/stripe-js';

interface PaymentIntentData {
  amount: number;
  currency: string;
  description?: string;
  metadata?: Record<string, string>;
}

interface DonationData {
  amount: number;
  donorName: string;
  donorEmail: string;
  projectId?: string;
  projectName?: string;
  isRecurring?: boolean;
  frequency?: 'monthly' | 'yearly';
}

interface SubscriptionData {
  priceId: string;
  customerEmail: string;
  customerName?: string;
  metadata?: Record<string, string>;
}

export class StripePaymentService {
  private stripe: Promise<Stripe | null>;
  private publishableKey: string;

  constructor() {
    this.publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';
    this.stripe = loadStripe(this.publishableKey);
  }

  // Initialize payment for environmental projects
  async createPaymentIntent(paymentData: PaymentIntentData) {
    try {
      const response = await fetch('/api/stripe/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
      });

      if (!response.ok) {
        throw new Error('Failed to create payment intent');
      }

      const { client_secret } = await response.json();
      return client_secret;
    } catch (error) {
      console.error('Error creating payment intent:', error);
      throw error;
    }
  }

  // Process donation to environmental projects
  async processDonation(donationData: DonationData) {
    try {
      const stripe = await this.stripe;
      if (!stripe) throw new Error('Stripe not loaded');

      const paymentIntent = await this.createPaymentIntent({
        amount: donationData.amount * 100, // Convert to cents
        currency: 'usd',
        description: `Donation to ${donationData.projectName || 'Environmental Project'}`,
        metadata: {
          donorName: donationData.donorName,
          donorEmail: donationData.donorEmail,
          projectId: donationData.projectId || '',
          type: 'donation'
        }
      });

      return {
        clientSecret: paymentIntent,
        amount: donationData.amount,
        currency: 'usd'
      };
    } catch (error) {
      console.error('Error processing donation:', error);
      throw error;
    }
  }

  // Create subscription for recurring donations
  async createSubscription(subscriptionData: SubscriptionData) {
    try {
      const response = await fetch('/api/stripe/create-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(subscriptionData),
      });

      if (!response.ok) {
        throw new Error('Failed to create subscription');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error creating subscription:', error);
      throw error;
    }
  }

  // Confirm payment with card element
  async confirmPayment(clientSecret: string, paymentElement: any) {
    try {
      const stripe = await this.stripe;
      if (!stripe) throw new Error('Stripe not loaded');

      const { error, paymentIntent } = await stripe.confirmPayment({
        elements: paymentElement,
        clientSecret,
        confirmParams: {
          return_url: `${window.location.origin}/payment/success`,
        },
      });

      if (error) {
        console.error('Payment confirmation error:', error);
        return { error };
      }

      return { paymentIntent };
    } catch (error) {
      console.error('Error confirming payment:', error);
      return { error: error as any };
    }
  }

  // Create Stripe Elements for payment form
  async createElements(clientSecret: string) {
    try {
      const stripe = await this.stripe;
      if (!stripe) throw new Error('Stripe not loaded');

      const elements = stripe.elements({
        clientSecret,
        appearance: {
          theme: 'stripe',
          variables: {
            colorPrimary: '#22c55e', // Green for environmental theme
            colorBackground: '#ffffff',
            colorText: '#1f2937',
            colorDanger: '#ef4444',
            fontFamily: 'Inter, sans-serif',
            spacingUnit: '4px',
            borderRadius: '8px',
          }
        }
      });

      const paymentElement = elements.create('payment');
      
      return { elements, paymentElement };
    } catch (error) {
      console.error('Error creating elements:', error);
      throw error;
    }
  }

  // Get payment status
  async getPaymentStatus(paymentIntentId: string) {
    try {
      const response = await fetch(`/api/stripe/payment-status?payment_intent=${paymentIntentId}`);
      
      if (!response.ok) {
        throw new Error('Failed to get payment status');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting payment status:', error);
      throw error;
    }
  }

  // Cancel subscription
  async cancelSubscription(subscriptionId: string) {
    try {
      const response = await fetch('/api/stripe/cancel-subscription', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ subscriptionId }),
      });

      if (!response.ok) {
        throw new Error('Failed to cancel subscription');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error canceling subscription:', error);
      throw error;
    }
  }

  // Get customer's payment history
  async getPaymentHistory(customerEmail: string) {
    try {
      const response = await fetch(`/api/stripe/payment-history?email=${customerEmail}`);
      
      if (!response.ok) {
        throw new Error('Failed to get payment history');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error getting payment history:', error);
      throw error;
    }
  }
}

export const stripeService = new StripePaymentService();

// Predefined donation amounts for environmental projects
export const DONATION_AMOUNTS = [
  { value: 10, label: '$10', description: 'Plant 2 trees' },
  { value: 25, label: '$25', description: 'Fund 1 day of research' },
  { value: 50, label: '$50', description: 'Support 1 week of monitoring' },
  { value: 100, label: '$100', description: 'Fund equipment for field work' },
  { value: 250, label: '$250', description: 'Support 1 month of conservation' },
  { value: 500, label: '$500', description: 'Fund major research initiative' },
];

// Environmental project categories for funding
export const PROJECT_CATEGORIES = [
  {
    id: 'reforestation',
    name: 'Reforestation',
    description: 'Tree planting and forest restoration projects',
    icon: '🌳'
  },
  {
    id: 'ocean_cleanup',
    name: 'Ocean Cleanup',
    description: 'Marine pollution removal and ocean conservation',
    icon: '🌊'
  },
  {
    id: 'renewable_energy',
    name: 'Renewable Energy',
    description: 'Solar, wind, and clean energy projects',
    icon: '⚡'
  },
  {
    id: 'wildlife_conservation',
    name: 'Wildlife Conservation',
    description: 'Protecting endangered species and habitats',
    icon: '🦎'
  },
  {
    id: 'climate_research',
    name: 'Climate Research',
    description: 'Scientific research on climate change',
    icon: '🔬'
  },
  {
    id: 'sustainable_agriculture',
    name: 'Sustainable Agriculture',
    description: 'Eco-friendly farming and food systems',
    icon: '🌱'
  }
];

// React hooks for payment functionality
export const useStripePayment = () => {
  const processEnvironmentalDonation = async (donationData: DonationData) => {
    try {
      const result = await stripeService.processDonation(donationData);
      return result;
    } catch (error) {
      console.error('Donation processing error:', error);
      throw error;
    }
  };

  const setupRecurringDonation = async (subscriptionData: SubscriptionData) => {
    try {
      const result = await stripeService.createSubscription(subscriptionData);
      return result;
    } catch (error) {
      console.error('Subscription setup error:', error);
      throw error;
    }
  };

  const cancelRecurringDonation = async (subscriptionId: string) => {
    try {
      const result = await stripeService.cancelSubscription(subscriptionId);
      return result;
    } catch (error) {
      console.error('Subscription cancellation error:', error);
      throw error;
    }
  };

  return {
    processEnvironmentalDonation,
    setupRecurringDonation,
    cancelRecurringDonation,
    stripeService,
    DONATION_AMOUNTS,
    PROJECT_CATEGORIES
  };
};
