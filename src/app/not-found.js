import Link from "next/link";
export default function NotFound() {
  return <main className="p-16 text-center"><h1 className="mb-4 text-3xl font-bold">404 - Page not found</h1><Link href="/" className="btn">Back to Home</Link></main>;
}
