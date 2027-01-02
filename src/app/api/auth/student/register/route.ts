import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import { hashPassword } from '@/lib/storage/local-store';
import {
  buildSessionCookieHeader,
  createSessionToken,
  isRequestSecure,
} from '@/lib/auth/session';
import { jsonError } from '@/lib/api/guards';
import { sendStudentCredentialsEmail } from '@/lib/email/resend';

const StudentRegisterSchema = z.object({
  classCode: z.string().trim().min(2, 'Code classe requis.').max(32),
  displayName: z.string().trim().min(2, 'Prénom et nom requis.').max(64),
  email: z.string().trim().email('Adresse email valide requise pour recevoir ton mot de passe provisoire.'),
  pin: z.string().regex(/^\d{4}$/).optional(),
});

function generateTemporaryPassword(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 8; i += 1) {
    out += alphabet[crypto.randomInt(0, alphabet.length)];
  }
  return out;
}

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = StudentRegisterSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données d’inscription invalides.',
      400,
    );
  }

  const store = getDataStore();
  const cls = await store.getClassByCode(parsed.data.classCode);
  if (!cls) {
    return jsonError(
      'Code classe introuvable. Vérifie le code donné par ton professeur (ex. TERM-G1, 1G-1, 1T-STMG, 3E-G1).',
      404,
    );
  }

  const fallbackPin = parsed.data.pin ?? String(crypto.randomInt(1000, 10000));
  const student = await store.registerStudentWithPin(
    cls.id,
    parsed.data.displayName,
    fallbackPin,
  );

  const temporaryPassword = generateTemporaryPassword();
  await store.updateStudentPassword(
    student.id,
    hashPassword(temporaryPassword),
    true,
  );
  await store.updateStudentBilling(student.id, {
    email: parsed.data.email.trim().toLowerCase(),
  });

  const emailResult = await sendStudentCredentialsEmail({
    email: parsed.data.email.trim().toLowerCase(),
    displayName: student.displayName,
    identifier: student.identifier,
    classCode: cls.code,
    className: cls.name,
    temporaryPassword,
  });

  const token = createSessionToken({
    role: 'student',
    studentId: student.id,
    classId: cls.id,
    displayName: student.displayName,
  });

  const res = NextResponse.json(
    {
      student: {
        id: student.id,
        displayName: student.displayName,
        identifier: student.identifier,
        classId: cls.id,
        classCode: cls.code,
        className: cls.name,
        mustChangePassword: true,
      },
      emailSent: emailResult.sent,
    },
    { status: 201 },
  );
  res.cookies.set(
    buildSessionCookieHeader(token, { isSecureRequest: isRequestSecure(req) }),
  );
  return res;
}
