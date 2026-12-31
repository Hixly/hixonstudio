"use client";

import { useEffect, useState } from "react";
import ChartsCounter from "@/components/ChartsCounter";

const SHOW_AT = 100;

export default function ChartsCounterLive() {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    fetch("/api/chart-views", { method: "POST" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setCount(typeof d?.count === "number" ? d.count : null))
      .catch(() => {});
  }, []);

  if (count === null || count < SHOW_AT) return null;
  return <ChartsCounter count={count} />;
}
