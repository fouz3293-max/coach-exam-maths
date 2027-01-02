import crypto from 'node:crypto';
import type { ExamLevel } from '@/domain/types';

export type CheckoutPlanId = 'student_monthly' | 'student_yearly' | 'teacher_monthly';

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY?.trim());
}

function getAppBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw) return raw.replace(/\/+$/, '');
  return 'http://localhost:3000';
}

const PLAN_STRIPE_SPEC: Record<
  CheckoutPlanId,
  {
    name: string;
    unitAmountCents: number;
    interval: 'month' | 'year';
    envPriceKey: string;
  }
> = {
  student_monthly: {
    name: 'Coach Maths — Abonnement Élève Mensuel',
    unitAmountCents: 990,
    interval: 'month',
    envPriceKey: 'STRIPE_PRICE_STUDENT_MONTHLY',
  },
  student_yearly: {
    name: 'Coach Maths — Abonnement Élève Annuel',
    unitAmountCents: 6900,
    interval: 'year',
    envPriceKey: 'STRIPE_PRICE_STUDENT_YEARLY',
  },
  teacher_monthly: {
    name: 'Coach Maths — Abonnement Enseignant Mensuel',
    unitAmountCents: 1900,
    interval: 'month',
    envPriceKey: 'STRIPE_PRICE_TEACHER_MONTHLY',
  },
};

export interface CreateCheckoutInput {
  plan: CheckoutPlanId;
  email: string;
  displayName: string;
  level?: ExamLevel;
  pin?: string;
  studentId?: string;
  teacherId?: string;
  successPath?: string;
  cancelPath?: string;
}

export async function createStripeCheckoutSession(
  input: CreateCheckoutInput,
): Promise<{ id: string; url: string }> {
  const secretKey = process.env.STRIPE_SECRET_KEY?.trim();
  if (!secretKey) {
    throw new Error('STRIPE_NOT_CONFIGURED');
  }

  const spec = PLAN_STRIPE_SPEC[input.plan];
  const baseUrl = getAppBaseUrl();
  const successUrl = `${baseUrl}${input.successPath ?? '/tarifs?checkout=success'}`;
  const cancelUrl = `${baseUrl}${input.cancelPath ?? '/tarifs?checkout=cancel'}`;

  const form = new URLSearchParams();
  form.set('mode', 'subscription');
  form.set('success_url', successUrl);
  form.set('cancel_url', cancelUrl);
  form.set('customer_email', input.email.trim().toLowerCase());
  form.set('allow_promotion_codes', 'true');

  const explicitPriceId = process.env[spec.envPriceKey]?.trim();
  if (explicitPriceId) {
    form.set('line_items[0][price]', explicitPriceId);
    form.set('line_items[0][quantity]', '1');
  } else {
    form.set('line_items[0][price_data][currency]', 'eur');
    form.set('line_items[0][price_data][unit_amount]', String(spec.unitAmountCents));
    form.set('line_items[0][price_data][recurring][interval]', spec.interval);
    form.set('line_items[0][price_data][product_data][name]', spec.name);
    form.set('line_items[0][quantity]', '1');
  }

  const audience = input.plan === 'teacher_monthly' ? 'teacher' : 'student';
  form.set('metadata[plan]', input.plan);
  form.set('metadata[audience]', audience);
  form.set('metadata[email]', input.email.trim().toLowerCase());
  form.set('metadata[displayName]', input.displayName.trim());
  if (input.level) form.set('metadata[level]', input.level);
  if (input.pin) form.set('metadata[pin]', input.pin);
  if (input.studentId) form.set('metadata[studentId]', input.studentId);
  if (input.teacherId) form.set('metadata[teacherId]', input.teacherId);

  const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${secretKey}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: form.toString(),
  });

  const data = (await res.json().catch(() => null)) as
    | { id?: string; url?: string; error?: { message?: string } }
    | null;

  if (!res.ok || !data?.url || !data?.id) {
    throw new Error(data?.error?.message ?? `Stripe HTTP ${res.status}`);
  }

  return { id: data.id, url: data.url };
}

export function verifyStripeWebhookSignature(
  rawBody: string,
  signatureHeader: string | null,
  webhookSecret: string,
): boolean {
  if (!signatureHeader || !webhookSecret) return false;
  const parts = signatureHeader.split(',').map((p) => p.trim());
  const timestampPart = parts.find((p) => p.startsWith('t='));
  const v1Parts = parts.filter((p) => p.startsWith('v1='));
  if (!timestampPart || v1Parts.length === 0) return false;

  const timestamp = timestampPart.slice(2);
  const signedPayload = `${timestamp}.${rawBody}`;
  const expectedHex = crypto
    .createHmac('sha256', webhookSecret)
    .update(signedPayload, 'utf8')
    .digest('hex');

  const expectedBuf = Buffer.from(expectedHex, 'hex');
  return v1Parts.some((part) => {
    const candidateHex = part.slice(3);
    if (candidateHex.length !== expectedHex.length) return false;
    const candidateBuf = Buffer.from(candidateHex, 'hex');
    return crypto.timingSafeEqual(expectedBuf, candidateBuf);
  });
}
