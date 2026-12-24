import Link from "next/link";

export default function PackageCard({ item }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow transition hover:-translate-y-1 hover:shadow-lg">
      <img src={item.image} alt={item.name} className="h-48 w-full object-cover" />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-sm text-amber-700">{item.category}</span>
        <h3 className="text-lg font-bold">{item.name}</h3>
        <p className="line-clamp-2 text-stone-600">{item.description}</p>
        <p className="font-semibold">{item.price} BDT per person | Min {item.minGuests} guests</p>
        <Link href={`/packages/${item._id}`} className="btn mt-auto text-center">View Details</Link>
      </div>
    </div>
  );
}
