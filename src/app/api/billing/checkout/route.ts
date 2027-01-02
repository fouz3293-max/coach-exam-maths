import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { jsonError } from '@/lib/api/guards';
import { SESSION_COOKIE_NAME, verifySessionToken } from '@/lib/auth/session';
import {
  createStripeCheckoutSession,
  isStripeConfigured,
} from '@/lib/billing/stripe';

const CheckoutSchema = z.object({
  plan: z.enum(['student_monthly', 'student_yearly', 'teacher_monthly']),
  email: z.string().trim().email('Adresse email valide requise.'),
  displayName: z.string().trim().min(2, 'Nom complet requis.').max(80),
  level: z.enum(['brevet', 'premiere_gen', 'premiere_techno', 'bac']).optional(),
  pin: z
    .string()
    .regex(/^\d{4}$/, 'Code PIN à 4 chiffres requis.')
    .optional(),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  if (!isStripeConfigured()) {
    return jsonError(
      'Le paiement en ligne Stripe n’est pas encore activé (clé STRIPE_SECRET_KEY manquante). Contactez l’administrateur ou demandez une licence établissement.',
      503,
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = CheckoutSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Paramètres de paiement invalides.',
      400,
    );
  }

  const session = verifySessionToken(req.cookies.get(SESSION_COOKIE_NAME)?.value);
  const { plan, email, displayName, level, pin } = parsed.data;

  try {
    const checkout = await createStripeCheckoutSession({
      plan,
      email,
      displayName,
      level: level ?? 'bac',
      pin,
      studentId: session?.role === 'student' ? session.studentId : undefined,
      teacherId: session?.role === 'teacher' ? session.teacherId : undefined,
      successPath:
        plan === 'teacher_monthly'
          ? '/prof?checkout=success'
          : '/eleve/connexion?checkout=success',
      cancelPath: '/tarifs?checkout=cancel',
    });

    return NextResponse.json({ url: checkout.url, sessionId: checkout.id });
  } catch (err) {
    return jsonError(
      err instanceof Error ? err.message : 'Erreur lors de la création du paiement Stripe.',
      502,
    );
  }
}
