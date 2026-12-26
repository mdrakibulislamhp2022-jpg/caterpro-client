"use client";
import Link from "next/link";
export default function Error({ reset }) {
  return <main className="p-16 text-center"><h1 className="mb-4 text-3xl font-bold">Something went wrong</h1><button className="btn" onClick={reset}>Try again</button> <Link href="/">Home</Link></main>;
}
