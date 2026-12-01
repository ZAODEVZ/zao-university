// Track 4 starter: save a sign-up email to Supabase.
// Copy this file into your brand repo as api/signup.js. Vercel turns it into /api/signup.
// It reads SUPABASE_URL and SUPABASE_ANON_KEY from Vercel's Environment Variables (track 3),
// so no key is ever written in your repo or your page.
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'POST only' });
  const email = String((req.body && req.body.email) || '').trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return res.status(400).json({ ok: false, error: 'Enter a valid email' });
  }
  const { SUPABASE_URL, SUPABASE_ANON_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return res.status(500).json({ ok: false, error: 'Sign-up is not set up yet' });
  const r = await fetch(`${SUPABASE_URL}/rest/v1/signups`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'return=minimal',
    },
    body: JSON.stringify({ email }),
  });
  if (!r.ok) return res.status(502).json({ ok: false, error: 'Could not save, try again' });
  return res.status(200).json({ ok: true });
}
