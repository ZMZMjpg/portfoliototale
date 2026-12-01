import { handleContact } from "./_mailer";

type MinimalRequest = {
  method?: string;
  body?: unknown;
};

type MinimalResponse = {
  status: (code: number) => MinimalResponse;
  setHeader: (name: string, value: string) => void;
  json: (payload: unknown) => void;
  end: () => void;
};

export default async function handler(req: MinimalRequest, res: MinimalResponse) {
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  if (req.method !== "POST") {
    res.setHeader("allow", "POST, OPTIONS");
    res.status(405).json({ ok: false, error: "Méthode non autorisée." });
    return;
  }

  let payload: Record<string, unknown> = {};
  if (typeof req.body === "string") {
    try {
      payload = JSON.parse(req.body);
    } catch {
      payload = {};
    }
  } else if (req.body && typeof req.body === "object") {
    payload = req.body as Record<string, unknown>;
  }

  const result = await handleContact(payload, {
    apiKey: process.env.RESEND_API_KEY,
    to: process.env.CONTACT_TO_EMAIL,
    from: process.env.RESEND_FROM_EMAIL,
  });

  res.setHeader("cache-control", "no-store");
  res.status(result.status).json(result.body);
}
