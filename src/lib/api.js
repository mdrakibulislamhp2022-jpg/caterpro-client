import { authClient } from "./auth-client";

export async function api(path, { method = "GET", body, secure } = {}) {
  const headers = { "Content-Type": "application/json" };
  if (secure) {
    const { data } = await authClient.token();
    headers.Authorization = `Bearer ${data?.token}`;
  }
  const res = await fetch(process.env.NEXT_PUBLIC_API_URL + path, { method, headers, body: body && JSON.stringify(body) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json.message || "Request failed");
  return json;
}
