// API Route: /api/stripe/payment-history
import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

export const dynamic = 'force-dynamic';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-07-30.basil',
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Find customer by email
    const customers = await stripe.customers.list({
      email: email,
      limit: 1,
    });

    if (customers.data.length === 0) {
      return NextResponse.json({
        payments: [],
        subscriptions: [],
      });
    }

    const customer = customers.data[0];

    // Get payment intents
    const paymentIntents = await stripe.paymentIntents.list({
      customer: customer.id,
      limit: 50,
    });

    // Get subscriptions
    const subscriptions = await stripe.subscriptions.list({
      customer: customer.id,
      limit: 50,
    });

    return NextResponse.json({
      payments: paymentIntents.data.map(pi => ({
        id: pi.id,
        amount: pi.amount,
        currency: pi.currency,
        status: pi.status,
        description: pi.description,
        created: pi.created,
        metadata: pi.metadata,
      })),
      subscriptions: subscriptions.data.map((sub: any) => ({
        id: sub.id,
        status: sub.status,
        created: (sub as any).created,
        current_period_start: (sub as any).current_period_start || null,
        current_period_end: (sub as any).current_period_end || null,
        items: sub.items?.data?.map((item: any) => ({
          price_id: item.price?.id || null,
          amount: item.price?.unit_amount || null,
          currency: item.price?.currency || null,
          interval: item.price?.recurring?.interval || null,
        })) || [],
      })),
    });
  } catch (error) {
    console.error('Error retrieving payment history:', error);
    return NextResponse.json(
      { error: 'Failed to retrieve payment history' },
      { status: 500 }
    );
  }
}
