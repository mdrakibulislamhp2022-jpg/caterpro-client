import { auth } from "@/lib/auth";

export async function GET(request) {
  const keys = { id: Boolean(process.env.GOOGLE_CLIENT_ID), secret: Boolean(process.env.GOOGLE_CLIENT_SECRET), url: process.env.BETTER_AUTH_URL };
  try {
    const result = await auth.api.signInSocial({ body: { provider: "google", callbackURL: "/dashboard" }, headers: request.headers });
    return Response.json({ ...keys, ok: Boolean(result.url) });
  } catch (e) {
    return Response.json({ ...keys, error: e.body?.message || e.message });
  }
}
