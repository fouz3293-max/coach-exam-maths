import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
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
  pin: z.string().regex(/^\d{4}$/, 'Choisis un code PIN à 4 chiffres.'),
  email: z
    .string()
    .trim()
    .email('Adresse email invalide.')
    .optional()
    .or(z.literal('')),
});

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

  const student = await store.registerStudentWithPin(
    cls.id,
    parsed.data.displayName,
    parsed.data.pin,
  );

  const studentEmail = parsed.data.email?.trim() || '';
  const emailResult = studentEmail
    ? await sendStudentCredentialsEmail({
        email: studentEmail,
        displayName: student.displayName,
        identifier: student.identifier,
        classCode: cls.code,
        className: cls.name,
        pin: parsed.data.pin,
      })
    : { sent: false };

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
