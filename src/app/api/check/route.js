import { auth } from "@/lib/auth";

export async function GET(request) {
  const headers = request.headers;
  try {
    const session = await auth.api.getSession({ headers });
    return Response.json({ ok: true, role: session?.user.role || "not logged in" });
  } catch (e) {
    const hide = (text) => String(text || "").replace(/\/\/[^@\s]+@/g, "//***@");
    return Response.json({ name: e.name, message: hide(e.message), cause: hide(e.cause?.message) });
  }
}
