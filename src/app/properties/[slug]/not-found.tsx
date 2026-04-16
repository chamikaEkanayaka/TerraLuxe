import Link from "next/link";

export default function PropertyNotFound() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center bg-[#F5F0EB] px-6 py-24 text-center">
      <h1 className="font-serif text-2xl font-semibold text-zinc-900">
        Property not found
      </h1>
      <p className="mt-3 max-w-md text-zinc-600">
        This listing may have been removed or the link is incorrect.
      </p>
      <Link
        href="/properties"
        className="mt-8 inline-flex rounded-full bg-[#C1714F] px-6 py-3 text-sm font-semibold text-white hover:bg-[#a85d3f]"
      >
        View all properties
      </Link>
    </main>
  );
}
