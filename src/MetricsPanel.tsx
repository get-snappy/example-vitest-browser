import { useEffect, useRef, useState } from 'react';

export function MetricsPanel() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [filter, setFilter] = useState('Last 7 days');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const values = [38, 52, 46, 68, 74, 62, 86];
    const barWidth = 28;
    const gap = 14;

    values.forEach((v, i) => {
      const x = 16 + i * (barWidth + gap);
      const h = Math.round((v / 100) * 90);
      const y = 105 - h;
      ctx.fillStyle = i === values.length - 1 ? '#4f46e5' : '#a5b4fc';
      ctx.fillRect(x, y, barWidth, h);
    });
  }, []);

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6 font-sans text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <header className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-slate-800">
        <div>
          <h1 className="text-xl font-bold tracking-tight">Build Velocity</h1>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Rendered in Vitest Browser Mode with live canvas &amp; form serialization.
          </p>
        </div>
        <select
          aria-label="Date range"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="Last 7 days">Last 7 days</option>
          <option value="Last 30 days">Last 30 days</option>
        </select>
      </header>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-3 flex items-baseline justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Snapshots ({filter})
          </h2>
          <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400">4,260</span>
        </div>
        <canvas
          ref={canvasRef}
          width={320}
          height={115}
          aria-label="Snapshots bar chart"
          className="rounded-md bg-slate-50 dark:bg-slate-950"
        />
      </section>
    </main>
  );
}
