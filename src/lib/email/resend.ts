/**
 * Transactional email helper powered by Resend REST API.
 * Uses native fetch (no external SDK dependency) and degrades gracefully
 * when RESEND_API_KEY is not configured.
 */

export interface EmailSendResult {
  sent: boolean;
  id?: string;
  reason?: string;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getAppBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (raw) return raw.replace(/\/+$/, '');
  return 'http://localhost:3000';
}

function getFromAddress(): string {
  return process.env.EMAIL_FROM?.trim() || 'Coach Maths <onboarding@resend.dev>';
}

async function sendViaResend(params: {
  to: string;
  subject: string;
  html: string;
  text: string;
}): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn('[email/resend] RESEND_API_KEY non configurée — envoi ignoré.');
    return { sent: false, reason: 'RESEND_API_KEY non configurée' };
  }

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: getFromAddress(),
        to: [params.to],
        subject: params.subject,
        html: params.html,
        text: params.text,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.error(`[email/resend] Échec HTTP ${res.status}:`, errBody);
      return { sent: false, reason: `HTTP ${res.status}` };
    }

    const data = (await res.json().catch(() => null)) as { id?: string } | null;
    return { sent: true, id: data?.id };
  } catch (err) {
    console.error('[email/resend] Erreur réseau:', err);
    return {
      sent: false,
      reason: err instanceof Error ? err.message : 'Erreur réseau',
    };
  }
}

export async function sendTeacherCredentialsEmail(input: {
  email: string;
  name: string;
  teacherId: string;
}): Promise<EmailSendResult> {
  const loginUrl = `${getAppBaseUrl()}/prof/connexion`;
  const safeName = escapeHtml(input.name);
  const safeEmail = escapeHtml(input.email);
  const safeId = escapeHtml(input.teacherId);
  const safeUrl = escapeHtml(loginUrl);

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
      <div style="background: #0b132b; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
        <h1 style="margin: 0; font-size: 20px;">Coach Maths — Espace Enseignant</h1>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: 0; padding: 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
        <p style="margin-top: 0;">Bonjour <strong>${safeName}</strong>,</p>
        <p>Votre compte enseignant a bien été créé. Voici vos informations de connexion à conserver :</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; font-family: monospace; font-size: 13px; line-height: 1.7;">
          <div>Nom d'utilisateur (email) : <strong>${safeEmail}</strong></div>
          <div>Identifiant compte : <strong>${safeId}</strong></div>
        </div>
        <p style="margin-top: 20px;">
          <a href="${safeUrl}" style="display: inline-block; background: #0b132b; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600;">
            Accéder à mon espace enseignant →
          </a>
        </p>
        <p style="font-size: 12px; color: #64748b; margin-bottom: 0;">
          Par sécurité, votre mot de passe n'est jamais envoyé par email.
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    `Bonjour ${input.name},`,
    '',
    'Votre compte enseignant Coach Maths a bien été créé.',
    `Nom d'utilisateur (email) : ${input.email}`,
    `Identifiant compte : ${input.teacherId}`,
    `Connexion : ${loginUrl}`,
  ].join('\n');

  return sendViaResend({
    to: input.email,
    subject: 'Votre compte Enseignant Coach Maths — Identifiants',
    html,
    text,
  });
}

export async function sendStudentCredentialsEmail(input: {
  email: string;
  displayName: string;
  identifier: string;
  classCode: string;
  className: string;
  temporaryPassword?: string;
  pin?: string;
}): Promise<EmailSendResult> {
  const loginUrl = `${getAppBaseUrl()}/eleve/connexion`;
  const safeName = escapeHtml(input.displayName);
  const safeIdentifier = escapeHtml(input.identifier);
  const safeClassCode = escapeHtml(input.classCode);
  const safeClassName = escapeHtml(input.className);
  const secretValue = input.temporaryPassword ?? input.pin ?? '';
  const safeSecret = escapeHtml(secretValue);
  const secretLabel = input.temporaryPassword
    ? 'Mot de passe provisoire (à changer après connexion)'
    : 'Code PIN';
  const safeUrl = escapeHtml(loginUrl);

  const html = `
    <div style="font-family: system-ui, -apple-system, sans-serif; max-width: 560px; margin: 0 auto; color: #0f172a;">
      <div style="background: #0b132b; color: #ffffff; padding: 20px 24px; border-radius: 12px 12px 0 0;">
        <h1 style="margin: 0; font-size: 20px;">Coach Maths — Espace Élève</h1>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: 0; padding: 24px; border-radius: 0 0 12px 12px; background: #ffffff;">
        <p style="margin-top: 0;">Bonjour <strong>${safeName}</strong>,</p>
        <p>Ton accès à la classe <strong>${safeClassName}</strong> a bien été créé. Conserve précieusement ces identifiants :</p>
        <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px 16px; font-family: monospace; font-size: 13px; line-height: 1.7;">
          <div>Code classe : <strong>${safeClassCode}</strong></div>
          <div>Nom d'utilisateur / Identifiant : <strong>${safeIdentifier}</strong></div>
          <div>${secretLabel} : <strong>${safeSecret}</strong></div>
        </div>
        ${
          input.temporaryPassword
            ? '<p style="font-size: 12px; color: #475569;">À ta première connexion, il te sera demandé de choisir un nouveau mot de passe personnel.</p>'
            : ''
        }
        <p style="margin-top: 20px;">
          <a href="${safeUrl}" style="display: inline-block; background: #2563eb; color: #ffffff; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 600;">
            Accéder à mon entraînement →
          </a>
        </p>
      </div>
    </div>
  `.trim();

  const text = [
    `Bonjour ${input.displayName},`,
    '',
    `Ton accès à la classe ${input.className} sur Coach Maths est prêt :`,
    `Code classe : ${input.classCode}`,
    `Nom d'utilisateur / Identifiant : ${input.identifier}`,
    `${secretLabel} : ${secretValue}`,
    `Connexion : ${loginUrl}`,
  ].join('\n');

  return sendViaResend({
    to: input.email,
    subject: `Tes identifiants Coach Maths (${input.classCode})`,
    html,
    text,
  });
}
