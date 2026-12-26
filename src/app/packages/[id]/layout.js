import { Suspense } from "react";

export default function Layout({ children }) {
  return <Suspense fallback={<p className="animate-pulse p-10 text-center">Loading...</p>}>{children}</Suspense>;
}
