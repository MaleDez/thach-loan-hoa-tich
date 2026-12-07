/**
 * Sends transactional email via Vercel Serverless Function (/api/send-email).
 * Never throws so local Vite dev or unconfigured environments keep working smoothly.
 */
export async function sendEmailNotification(payload) {
  try {
    const res = await fetch('/api/send-email', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && Boolean(data?.ok), ...data };
  } catch {
    return { ok: false, skipped: true };
  }
}
