"use client";
import { useEffect, useState } from "react";

export default function EarningsPage() {
  const [total, setTotal] = useState(0);

  useEffect(() => {
    fetch("/api/dashboard/earnings")
      .then((res) => res.json())
      .then((data) => setTotal(data.total));
  }, []);

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold">Earnings</h1>
      <p className="mt-4 text-xl">${total.toFixed(2)}</p>
    </div>
  );
}
