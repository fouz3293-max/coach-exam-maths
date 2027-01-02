import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDataStore } from '@/lib/storage';
import {
  buildSessionCookieHeader,
  createSessionToken,
  isRequestSecure,
} from '@/lib/auth/session';
import { jsonError } from '@/lib/api/guards';
import { sendTeacherCredentialsEmail } from '@/lib/email/resend';

const TeacherRegisterSchema = z.object({
  name: z.string().trim().min(2, 'Nom complet requis.').max(80),
  email: z.string().trim().email('Adresse email invalide.'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères.').max(128),
  inviteCode: z.string().trim().min(2, 'Code d’invitation établissement requis.').max(64),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const body = await req.json().catch(() => null);
  const parsed = TeacherRegisterSchema.safeParse(body);
  if (!parsed.success) {
    return jsonError(
      parsed.error.issues[0]?.message ?? 'Données d’inscription invalides.',
      400,
    );
  }

  const store = getDataStore();
  const matchedSchool = await store.getSchoolByInviteCode(parsed.data.inviteCode);
  const expectedInvite = (process.env.TEACHER_INVITE_CODE?.trim() || 'PROF-2026').toUpperCase();
  if (!matchedSchool && parsed.data.inviteCode.trim().toUpperCase() !== expectedInvite) {
    return jsonError(
      'Code d’invitation établissement invalide. Demandez-le à votre établissement ou à l’administrateur.',
      403,
    );
  }

  let teacher;
  try {
    teacher = await store.createTeacher(
      parsed.data.email,
      parsed.data.name,
      parsed.data.password,
    );
    if (matchedSchool) {
      const updated = await store.updateTeacherBilling(teacher.id, {
        schoolId: matchedSchool.id,
        plan: 'school_license',
        subscriptionStatus: matchedSchool.licenseStatus,
        currentPeriodEnd: matchedSchool.expiresAt,
      });
      if (updated) teacher = updated;
    }
  } catch (err) {
    return jsonError(
      err instanceof Error ? err.message : 'Impossible de créer le compte enseignant.',
      409,
    );
  }

  const emailResult = await sendTeacherCredentialsEmail({
    email: teacher.email,
    name: teacher.name,
    teacherId: teacher.id,
  });

  const token = createSessionToken({
    role: 'teacher',
    teacherId: teacher.id,
    name: teacher.name,
    email: teacher.email,
  });

  const res = NextResponse.json(
    {
      teacher: {
        id: teacher.id,
        name: teacher.name,
        email: teacher.email,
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
