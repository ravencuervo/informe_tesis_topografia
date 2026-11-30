import { useState } from 'react';
import {
  TABLE_7_8_TST,
  TABLE_10_11_NDVI,
  TABLE_10_NDVI_YEARS,
  TABLE_14_WIND,
} from '../data/thesisData';

export function TstComparisonChart() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const w = 720;
  const h = 280;
  const pad = { top: 24, right: 24, bottom: 38, left: 48 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const minTemp = 8;
  const maxTemp = 24;
  const yScale = (val: number) =>
    pad.top + innerH - ((val - minTemp) / (maxTemp - minTemp)) * innerH;
  const xScale = (idx: number) =>
    pad.left + (idx / (TABLE_7_8_TST.length - 1)) * innerW;

  const lstMeanPath = TABLE_7_8_TST.map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.lstMean)}`).join(' ');
  const senMeanPath = TABLE_7_8_TST.map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.senMean)}`).join(' ');
  const lstBandPath =
    TABLE_7_8_TST.map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.lstMax)}`).join(' ') +
    ' ' +
    [...TABLE_7_8_TST]
      .reverse()
      .map((d, i) => `L${xScale(TABLE_7_8_TST.length - 1 - i)},${yScale(d.lstMin)}`)
      .join(' ') +
    ' Z';

  const active = hoveredIdx !== null ? TABLE_7_8_TST[hoveredIdx] : null;

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-sm font-semibold text-[#00205B]">
            Serie multitemporal: TST Landsat (Canal Único) vs. T. Aire SENAMHI (1990–2024)
          </h4>
          <p className="text-xs text-slate-500">
            Datos exactos de Tablas 7 y 8 · Área sombreada azul indica rango mín.–máx. de TST Landsat (°C)
          </p>
        </div>
        <div className="flex items-center gap-4 text-xs text-slate-700">
          <span className="flex items-center gap-1.5 font-medium">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#004AAD]" />
            TST Media Landsat
          </span>
          <span className="flex items-center gap-1.5 font-medium">
            <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-[#0096D6]" />
            T. Aire SENAMHI
          </span>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[540px] select-none">
          <defs>
            <linearGradient id="tstBandGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#004AAD" stopOpacity="0.20" />
              <stop offset="100%" stopColor="#0096D6" stopOpacity="0.04" />
            </linearGradient>
          </defs>
          {[10, 14, 18, 22].map((tick) => (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={w - pad.right}
                y1={yScale(tick)}
                y2={yScale(tick)}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={pad.left - 8}
                y={yScale(tick) + 4}
                textAnchor="end"
                className="fill-slate-500 text-[11px] tabular-nums"
              >
                {tick}°C
              </text>
            </g>
          ))}

          <path d={lstBandPath} fill="url(#tstBandGrad)" />
          <path d={senMeanPath} fill="none" stroke="#0096D6" strokeWidth="2" strokeDasharray="5 4" />
          <path d={lstMeanPath} fill="none" stroke="#004AAD" strokeWidth="2.75" />

          {TABLE_7_8_TST.map((d, i) => {
            const cx = xScale(i);
            const isHovered = hoveredIdx === i;
            return (
              <g
                key={d.year}
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
                className="cursor-pointer"
              >
                {isHovered && (
                  <line
                    x1={cx}
                    x2={cx}
                    y1={pad.top}
                    y2={h - pad.bottom}
                    stroke="#004AAD"
                    strokeWidth="1.5"
                    strokeOpacity="0.35"
                  />
                )}
                <circle
                  cx={cx}
                  cy={yScale(d.senMean)}
                  r={isHovered ? 5.5 : 3.5}
                  fill="#0096D6"
                  className="transition-all duration-150"
                />
                <circle
                  cx={cx}
                  cy={yScale(d.lstMean)}
                  r={isHovered ? 6.5 : 4.5}
                  fill="#004AAD"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                  className="transition-all duration-150"
                />
                <text
                  x={cx}
                  y={h - 12}
                  textAnchor="middle"
                  className="fill-[#00205B] text-[11px] font-semibold tabular-nums"
                >
                  {d.year}
                </text>
                <rect x={cx - 28} y={pad.top} width={56} height={innerH} fill="transparent" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#F6F8FC] px-4 py-2.5 text-xs tabular-nums">
        {active ? (
          <>
            <span className="font-semibold text-[#004AAD]">
              Año {active.year} ({active.date})
            </span>
            <span className="text-slate-800">
              TST Landsat: <strong>{active.lstMean.toFixed(2)} °C</strong> (Mín {active.lstMin.toFixed(2)} / Máx {active.lstMax.toFixed(2)} °C)
            </span>
            <span className="text-slate-600">
              SENAMHI Aire: {active.senMean.toFixed(2)} °C · Diferencia: {active.diff.toFixed(2)} °C (MAPE {active.mape.toFixed(2)}%)
            </span>
          </>
        ) : (
          <span className="text-slate-600">
            <i className="bi bi-cursor mr-1.5 text-[#004AAD]" />
            Pase el cursor sobre cualquier año para inspeccionar los valores exactos de TST Landsat y SENAMHI.
          </span>
        )}
      </div>
    </div>
  );
}

export function NdviAreaChart() {
  const [selectedYearIdx, setSelectedYearIdx] = useState<number>(7);
  const colors = ['#64748B', '#00205B', '#60A5FA', '#0096D6', '#004AAD'];
  const totalKm2 = 2.58;

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-sm font-semibold text-[#00205B]">
            Distribución superficial por categoría NDVI (km², 1990–2024)
          </h4>
          <p className="text-xs text-slate-500">
            Datos exactos de Tabla 10 · Área urbana delimitada constante: 2.58 km²
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-[#F6F8FC] p-1">
          {TABLE_10_NDVI_YEARS.map((yr, idx) => (
            <button
              key={yr}
              type="button"
              onClick={() => setSelectedYearIdx(idx)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold tabular-nums transition-all duration-200 ${
                selectedYearIdx === idx
                  ? 'bg-[#004AAD] text-white shadow-sm'
                  : 'text-slate-700 hover:bg-white hover:text-[#004AAD]'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3.5">
        {TABLE_10_11_NDVI.map((row, idx) => {
          const val = row.values[selectedYearIdx];
          const pct = (val / totalKm2) * 100;
          return (
            <div key={row.category} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-800">
                  {row.category}{' '}
                  <span className="text-slate-500 tabular-nums">({row.interval})</span>
                </span>
                <span className="font-semibold text-[#00205B] tabular-nums">
                  {val.toFixed(4)} km² ({pct.toFixed(1)}%)
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: colors[idx],
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WindSeriesChart() {
  const w = 720;
  const h = 210;
  const pad = { top: 20, right: 24, bottom: 34, left: 48 };
  const innerW = w - pad.left - pad.right;
  const innerH = h - pad.top - pad.bottom;

  const minV = 2.2;
  const maxV = 2.8;
  const yScale = (val: number) =>
    pad.top + innerH - ((val - minV) / (maxV - minV)) * innerH;
  const xScale = (idx: number) =>
    pad.left + (idx / (TABLE_14_WIND.length - 1)) * innerW;

  const meanPath = TABLE_14_WIND.map((d, i) => `${i === 0 ? 'M' : 'L'}${xScale(i)},${yScale(d.mean)}`).join(' ');

  return (
    <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-shadow duration-300 hover:shadow-md">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h4 className="text-sm font-semibold text-[#00205B]">
            Velocidad media y rango del viento en agosto (1990–2024)
          </h4>
          <p className="text-xs text-slate-500">
            Datos exactos de Tabla 14 y Anexo 6 · Dirección dominante constante: W-NW (288.5°–295.0°)
          </p>
        </div>
        <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD] tabular-nums">
          Media global: 2.48 m/s (DE = 0.08 m/s)
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-full min-w-[520px]">
          {[2.3, 2.4, 2.5, 2.6, 2.7].map((tick) => (
            <g key={tick}>
              <line
                x1={pad.left}
                x2={w - pad.right}
                y1={yScale(tick)}
                y2={yScale(tick)}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={pad.left - 8}
                y={yScale(tick) + 4}
                textAnchor="end"
                className="fill-slate-500 text-[11px] tabular-nums"
              >
                {tick.toFixed(1)}
              </text>
            </g>
          ))}

          {TABLE_14_WIND.map((d, i) => {
            const x = xScale(i);
            return (
              <g key={d.year}>
                <line
                  x1={x}
                  x2={x}
                  y1={yScale(d.min)}
                  y2={yScale(d.max)}
                  stroke="#0096D6"
                  strokeOpacity="0.35"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
                <circle cx={x} cy={yScale(d.mean)} r="4.5" fill="#004AAD" stroke="#fff" strokeWidth="1.5" />
                <text
                  x={x}
                  y={yScale(d.mean) - 10}
                  textAnchor="middle"
                  className="fill-[#00205B] text-[10px] font-semibold tabular-nums"
                >
                  {d.mean.toFixed(2)}
                </text>
                <text
                  x={x}
                  y={h - 10}
                  textAnchor="middle"
                  className="fill-slate-500 text-[11px] font-medium tabular-nums"
                >
                  {d.year}
                </text>
              </g>
            );
          })}
          <path d={meanPath} fill="none" stroke="#004AAD" strokeWidth="2.25" />
        </svg>
      </div>
    </div>
  );
}
