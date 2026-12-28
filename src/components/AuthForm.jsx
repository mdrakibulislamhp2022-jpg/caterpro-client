"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";

export default function AuthForm({ mode }) {
  const isRegister = mode === "register";
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (isRegister && !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(data.password))
      return toast.error("Use 8+ characters with uppercase, lowercase and a number");
    setLoading(true);
    const { error } = isRegister
      ? await authClient.signUp.email({ ...data, image: data.image || undefined })
      : await authClient.signIn.email(data);
    setLoading(false);
    if (error) return toast.error(error.message || "Something went wrong");
    toast.success(isRegister ? "Account created" : "Welcome back");
    router.push("/dashboard");
  }

  return (
    <form onSubmit={submit} className="mx-auto my-12 flex max-w-md flex-col gap-4 px-4">
      <h1 className="text-3xl font-bold text-green-900">{isRegister ? "Create account" : "Login"}</h1>
      {isRegister && <input className="input" name="name" placeholder="Full name" required />}
      {isRegister && <input className="input" name="phone" placeholder="Phone number" />}
      {isRegister && <input className="input" name="image" type="url" placeholder="Profile image URL (optional)" />}
      <input className="input" name="email" type="email" placeholder="Email" required />
      <input className="input" name="password" type="password" placeholder="Password" required />
      <button className="btn" disabled={loading}>{loading ? "Please wait..." : isRegister ? "Register" : "Login"}</button>
      <button type="button" className="btn" onClick={() => authClient.signIn.social({ provider: "google", callbackURL: "/dashboard" })}>Continue with Google</button>
      <Link href={isRegister ? "/login" : "/register"} className="text-amber-700">
        {isRegister ? "Already have an account? Login" : "New here? Register"}
      </Link>
    </form>
  );
}

