import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getDataStore } from '@/lib/storage';
import { hashPassword } from '@/lib/storage/local-store';
import { verifyStripeWebhookSignature } from '@/lib/billing/stripe';
import {
  sendStudentCredentialsEmail,
  sendTeacherCredentialsEmail,
} from '@/lib/email/resend';
import type { BillingPlan, ExamLevel, SubscriptionStatus } from '@/domain/types';

function mapStripeStatus(status?: string): SubscriptionStatus {
  if (status === 'active') return 'active';
  if (status === 'trialing') return 'trialing';
  if (status === 'past_due') return 'past_due';
  if (status === 'canceled' || status === 'unpaid') return 'canceled';
  return 'active';
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const rawBody = await req.text();
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET?.trim();
  if (webhookSecret) {
    const sig = req.headers.get('stripe-signature');
    if (!verifyStripeWebhookSignature(rawBody, sig, webhookSecret)) {
      return NextResponse.json({ error: 'Signature Stripe invalide.' }, { status: 400 });
    }
  }

  let event: {
    type?: string;
    data?: {
      object?: {
        id?: string;
        customer?: string;
        subscription?: string;
        status?: string;
        current_period_end?: number;
        metadata?: Record<string, string>;
      };
    };
  };
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: 'Payload JSON invalide.' }, { status: 400 });
  }

  const obj = event.data?.object;
  if (!obj) {
    return NextResponse.json({ received: true });
  }

  const store = getDataStore();
  const meta = obj.metadata ?? {};

  if (event.type === 'checkout.session.completed') {
    const audience = meta.audience;
    const plan = (meta.plan as BillingPlan | undefined) ?? 'student_monthly';
    const email = meta.email?.trim().toLowerCase() || '';
    const displayName = meta.displayName?.trim() || 'Utilisateur';
    const customerId = typeof obj.customer === 'string' ? obj.customer : undefined;
    const subscriptionId =
      typeof obj.subscription === 'string' ? obj.subscription : undefined;

    if (audience === 'teacher') {
      let teacher = meta.teacherId ? await store.getTeacherById(meta.teacherId) : null;
      if (!teacher && email) {
        teacher = await store.getTeacherByEmail(email);
      }
      if (!teacher && email) {
        teacher = await store.createTeacher(email, displayName, crypto.randomBytes(12).toString('hex'));
        await sendTeacherCredentialsEmail({
          email: teacher.email,
          name: teacher.name,
          teacherId: teacher.id,
        });
      }
      if (teacher) {
        await store.updateTeacherBilling(teacher.id, {
          subscriptionStatus: 'active',
          plan: 'teacher_monthly',
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
        });
      }
    } else if (audience === 'student') {
      const level = (meta.level as ExamLevel | undefined) ?? 'bac';
      let student = meta.studentId ? await store.getStudentById(meta.studentId) : null;

      if (student) {
        await store.updateStudentBilling(student.id, {
          billingType: 'individual',
          subscriptionStatus: 'active',
          plan,
          email: email || student.email,
          level,
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
        });
      } else {
        const cls = await store.ensureIndividualClassForLevel(level);
        const fallbackPin = String(crypto.randomInt(1000, 10000));
        const tempPassword = crypto.randomBytes(5).toString('base64url').slice(0, 8);
        student = await store.registerStudentWithPin(cls.id, displayName, fallbackPin);
        await store.updateStudentPassword(
          student.id,
          hashPassword(tempPassword),
          true,
        );
        await store.updateStudentBilling(student.id, {
          billingType: 'individual',
          subscriptionStatus: 'active',
          plan,
          email: email || undefined,
          level,
          stripeCustomerId: customerId,
          stripeSubscriptionId: subscriptionId,
        });
        if (email) {
          await sendStudentCredentialsEmail({
            email,
            displayName: student.displayName,
            identifier: student.identifier,
            classCode: cls.code,
            className: cls.name,
            temporaryPassword: tempPassword,
          });
        }
      }
    }
  } else if (
    event.type === 'customer.subscription.updated' ||
    event.type === 'customer.subscription.deleted'
  ) {
    const status =
      event.type === 'customer.subscription.deleted'
        ? 'canceled'
        : mapStripeStatus(obj.status);
    const periodEnd = obj.current_period_end
      ? new Date(obj.current_period_end * 1000).toISOString()
      : undefined;

    if (meta.teacherId) {
      await store.updateTeacherBilling(meta.teacherId, {
        subscriptionStatus: status,
        currentPeriodEnd: periodEnd,
      });
    }
    if (meta.studentId) {
      await store.updateStudentBilling(meta.studentId, {
        subscriptionStatus: status,
        currentPeriodEnd: periodEnd,
      });
    }
  }

  return NextResponse.json({ received: true });
}
