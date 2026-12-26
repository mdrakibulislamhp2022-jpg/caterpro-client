import { Suspense } from "react";
import BookForm from "@/components/BookForm";

async function Content({ params }) {
  const { id } = await params;
  return <BookForm id={id} />;
}

export default function Page({ params }) {
  return <Suspense fallback={<p className="p-10">Loading...</p>}><Content params={params} /></Suspense>;
}
