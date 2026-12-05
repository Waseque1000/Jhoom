"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = [
  "#065f46",
  "#0d9488",
  "#d97706",
  "#0f766e",
  "#475569",
  "#b45309",
  "#64748b",
  "#78716c",
];

const tooltipStyle = {
  backgroundColor: "#ffffff",
  borderColor: "#e7e5e4",
  borderRadius: "12px",
  color: "#1c1917",
  fontSize: "13px",
  boxShadow: "0 10px 25px -8px rgba(0,0,0,0.12)",
};

export default function DistrictCharts({ ethnicity, religion }) {
  const [view, setView] = useState("pie"); // "pie" | "bar"

  return (
    <div className="min-w-0 rounded-2xl border border-stone-200 bg-white p-4 shadow-2xs sm:p-6 lg:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 pb-4">
        <div>
          <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-widest text-emerald-800">
            ইন্টারেক্টিভ পরিসংখ্যান চার্ট · বিবিএস ২০২২
          </p>
          <h2 className="font-display mt-0.5 text-2xl font-semibold text-stone-900">
            সম্প্রদায় ও ধর্মীয় বণ্টন চিত্র
          </h2>
        </div>

        <div className="inline-flex rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setView("pie")}
            className={`rounded-md px-3 py-1.5 transition ${
              view === "pie"
                ? "bg-emerald-950 text-white shadow-2xs"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            পাই চার্ট
          </button>
          <button
            type="button"
            onClick={() => setView("bar")}
            className={`rounded-md px-3 py-1.5 transition ${
              view === "bar"
                ? "bg-emerald-950 text-white shadow-2xs"
                : "text-stone-700 hover:text-stone-900"
            }`}
          >
            বার চার্ট
          </button>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        {[
          { label: ethnicity.title, rows: ethnicity.rows },
          { label: religion.title, rows: religion.rows },
        ].map((chart) => (
          <div key={chart.label}>
            <h3 className="font-display text-lg font-semibold text-stone-900">
              {chart.label}
            </h3>
            <div className="mt-4 h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                {view === "pie" ? (
                  <PieChart>
                    <Pie
                      data={chart.rows}
                      dataKey="value"
                      nameKey="label"
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={90}
                      paddingAngle={2}
                      isAnimationActive
                      animationDuration={850}
                    >
                      {chart.rows.map((entry, idx) => (
                        <Cell
                          key={entry.label}
                          fill={COLORS[idx % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(v) => [`${Number(v).toFixed(2)}%`, "অংশ"]}
                    />
                  </PieChart>
                ) : (
                  <BarChart
                    data={chart.rows}
                    layout="vertical"
                    barSize={18}
                    margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid
                      stroke="#e7e5e4"
                      strokeDasharray="3 3"
                      horizontal={false}
                    />
                    <XAxis
                      type="number"
                      unit="%"
                      tick={{ fill: "#57534e", fontSize: 11 }}
                    />
                    <YAxis
                      type="category"
                      dataKey="label"
                      width={86}
                      tick={{ fill: "#1c1917", fontSize: 10.5 }}
                    />
                    <Tooltip
                      contentStyle={tooltipStyle}
                      formatter={(v) => [`${Number(v).toFixed(2)}%`, "অংশ"]}
                    />
                    <Bar
                      dataKey="value"
                      radius={[0, 6, 6, 0]}
                      isAnimationActive
                      animationDuration={850}
                    >
                      {chart.rows.map((entry, idx) => (
                        <Cell
                          key={entry.label}
                          fill={COLORS[idx % COLORS.length]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
