/**
 * Shared contact-form delivery logic.
 * Used by the Vercel serverless function (api/contact.ts) and by the Vite dev
 * middleware, so local behaviour matches production.
 */

export type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  company?: unknown; // honeypot
};

export type MailerConfig = {
  apiKey?: string;
  to?: string;
  from?: string;
};

export type MailerResult = {
  status: number;
  body: Record<string, unknown>;
};

const DEFAULTS = {
  to: "mhmdzmzm451@gmail.com",
  from: "Portfolio <onboarding@resend.dev>",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

function asString(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function handleContact(
  payload: ContactPayload,
  config: MailerConfig,
): Promise<MailerResult> {
  const name = asString(payload.name, 80);
  const email = asString(payload.email, 160);
  const subject = asString(payload.subject, 120);
  const message = asString(payload.message, 5000);

  // Honeypot: silently accept and drop, so bots get no feedback.
  if (asString(payload.company, 80)) {
    return { status: 200, body: { ok: true } };
  }

  if (name.length < 2) {
    return { status: 422, body: { ok: false, error: "Merci d'indiquer votre nom." } };
  }
  if (!EMAIL_RE.test(email)) {
    return { status: 422, body: { ok: false, error: "L'adresse email semble invalide." } };
  }
  if (message.length < 10) {
    return {
      status: 422,
      body: { ok: false, error: "Le message est trop court (10 caractères minimum)." },
    };
  }

  const apiKey = config.apiKey;
  if (!apiKey) {
    return {
      status: 503,
      body: {
        ok: false,
        error:
          "Le service d'envoi n'est pas encore configuré sur ce déploiement. Écrivez-moi directement par email.",
        fallbackEmail: DEFAULTS.to,
      },
    };
  }

  const finalSubject = subject || "Nouveau message depuis le portfolio";
  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#111;line-height:1.6">
      <h2 style="margin:0 0 12px">Nouveau message — portfolio</h2>
      <p style="margin:0 0 4px"><strong>Nom :</strong> ${escapeHtml(name)}</p>
      <p style="margin:0 0 4px"><strong>Email :</strong> ${escapeHtml(email)}</p>
      <p style="margin:0 0 16px"><strong>Sujet :</strong> ${escapeHtml(finalSubject)}</p>
      <hr style="border:none;border-top:1px solid #ddd;margin:16px 0" />
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        from: config.from || DEFAULTS.from,
        to: [config.to || DEFAULTS.to],
        reply_to: email,
        subject: `[Portfolio] ${finalSubject}`,
        html,
        text: `Nom : ${name}\nEmail : ${email}\nSujet : ${finalSubject}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.error("[contact] provider error", response.status, detail.slice(0, 400));
      return {
        status: 502,
        body: {
          ok: false,
          error:
            "L'envoi a échoué côté service email. Réessayez dans un instant ou écrivez-moi directement.",
          fallbackEmail: DEFAULTS.to,
        },
      };
    }

    return { status: 200, body: { ok: true } };
  } catch (error) {
    console.error("[contact] network error", error);
    return {
      status: 502,
      body: {
        ok: false,
        error: "Impossible de joindre le service email. Écrivez-moi directement par email.",
        fallbackEmail: DEFAULTS.to,
      },
    };
  }
}
