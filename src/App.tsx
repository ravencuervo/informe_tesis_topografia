import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CONCLUSIONS,
  FIGURES,
  FORMULAS,
  HYPOTHESES_RESULTS,
  NDVI_AGGREGATE_TOTALS,
  PLAIN_STATS_GUIDE,
  RECOMMENDATIONS,
  TABLE_10_11_NDVI,
  TABLE_10_NDVI_YEARS,
  TABLE_13_CONFUSION_NDVI,
  TABLE_14_WIND,
  TABLE_15_WIND_STATS,
  TABLE_16_SHAPIRO,
  TABLE_18_CORRELATION,
  TABLE_19_OLS,
  TABLE_5_IMAGES,
  TABLE_7_8_TST,
  TABLE_9_CONFUSION_TST,
  THESIS_META,
  TST_GLOBAL_METRICS,
  type ThesisFigure,
} from './data/thesisData';
import { MathFormula } from './components/MathFormula';
import { FigureModal } from './components/FigureModal';
import {
  NdviAreaChart,
  TstComparisonChart,
  WindSeriesChart,
} from './components/InteractiveCharts';

const NAV_SECTIONS = [
  { id: 'resumen', label: 'Resumen y Zona', icon: 'bi-compass' },
  { id: 'metodologia', label: 'Metodología y Fórmulas', icon: 'bi-calculator' },
  { id: 'tst', label: 'Temperatura (TST)', icon: 'bi-thermometer-half' },
  { id: 'ndvi', label: 'Cobertura (NDVI)', icon: 'bi-tree' },
  { id: 'viento', label: 'Dinámica del Viento', icon: 'bi-wind' },
  { id: 'estadistica', label: 'Estadística e Hipótesis', icon: 'bi-graph-up' },
  { id: 'conclusiones', label: 'Conclusiones', icon: 'bi-check2-square' },
  { id: 'figuras', label: 'Galería de Figuras', icon: 'bi-images' },
];

const FIGURE_CATEGORIES: { key: 'all' | ThesisFigure['category']; label: string }[] = [
  { key: 'all', label: 'Todas' },
  { key: 'ubicacion', label: 'Ubicación' },
  { key: 'metodologia', label: 'Metodología' },
  { key: 'tst', label: 'TST' },
  { key: 'ndvi', label: 'NDVI' },
  { key: 'viento', label: 'Viento y Zonificación' },
  { key: 'estadistica', label: 'Estadística' },
  { key: 'anexos', label: 'Anexos' },
];

function RevealSection({
  id,
  className = '',
  children,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.06 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={ref}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

export function App() {
  const [activeFigure, setActiveFigure] = useState<ThesisFigure | null>(null);
  const [figFilter, setFigFilter] = useState<'all' | ThesisFigure['category']>('all');
  const [activeSection, setActiveSection] = useState<string>('resumen');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = NAV_SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_SECTIONS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(NAV_SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredFigures =
    figFilter === 'all' ? FIGURES : FIGURES.filter((f) => f.category === figFilter);

  const FigureCard = ({ fig }: { fig: ThesisFigure }) => (
    <button
      type="button"
      onClick={() => setActiveFigure(fig)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-blue-100 bg-white text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#004AAD] hover:shadow-md"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F6F8FC]">
        <img
          src={fig.src}
          alt={fig.title}
          loading="lazy"
          className="h-full w-full object-contain p-2.5 transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="no-print absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white/90 text-[#004AAD] shadow-sm transition-colors duration-200 group-hover:bg-[#004AAD] group-hover:text-white">
          <i className="bi bi-arrows-fullscreen text-xs" />
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
          {fig.number}
        </p>
        <p className="mt-1 text-xs font-semibold leading-snug text-[#00205B]">{fig.title}</p>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-500">{fig.note}</p>
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-[#F6F8FC] text-slate-800">
      {/* Top Blue Brand Header */}
      <header className="no-print sticky top-0 z-40 border-b border-blue-900/15 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
          <div className="flex items-center gap-3.5">
            <img
              src="/assets/tesis_logo.svg"
              alt="Logo Tesis Altiplánica"
              className="h-10 w-10 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-[#00205B]">
                {THESIS_META.company}
              </span>
              <span className="block text-xs text-slate-500">
                Reporte Técnico · Huancané (1990–2024)
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#figuras"
              className="hidden items-center gap-1.5 rounded-xl bg-[#EFF5FF] px-3.5 py-2 text-xs font-semibold text-[#004AAD] transition-colors duration-200 hover:bg-blue-100 sm:inline-flex"
            >
              <i className="bi bi-images" />
              {FIGURES.length} Figuras
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#004AAD] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#003380] hover:shadow"
            >
              <i className="bi bi-printer" />
              Imprimir / PDF
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[260px_1fr]">
        {/* Left Sticky Navigation Rail */}
        <aside className="no-print hidden border-r border-blue-100 bg-white lg:block">
          <nav className="sticky top-[65px] flex h-[calc(100vh-65px)] flex-col justify-between p-5">
            <div>
              <p className="mb-3 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
                Índice del Reporte
              </p>
              <ul className="space-y-1">
                {NAV_SECTIONS.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <li key={sec.id}>
                      <a
                        href={`#${sec.id}`}
                        className={`flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium transition-all duration-200 ${
                          isActive
                            ? 'bg-[#004AAD] text-white shadow-sm'
                            : 'text-slate-700 hover:bg-[#EFF5FF] hover:text-[#004AAD]'
                        }`}
                      >
                        <i
                          className={`bi ${sec.icon} text-sm ${
                            isActive ? 'text-[#7DD3FC]' : 'text-[#004AAD]'
                          }`}
                        />
                        <span>{sec.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="rounded-xl bg-[#EFF5FF] p-4 text-[11px] leading-relaxed text-slate-600">
              <p className="font-bold text-[#00205B]">{THESIS_META.university}</p>
              <p className="mt-0.5">{THESIS_META.school}</p>
              <p className="mt-1 font-medium text-[#004AAD] tabular-nums">
                Puno – Perú · {THESIS_META.year}
              </p>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="min-w-0">
          {/* HERO / MASTHEAD WITH DEEP BLUE GRADIENT */}
          <section
            id="resumen"
            className="animate-fade-slide bg-gradient-to-br from-[#001B48] via-[#003380] to-[#004AAD] px-5 py-10 text-white sm:px-10 sm:py-14"
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wider text-[#7DD3FC] uppercase">
                  {THESIS_META.university} · {THESIS_META.faculty}
                </p>
                <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl sm:leading-[1.15]">
                  {THESIS_META.title}
                </h1>
                <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-blue-100">
                  Análisis multitemporal (1990–2024, 8 cortes quinquenales de agosto) y modelamiento espacial
                  exploratorio (corte 2024, N = 120 puntos) de la Temperatura Superficial Terrestre (TST),
                  cobertura vegetal (NDVI) y dinámica del viento en la ciudad de Huancané, Puno.
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm">
                <div className="rounded-xl bg-white p-2">
                  <img
                    src="/assets/tesis_logo.svg"
                    alt="Tesis Altiplánica"
                    className="h-14 w-14 object-contain"
                  />
                </div>
                <div className="text-xs">
                  <p className="font-bold text-white">{THESIS_META.company}</p>
                  <p className="mt-0.5 text-blue-200">Tesistas:</p>
                  {THESIS_META.authors.map((a) => (
                    <p key={a} className="font-medium text-white">
                      {a}
                    </p>
                  ))}
                  <p className="mt-1 text-blue-200">Asesor: {THESIS_META.advisor}</p>
                </div>
              </div>
            </div>

            {/* Key KPI Cards (Rounded, elevated, no boxy grids) */}
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                <p className="text-xs font-medium text-blue-100">
                  <i className="bi bi-geo-alt-fill mr-1.5 text-[#7DD3FC]" />
                  Área urbana delimitada
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums">
                  2.58 km²
                </p>
                <p className="mt-1 text-xs text-blue-200 tabular-nums">
                  3843 m s. n. m. · ~2867 píxeles
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                <p className="text-xs font-medium text-blue-100">
                  <i className="bi bi-thermometer-sun mr-1.5 text-[#7DD3FC]" />
                  TST media (1990 → 2024)
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums">
                  15.50 → 15.98 °C
                </p>
                <p className="mt-1 text-xs text-blue-200 tabular-nums">
                  +0.48 °C (+3.10%) · MK p = 0.536
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                <p className="text-xs font-medium text-blue-100">
                  <i className="bi bi-tree-fill mr-1.5 text-[#7DD3FC]" />
                  Correlación NDVI vs. TST
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-[#7DD3FC] tabular-nums">
                  r = −0.934
                </p>
                <p className="mt-1 text-xs text-blue-200 tabular-nums">
                  p &lt; 0.001 · R² = 0.873 (N = 120)
                </p>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1">
                <p className="text-xs font-medium text-blue-100">
                  <i className="bi bi-sliders mr-1.5 text-[#7DD3FC]" />
                  Modelo OLS conjunto (2024)
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight text-white tabular-nums">
                  R² = 0.877
                </p>
                <p className="mt-1 text-xs text-blue-200 tabular-nums">
                  F(2, 117) = 417.16 · p &lt; 0.001
                </p>
              </div>
            </div>
          </section>

          {/* Study Area Details */}
          <RevealSection className="px-5 py-8 sm:px-10">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm lg:col-span-2">
                <h2 className="text-base font-bold text-[#00205B]">
                  <i className="bi bi-pin-map-fill mr-2 text-[#004AAD]" />
                  Caracterización de la Zona de Estudio (Sección 3.1)
                </h2>
                <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 text-xs sm:grid-cols-2">
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Coordenadas</dt>
                    <dd className="font-semibold text-[#00205B] tabular-nums">{THESIS_META.studyArea.coordinates}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Estación meteorológica</dt>
                    <dd className="font-semibold text-[#00205B] tabular-nums">{THESIS_META.studyArea.stationCode}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Clima (máx. / mín. media)</dt>
                    <dd className="font-semibold text-[#00205B] tabular-nums">
                      {THESIS_META.studyArea.climateMaxMean} / {THESIS_META.studyArea.climateMinMean}
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Población (Censo 2017)</dt>
                    <dd className="font-semibold text-[#00205B] tabular-nums">{THESIS_META.studyArea.population2017}</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Tipo y diseño</dt>
                    <dd className="font-semibold text-[#00205B]">Relacional, cuantitativo, no experimental</dd>
                  </div>
                  <div className="flex justify-between border-b border-slate-100 pb-2">
                    <dt className="text-slate-500">Jurado revisor</dt>
                    <dd className="font-semibold text-[#00205B]">Ramos, Aroste y Sardón</dd>
                  </div>
                </dl>
              </div>

              <FigureCard fig={FIGURES[0]} />
            </div>
          </RevealSection>

          {/* SECTION 2: METODOLOGÍA Y FÓRMULAS */}
          <RevealSection id="metodologia" className="px-5 py-8 sm:px-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
                  Capítulo III · Sección 3.6
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Metodología, Escenas Satelitales y Fórmulas
                </h2>
              </div>
              <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD] tabular-nums">
                Path/Row 002/071 · Tier 1 (L1TP)
              </span>
            </div>

            {/* Table 5 */}
            <div className="mb-8 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-broadcast mr-2 text-[#004AAD]" />
                Tabla 5. Lista de imágenes satelitales Landsat trabajadas (1990–2024)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3.5 py-2.5 font-semibold">Año</th>
                      <th className="px-3.5 py-2.5 font-semibold">Plataforma / Sensor</th>
                      <th className="px-3.5 py-2.5 font-semibold">Path / Row</th>
                      <th className="px-3.5 py-2.5 font-semibold">Fecha</th>
                      <th className="px-3.5 py-2.5 font-semibold">Banda térmica</th>
                      <th className="px-3.5 py-2.5 font-semibold">Nubosidad</th>
                      <th className="px-3.5 py-2.5 font-semibold">Preprocesamiento aplicado</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 tabular-nums">
                    {TABLE_5_IMAGES.map((row) => (
                      <tr key={row.year} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3.5 py-2.5 font-bold text-[#004AAD]">{row.year}</td>
                        <td className="px-3.5 py-2.5 font-medium text-slate-800">{row.sensor}</td>
                        <td className="px-3.5 py-2.5 text-slate-500">{row.pathRow}</td>
                        <td className="px-3.5 py-2.5 text-slate-800">{row.date}</td>
                        <td className="px-3.5 py-2.5 text-slate-500">{row.thermalBand}</td>
                        <td className="px-3.5 py-2.5 font-semibold text-[#004AAD]">{row.clouds}</td>
                        <td className="px-3.5 py-2.5 text-slate-600">{row.preprocessing}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-3 text-xs text-slate-500">
                Capturas realizadas entre 10:00 y 10:30 h locales en ventana seca de agosto (0% nubosidad urbana).
                Software: QGIS 3.28 LTR (SCP), ArcGIS / ArcMap y Python 3 (scipy, statsmodels).
              </p>
            </div>

            {/* Formulas */}
            <div className="mb-8">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-calculator-fill mr-2 text-[#004AAD]" />
                Ecuaciones y Algoritmos Aplicados (Secciones 3.6.1 – 4.4.2)
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {FORMULAS.map((f) => (
                  <div
                    key={f.id}
                    className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <span className="text-[11px] font-bold text-[#004AAD] uppercase tabular-nums">
                        {f.id} · Sec. {f.section}
                      </span>
                      <h4 className="mt-1 text-xs font-semibold text-[#00205B]">{f.name}</h4>
                      <div className="my-3 overflow-x-auto rounded-xl bg-[#F6F8FC] px-3 py-3 text-sm text-[#00205B]">
                        <MathFormula latex={f.latex} displayMode />
                      </div>
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-500">{f.variables}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Methodology Figures */}
            <div>
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-diagram-3-fill mr-2 text-[#004AAD]" />
                Correcciones y Organigramas Metodológicos (Figuras 5 – 10)
              </h3>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {FIGURES.filter((f) => f.category === 'metodologia').map((fig) => (
                  <FigureCard key={fig.id} fig={fig} />
                ))}
              </div>
            </div>
          </RevealSection>

          {/* SECTION 3: TEMPERATURA SUPERFICIAL TERRESTRE (TST) */}
          <RevealSection id="tst" className="px-5 py-8 sm:px-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
                  Capítulo IV · Sección 4.1
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Temperatura Superficial Terrestre (TST) Urbana (1990–2024)
                </h2>
              </div>
              <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD]">
                Canal Único (Mono-Window)
              </span>
            </div>

            <TstComparisonChart />

            {/* Tables 7 & 8 */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-table mr-2 text-[#004AAD]" />
                Tablas 7 y 8. Temperatura del aire SENAMHI vs. TST Landsat e indicadores de contraste
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3 py-2.5 font-semibold">Año</th>
                      <th className="px-3 py-2.5 font-semibold">Fecha Landsat</th>
                      <th className="px-3 py-2.5 font-semibold">SENAMHI Mín/Máx (°C)</th>
                      <th className="px-3 py-2.5 font-semibold">SENAMHI Media (°C)</th>
                      <th className="px-3 py-2.5 font-semibold">TST Mín/Máx (°C)</th>
                      <th className="px-3 py-2.5 font-semibold text-[#7DD3FC]">TST Media (°C)</th>
                      <th className="px-3 py-2.5 font-semibold">Diferencia eᵢ (°C)</th>
                      <th className="px-3 py-2.5 font-semibold">MAPE (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TABLE_7_8_TST.map((row) => (
                      <tr key={row.year} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3 py-2 font-bold text-[#00205B]">{row.year}</td>
                        <td className="px-3 py-2 text-slate-500">{row.date}</td>
                        <td className="px-3 py-2 text-slate-500">
                          {row.senMin.toFixed(2)} – {row.senMax.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 font-medium text-slate-800">{row.senMean.toFixed(2)}</td>
                        <td className="px-3 py-2 text-slate-500">
                          {row.lstMin.toFixed(2)} – {row.lstMax.toFixed(2)}
                        </td>
                        <td className="px-3 py-2 font-bold text-[#004AAD]">{row.lstMean.toFixed(2)}</td>
                        <td className="px-3 py-2 text-slate-800">{row.diff.toFixed(2)}</td>
                        <td className="px-3 py-2 text-slate-500">{row.mape.toFixed(2)}%</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#EFF5FF] font-semibold text-[#00205B]">
                      <td colSpan={3} className="px-3 py-2.5">
                        Métricas Globales (N = 8): TC SENAMHI {TST_GLOBAL_METRICS.senamhiTC} · TC TST{' '}
                        {TST_GLOBAL_METRICS.lstTC} ({TST_GLOBAL_METRICS.lstVP})
                      </td>
                      <td colSpan={5} className="px-3 py-2.5 text-[#004AAD]">
                        Bias = {TST_GLOBAL_METRICS.bias} · MAE = {TST_GLOBAL_METRICS.mae} · RMSE ={' '}
                        {TST_GLOBAL_METRICS.rmse} · MAPE = {TST_GLOBAL_METRICS.mape} · r ={' '}
                        {TST_GLOBAL_METRICS.pearsonR}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Table 9 */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-grid-3x3 mr-2 text-[#004AAD]" />
                Tabla 9. Matriz de confusión e índice Kappa para estratos térmicos TST (2024, 50 puntos)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3 py-2 font-semibold">Clase</th>
                      <th className="px-3 py-2 font-semibold">C1</th>
                      <th className="px-3 py-2 font-semibold">C2</th>
                      <th className="px-3 py-2 font-semibold">C3</th>
                      <th className="px-3 py-2 font-semibold">C4</th>
                      <th className="px-3 py-2 font-semibold">C5</th>
                      <th className="px-3 py-2 font-semibold">Total</th>
                      <th className="px-3 py-2 font-semibold">Prec. Usuario</th>
                      <th className="px-3 py-2 font-semibold">Prec. Productor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TABLE_9_CONFUSION_TST.map((r) => (
                      <tr key={r.clase} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3 py-2 font-medium text-[#00205B]">{r.clase}</td>
                        <td className="px-3 py-2">{r.c1}</td>
                        <td className="px-3 py-2">{r.c2}</td>
                        <td className="px-3 py-2">{r.c3}</td>
                        <td className="px-3 py-2">{r.c4}</td>
                        <td className="px-3 py-2">{r.c5}</td>
                        <td className="px-3 py-2 font-semibold">{r.total}</td>
                        <td className="px-3 py-2">{r.userAcc}</td>
                        <td className="px-3 py-2">{r.prodAcc}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#EFF5FF] font-semibold text-[#00205B]">
                      <td colSpan={6} className="px-3 py-2">
                        46 aciertos de 50 puntos independientes (2.58 km²)
                      </td>
                      <td colSpan={3} className="px-3 py-2 text-[#004AAD]">
                        Precisión Global: 92.00% · Índice Kappa: 0.9000
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* TST Figures */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FIGURES.filter((f) => f.category === 'tst').map((fig) => (
                <FigureCard key={fig.id} fig={fig} />
              ))}
            </div>
          </RevealSection>

          {/* SECTION 4: COBERTURA VEGETAL (NDVI) */}
          <RevealSection id="ndvi" className="px-5 py-8 sm:px-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
                  Capítulo IV · Sección 4.2
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Cobertura Vegetal (NDVI) y Tasa de Cambio (1990–2024)
                </h2>
              </div>
              <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD] tabular-nums">
                5 Intervalos Espectrales · 30 m
              </span>
            </div>

            <NdviAreaChart />

            {/* Tables 10 & 11 */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-table mr-2 text-[#004AAD]" />
                Tablas 10 y 11. Evolución superficial NDVI (km²) y tasa de cambio (1990–2024)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3 py-2.5 font-semibold">Categoría NDVI</th>
                      {TABLE_10_NDVI_YEARS.map((y) => (
                        <th key={y} className="px-2.5 py-2.5 font-semibold">
                          {y}
                        </th>
                      ))}
                      <th className="px-3 py-2.5 font-semibold">TC anual</th>
                      <th className="px-3 py-2.5 font-semibold">VP total</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TABLE_10_11_NDVI.map((row) => (
                      <tr key={row.category} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3 py-2 font-medium text-[#00205B]">
                          {row.category}
                          <span className="ml-1 text-[11px] text-slate-400">({row.interval})</span>
                        </td>
                        {row.values.map((v, i) => (
                          <td key={i} className="px-2.5 py-2 text-slate-700">
                            {v.toFixed(4)}
                          </td>
                        ))}
                        <td className="px-3 py-2 font-medium">{row.tcAnual}</td>
                        <td
                          className={`px-3 py-2 font-semibold ${
                            row.vpTotal.startsWith('+') ? 'text-[#004AAD]' : 'text-slate-800'
                          }`}
                        >
                          {row.vpTotal}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#EFF5FF] font-semibold text-[#00205B]">
                      <td className="px-3 py-2.5">Total cobertura vegetal agregada (C3+C4+C5)</td>
                      {NDVI_AGGREGATE_TOTALS.values.map((v, i) => (
                        <td key={i} className="px-2.5 py-2.5">
                          {v.toFixed(4)}
                        </td>
                      ))}
                      <td className="px-3 py-2.5">{NDVI_AGGREGATE_TOTALS.tcAnual}</td>
                      <td className="px-3 py-2.5 text-[#004AAD]">{NDVI_AGGREGATE_TOTALS.vpTotal}</td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Table 13 */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-grid-3x3 mr-2 text-[#004AAD]" />
                Tablas 12 y 13. Matriz de confusión e índice Kappa para categorías NDVI (2024, 50 puntos)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3 py-2 font-semibold">Clase</th>
                      <th className="px-3 py-2 font-semibold">C1</th>
                      <th className="px-3 py-2 font-semibold">C2</th>
                      <th className="px-3 py-2 font-semibold">C3</th>
                      <th className="px-3 py-2 font-semibold">C4</th>
                      <th className="px-3 py-2 font-semibold">C5</th>
                      <th className="px-3 py-2 font-semibold">Total</th>
                      <th className="px-3 py-2 font-semibold">Prec. Usuario</th>
                      <th className="px-3 py-2 font-semibold">Prec. Productor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TABLE_13_CONFUSION_NDVI.map((r) => (
                      <tr key={r.clase} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3 py-2 font-medium text-[#00205B]">{r.clase}</td>
                        <td className="px-3 py-2">{r.c1}</td>
                        <td className="px-3 py-2">{r.c2}</td>
                        <td className="px-3 py-2">{r.c3}</td>
                        <td className="px-3 py-2">{r.c4}</td>
                        <td className="px-3 py-2">{r.c5}</td>
                        <td className="px-3 py-2 font-semibold">{r.total}</td>
                        <td className="px-3 py-2">{r.userAcc}</td>
                        <td className="px-3 py-2">{r.prodAcc}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="bg-[#EFF5FF] font-semibold text-[#00205B]">
                      <td colSpan={6} className="px-3 py-2">
                        47 aciertos de 50 puntos independientes (Anexo 4)
                      </td>
                      <td colSpan={3} className="px-3 py-2 text-[#004AAD]">
                        Precisión Global: 94.00% · Índice Kappa: 0.9250
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* NDVI Figures */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FIGURES.filter((f) => f.category === 'ndvi').map((fig) => (
                <FigureCard key={fig.id} fig={fig} />
              ))}
            </div>
          </RevealSection>

          {/* SECTION 5: VELOCIDAD Y DIRECCIÓN DEL VIENTO */}
          <RevealSection id="viento" className="px-5 py-8 sm:px-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
                  Capítulo IV · Sección 4.3
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Dinámica del Viento y Zonificación Térmica Urbana
                </h2>
              </div>
              <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD] tabular-nums">
                SENAMHI 112104 + NASA POWER MERRA-2
              </span>
            </div>

            <WindSeriesChart />

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                  <i className="bi bi-wind mr-2 text-[#004AAD]" />
                  Tabla 14 y Anexo 6. Serie histórica de velocidad y dirección (1990–2024)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs tabular-nums">
                    <thead>
                      <tr className="bg-[#00205B] text-white">
                        <th className="px-3 py-2 font-semibold">Año</th>
                        <th className="px-3 py-2 font-semibold">Mín. (m/s)</th>
                        <th className="px-3 py-2 font-semibold">Máx. (m/s)</th>
                        <th className="px-3 py-2 font-semibold text-[#7DD3FC]">Media (m/s)</th>
                        <th className="px-3 py-2 font-semibold">Dirección</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {TABLE_14_WIND.map((w) => (
                        <tr key={w.year} className="transition-colors hover:bg-[#EFF5FF]/60">
                          <td className="px-3 py-2 font-semibold">{w.year}</td>
                          <td className="px-3 py-2 text-slate-500">{w.min.toFixed(2)}</td>
                          <td className="px-3 py-2 text-slate-500">{w.max.toFixed(2)}</td>
                          <td className="px-3 py-2 font-bold text-[#004AAD]">{w.mean.toFixed(2)}</td>
                          <td className="px-3 py-2">{w.dir}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="bg-[#EFF5FF] font-semibold text-[#00205B]">
                        <td colSpan={5} className="px-3 py-2">
                          T.C. (1990–2024): 0.00% · Variación vs. pico 2000 (2.65 m/s): −7.55%
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                  <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                    <i className="bi bi-bullseye mr-2 text-[#004AAD]" />
                    Tabla 15. Dispersión interna del campo interpolado
                  </h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full border-collapse text-left text-xs tabular-nums">
                      <thead>
                        <tr className="bg-[#00205B] text-white">
                          <th className="px-3 py-2 font-semibold">Escala evaluada</th>
                          <th className="px-3 py-2 font-semibold">N</th>
                          <th className="px-3 py-2 font-semibold">Media</th>
                          <th className="px-3 py-2 font-semibold">Rango</th>
                          <th className="px-3 py-2 font-semibold">Dispersión</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {TABLE_15_WIND_STATS.map((r) => (
                          <tr key={r.scale}>
                            <td className="px-3 py-2 font-medium">{r.scale}</td>
                            <td className="px-3 py-2">{r.n}</td>
                            <td className="px-3 py-2 font-semibold text-[#004AAD]">{r.mean}</td>
                            <td className="px-3 py-2">{r.range}</td>
                            <td className="px-3 py-2 text-slate-500">{r.dispersion}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="rounded-2xl border border-blue-200 bg-[#EFF5FF] p-5 text-xs leading-relaxed">
                  <h4 className="font-bold text-[#00205B]">
                    <i className="bi bi-map-fill mr-2 text-[#004AAD]" />
                    Zonificación Térmica Referencial (Sección 4.3.5 · Figura 32)
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-slate-700">
                    <li>
                      <strong className="text-[#00205B]">Prioridad Alta (Núcleo central):</strong> TST 16.0–18.5 °C y
                      NDVI &lt; 0.15; intervención arbórea puntual.
                    </li>
                    <li>
                      <strong className="text-[#00205B]">Prioridad Media-Alta (Ejes SW y SE):</strong> Corredores
                      eólicos alineados al flujo W-NW (2.40–2.65 m/s).
                    </li>
                    <li>
                      <strong className="text-[#00205B]">Conservación y Amortiguamiento:</strong> Franja ribereña
                      oeste del río Huancané y vegetación moderada (+0.49% anual).
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {FIGURES.filter((f) => f.category === 'viento').map((fig) => (
                <FigureCard key={fig.id} fig={fig} />
              ))}
            </div>
          </RevealSection>

          {/* SECTION 6: MODELAMIENTO ESTADÍSTICO Y CONTRASTACIÓN DE HIPÓTESIS */}
          <RevealSection id="estadistica" className="px-5 py-8 sm:px-10">
            <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase tabular-nums">
                  Capítulo IV · Sección 4.4
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Contrastación de Hipótesis y Modelamiento Estadístico
                </h2>
              </div>
              <span className="rounded-lg bg-[#EFF5FF] px-3 py-1 text-xs font-semibold text-[#004AAD] tabular-nums">
                Python 3 · α = 0.05 (95% Confianza)
              </span>
            </div>

            {/* PLAIN-LANGUAGE GUIDE: INTERPRETACIÓN EN TÉRMINOS SIMPLES */}
            <div className="mb-8 rounded-2xl border border-blue-200 bg-gradient-to-br from-[#EFF5FF] to-white p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#004AAD] text-white">
                  <i className="bi bi-chat-square-text-fill text-sm" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#00205B]">
                    Interpretación Estadística en Términos Simples
                  </h3>
                  <p className="text-xs text-slate-500">
                    ¿Qué significan realmente estos números y pruebas para la ciudad de Huancané?
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {PLAIN_STATS_GUIDE.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-blue-100 bg-white p-4 transition-all duration-200 hover:border-[#004AAD]"
                  >
                    <span className="text-[11px] font-bold tracking-wide text-[#004AAD] uppercase">
                      {item.badge}
                    </span>
                    <h4 className="mt-1 text-xs font-bold text-[#00205B]">{item.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Table 16 & Table 18 */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                  Tabla 16. Prueba de normalidad de Shapiro-Wilk (N = 8 quinquenios)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs tabular-nums">
                    <thead>
                      <tr className="bg-[#00205B] text-white">
                        <th className="px-3 py-2 font-semibold">Variable</th>
                        <th className="px-3 py-2 font-semibold">W</th>
                        <th className="px-3 py-2 font-semibold">gl</th>
                        <th className="px-3 py-2 font-semibold">Sig. (p)</th>
                        <th className="px-3 py-2 font-semibold">Distribución</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {TABLE_16_SHAPIRO.map((r) => (
                        <tr key={r.variable}>
                          <td className="px-3 py-2 font-medium">{r.variable}</td>
                          <td className="px-3 py-2">{r.stat}</td>
                          <td className="px-3 py-2">{r.df}</td>
                          <td className="px-3 py-2 font-bold text-[#004AAD]">{r.sig}</td>
                          <td className="px-3 py-2 text-slate-500">{r.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
                <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                  Tabla 18. Correlación espacial bivariada (Corte 2024, N = 120)
                </h3>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full border-collapse text-left text-xs tabular-nums">
                    <thead>
                      <tr className="bg-[#00205B] text-white">
                        <th className="px-3 py-2 font-semibold">Par de Variables</th>
                        <th className="px-3 py-2 font-semibold">Pearson (r)</th>
                        <th className="px-3 py-2 font-semibold">Spearman (ρ)</th>
                        <th className="px-3 py-2 font-semibold">R²</th>
                        <th className="px-3 py-2 font-semibold">p-valor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {TABLE_18_CORRELATION.map((r) => (
                        <tr key={r.pair}>
                          <td className="px-3 py-2 font-medium">{r.pair}</td>
                          <td className="px-3 py-2 font-bold text-[#004AAD]">{r.pearson}</td>
                          <td className="px-3 py-2">{r.spearman}</td>
                          <td className="px-3 py-2 font-semibold">{r.r2}</td>
                          <td className="px-3 py-2">{r.pval}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Table 19 */}
            <div className="mt-6 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                Tabla 19. Modelo de Regresión Lineal Múltiple (OLS) y diagnósticos econométricos (N = 120)
              </h3>
              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs tabular-nums">
                  <thead>
                    <tr className="bg-[#00205B] text-white">
                      <th className="px-3.5 py-2.5 font-semibold">Variable / Diagnóstico OLS</th>
                      <th className="px-3.5 py-2.5 font-semibold">Coef. B / Estad.</th>
                      <th className="px-3.5 py-2.5 font-semibold">Error Est.</th>
                      <th className="px-3.5 py-2.5 font-semibold">Beta Est. / Criterio</th>
                      <th className="px-3.5 py-2.5 font-semibold">Estadístico t / Test</th>
                      <th className="px-3.5 py-2.5 font-semibold">Sig. (p-valor)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {TABLE_19_OLS.map((row) => (
                      <tr key={row.term} className="transition-colors hover:bg-[#EFF5FF]/60">
                        <td className="px-3.5 py-2 font-medium text-[#00205B]">{row.term}</td>
                        <td className="px-3.5 py-2 font-bold text-[#004AAD]">{row.coef}</td>
                        <td className="px-3.5 py-2 text-slate-500">{row.se}</td>
                        <td className="px-3.5 py-2 text-slate-500">{row.beta}</td>
                        <td className="px-3.5 py-2">{row.test}</td>
                        <td className="px-3.5 py-2 font-semibold">{row.sig}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Hypotheses Cards with Plain Explanation */}
            <div className="mt-6">
              <h3 className="mb-4 text-sm font-semibold text-[#00205B]">
                <i className="bi bi-check2-circle mr-2 text-[#004AAD]" />
                Síntesis de Contrastación Formal de Hipótesis (Sección 4.4.2)
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {HYPOTHESES_RESULTS.map((h) => (
                  <div
                    key={h.code}
                    className="flex flex-col justify-between rounded-2xl border border-blue-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                        <span className="text-xs font-bold text-[#004AAD] tabular-nums">
                          {h.code} · {h.title}
                        </span>
                        <span
                          className={`rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${
                            h.accepted
                              ? 'bg-[#EFF5FF] text-[#004AAD]'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {h.decision}
                        </span>
                      </div>
                      <p className="mt-2.5 text-xs font-semibold text-[#00205B]">{h.test}</p>
                      <p className="mt-1 text-xs font-semibold text-[#004AAD] tabular-nums">{h.metrics}</p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600">{h.summary}</p>
                    </div>
                    <div className="mt-3 rounded-xl bg-[#F6F8FC] p-3 text-xs leading-relaxed text-slate-700">
                      <i className="bi bi-lightbulb-fill mr-1.5 text-[#0096D6]" />
                      {h.plainExplanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FIGURES.filter((f) => f.category === 'estadistica').map((fig) => (
                <FigureCard key={fig.id} fig={fig} />
              ))}
            </div>
          </RevealSection>

          {/* SECTION 7: CONCLUSIONES Y RECOMENDACIONES */}
          <RevealSection id="conclusiones" className="px-5 py-8 sm:px-10">
            <div className="mb-6">
              <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase">
                Capítulos V y VI
              </p>
              <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                Conclusiones y Recomendaciones
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {CONCLUSIONS.map((c) => (
                <div
                  key={c.num}
                  className="rounded-2xl border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <p className="text-xs font-bold tracking-wider text-[#004AAD] uppercase">
                    Conclusión {c.num}
                  </p>
                  <h3 className="mt-1 text-sm font-bold text-[#00205B]">{c.label}</h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-700">{c.text}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-blue-200 bg-[#EFF5FF] p-6">
              <h3 className="text-sm font-bold text-[#00205B]">
                <i className="bi bi-lightbulb-fill mr-2 text-[#004AAD]" />
                Recomendaciones Técnicas (Capítulo VI)
              </h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed text-slate-700">
                {RECOMMENDATIONS.map((rec, i) => (
                  <li key={i}>{rec}</li>
                ))}
              </ol>
            </div>
          </RevealSection>

          {/* SECTION 8: GALERÍA COMPLETA DE FIGURAS */}
          <RevealSection id="figuras" className="px-5 py-8 sm:px-10 sm:pb-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#004AAD] uppercase">
                  Archivo Cartográfico y Gráfico Completo
                </p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#00205B]">
                  Galería de Figuras y Anexos ({filteredFigures.length})
                </h2>
              </div>

              <div className="no-print flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 shadow-sm">
                {FIGURE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setFigFilter(cat.key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                      figFilter === cat.key
                        ? 'bg-[#004AAD] text-white shadow-sm'
                        : 'text-slate-600 hover:bg-[#EFF5FF] hover:text-[#004AAD]'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredFigures.map((fig) => (
                <FigureCard key={fig.id} fig={fig} />
              ))}
            </div>
          </RevealSection>

          {/* Footer */}
          <footer className="bg-[#00205B] px-5 py-6 text-xs text-blue-100 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white p-1">
                  <img src="/assets/tesis_logo.svg" alt="Tesis Altiplánica" className="h-6 w-6" />
                </div>
                <span className="font-bold text-white">{THESIS_META.company}</span>
                <span className="text-blue-300">·</span>
                <span>{THESIS_META.university}</span>
              </div>
              <span className="tabular-nums text-blue-200">
                Huancané, Puno – Perú · {THESIS_META.year}
              </span>
            </div>
          </footer>
        </main>
      </div>

      <FigureModal figure={activeFigure} onClose={() => setActiveFigure(null)} />
    </div>
  );
}

export default App;
