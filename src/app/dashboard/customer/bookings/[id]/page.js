import { Suspense } from "react";
import BookingList from "@/components/BookingList";

async function Content({ params }) {
  const { id } = await params;
  return <BookingList role="customer" id={id} />;
}

export default function Page({ params }) {
  return <Suspense fallback={<p>Loading...</p>}><Content params={params} /></Suspense>;
}
