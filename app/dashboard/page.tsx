import Link from "next/link";

export default function DashboardPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-semibold mb-6">Dashboard</h1>

      <div className="grid md:grid-cols-3 gap-6">
        <Link
          href="/dashboard/upload"
          className="border rounded-lg p-6 hover:bg-zinc-50"
        >
          <h2 className="font-semibold">Upload Photos</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Add new photos for sale
          </p>
        </Link>

        <Link
          href="/dashboard/earnings"
          className="border rounded-lg p-6 hover:bg-zinc-50"
        >
          <h2 className="font-semibold">Earnings</h2>
          <p className="text-sm text-zinc-600 mt-2">
            Track your sales & revenue
          </p>
        </Link>
      </div>
    </main>
  );
}
