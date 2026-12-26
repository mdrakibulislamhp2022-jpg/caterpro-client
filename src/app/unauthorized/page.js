import Link from "next/link";
export default function Unauthorized() {
  return <main className="p-16 text-center"><h1 className="mb-4 text-3xl font-bold">You do not have access to this page</h1><Link href="/" className="btn">Back to Home</Link></main>;
}
