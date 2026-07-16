"use client";

import { useEffect, useState } from "react";

type TimeResponse = {
  now: string;
  runtime: string;
  message: string;
};

export default function Home() {
  const [data, setData] = useState<TimeResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function loadTime() {
    setError(null);
    try {
      const res = await fetch("/api/time");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: TimeResponse = await res.json();
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    }
  }

  useEffect(() => {
    loadTime();
  }, []);

  return (
    <main>
      <h1>ESA Next.js Demo</h1>
      <p>
        Static home page served from Aliyun ESA edge cache. The time below
        comes from <code>/api/time</code>, which runs as an Edge Function.
      </p>
      <button onClick={loadTime}>Refresh from /api/time</button>
      {error && <p className="time">Error: {error}</p>}
      {data && (
        <pre>
          {JSON.stringify(data, null, 2)}
        </pre>
      )}
    </main>
  );
}