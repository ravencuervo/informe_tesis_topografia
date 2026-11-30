export interface ThesisFigure {
  id: string;
  number: string;
  title: string;
  note: string;
  src: string;
  category: 'ubicacion' | 'metodologia' | 'tst' | 'ndvi' | 'viento' | 'estadistica' | 'anexos';
}

export const THESIS_META = {
  company: 'Tesis Altiplánica',
  university: 'Universidad Nacional del Altiplano',
  faculty: 'Facultad de Ciencias Agrarias',
  school: 'Escuela Profesional de Ingeniería Topográfica y Agrimensura',
  title:
    'Determinación de la temperatura superficial empleando imágenes satelitales Landsat en la ciudad de Huancané en el periodo (1990 – 2024)',
  degree: 'Ingeniero Topógrafo y Agrimensor',
  authors: ['Lizbeth Valencia Huanca', 'Bertha Gladis Sucari Pacheco'],
  advisor: 'MSc. Víctor Cipriano Flores Flores',
  jury: [
    { role: 'Presidente', name: 'MSc. Alberto Ramos Vilca' },
    { role: 'Primer Miembro', name: 'Dr. Jorge Luis Aroste Villa' },
    { role: 'Segundo Miembro', name: 'MSc. Saúl Sardón Flores' },
  ],
  location: 'Puno – Perú',
  year: 2026,
  studyArea: {
    city: 'Huancané',
    coordinates: "15°12'04.04\" S, 69°45'39.55\" O",
    elevationMean: '3843 m s. n. m.',
    elevationMin: '3825 m s. n. m.',
    stationElevation: '3840 m s. n. m.',
    stationCode: 'SENAMHI 112104 (Lat -15.20°, Lon -69.76°)',
    areaKm2: 2.58,
    pixels: '~2867 píxeles (30 × 30 m)',
    population2017: '18 742 habitantes (Distrito, INEI 2017)',
    climateMaxMean: '14.8 °C',
    climateMinMean: '2.5 °C',
    climateAmplitude: '12.3 °C',
    rainyMonthPrecip: '140.4 mm (máx. 24h: 27.4 mm)',
  },
};

export const FORMULAS = [
  {
    id: 'F1',
    section: '3.6.1',
    name: 'Conversión de ND a Radiancia Espectral (TOA)',
    latex: 'L_{\\lambda} = M_L \\cdot Q_{cal} + A_L',
    variables:
      'L_λ: Radiancia espectral; M_L: Factor multiplicativo de reescalamiento (.MTL); Q_cal: Nivel digital (ND) Banda 6 (L5/L7) o Banda 10 (L8/L9); A_L: Factor aditivo (.MTL).',
  },
  {
    id: 'F2',
    section: '3.6.1',
    name: 'Proporción de Vegetación (Pv)',
    latex: 'P_v = \\left(\\frac{NDVI - NDVI_{\\min}}{NDVI_{\\max} - NDVI_{\\min}}\\right)^2',
    variables: 'NDVI_min y NDVI_max: Valores mínimo y máximo del histograma NDVI de la escena.',
  },
  {
    id: 'F3',
    section: '3.6.1',
    name: 'Emisividad Superficial (ε)',
    latex: '\\varepsilon = \\varepsilon_v P_v + \\varepsilon_s (1 - P_v) + C_{\\lambda} = 0.004 \\cdot P_v + 0.986',
    variables: 'ε_λ: Emisividad de la superficie terrestre; P_v: Proporción de vegetación.',
  },
  {
    id: 'F4',
    section: '3.6.1',
    name: 'Temperatura de Brillo del Sensor (TB)',
    latex: 'T_B = \\frac{K_2}{\\ln\\left(\\frac{K_1}{L_{\\lambda}} + 1\\right)} - 273.15',
    variables:
      'T_B: Temperatura de brillo (°C); K₁ [W/(m²·sr·μm)] y K₂ [K]: Constantes térmicas del archivo .MTL.',
  },
  {
    id: 'F5',
    section: '3.6.1',
    name: 'Temperatura Superficial Terrestre (TST / Ts)',
    latex:
      'T_s = \\frac{T_B}{1 + \\left(\\frac{\\lambda \\cdot T_B}{\\rho}\\right)\\ln(\\varepsilon)}, \\qquad \\rho = \\frac{h \\cdot c}{\\sigma} = 1.438 \\times 10^{-2}\\ \\text{m}\\cdot\\text{K}',
    variables:
      'λ = 11.457 μm (Landsat 5 TM B6), 11.269 μm (Landsat 7 ETM+ B6), 10.895 μm (Landsat 8/9 TIRS B10); h = 6.626×10⁻³⁴ J·s; c = 2.998×10⁸ m/s; σ = 1.38×10⁻²³ J/K.',
  },
  {
    id: 'F6',
    section: '3.6.1',
    name: 'Tasa de Cambio Anual Compuesta y Variación Acumulada',
    latex:
      'TC_{anual} = \\left[\\left(\\frac{V_{final}}{V_{inicial}}\\right)^{\\frac{1}{t_2 - t_1}} - 1\\right] \\times 100, \\qquad VP_{total} = \\left(\\frac{V_{final} - V_{inicial}}{V_{inicial}}\\right) \\times 100',
    variables: 'V_final (2024), V_inicial (1990), t₂ − t₁ = 34 años.',
  },
  {
    id: 'F7',
    section: '3.6.1',
    name: 'Métricas de Contraste Referencial Inter-Fuente (N = 8)',
    latex:
      'RMSE = \\sqrt{\\frac{1}{N}\\sum_{i=1}^{N}(T_{sat,i} - T_{SENAMHI,i})^2}, \\quad MAE = \\frac{1}{N}\\sum_{i=1}^{N}|T_{sat,i} - T_{SENAMHI,i}|',
    variables:
      'MAPE = (100%/N) Σ |(T_sat,i − T_SENAMHI,i)/T_SENAMHI,i|; Bias = (1/N) Σ (T_sat,i − T_SENAMHI,i).',
  },
  {
    id: 'F8',
    section: '3.6.1',
    name: 'Precisión Global de Matriz de Confusión',
    latex: 'PG = \\frac{\\sum X_{ii}}{N} \\times 100',
    variables: 'X_ii: Aciertos en la diagonal principal; N = 50 puntos independientes.',
  },
  {
    id: 'F9',
    section: '3.6.2',
    name: 'Índice de Vegetación de Diferencia Normalizada (NDVI)',
    latex:
      'NDVI_{L5/L7} = \\frac{\\rho_{b4} - \\rho_{b3}}{\\rho_{b4} + \\rho_{b3}}, \\qquad NDVI_{L8/L9} = \\frac{\\rho_{b5} - \\rho_{b4}}{\\rho_{b5} + \\rho_{b4}}',
    variables: 'Reflectancia superficial corregida (DOS1) en bandas NIR y Rojo.',
  },
  {
    id: 'F10',
    section: '4.4.2',
    name: 'Prueba de Tendencia Mann-Kendall y Pendiente de Sen',
    latex:
      'S = \\sum_{k=1}^{n-1}\\sum_{j=k+1}^{n}\\operatorname{sgn}(x_j - x_k), \\qquad Q = \\operatorname{mediana}\\left(\\frac{x_j - x_k}{j - k}\\right)\\ \\forall\\ k < j',
    variables: 'Serie temporal quinquenal N = 8 (1990–2024). Resultados: S = 6.0, Z = 0.619, p = 0.536, Q = +0.0135 °C/año.',
  },
  {
    id: 'F11',
    section: '4.4.2',
    name: 'Modelo de Regresión Lineal Múltiple (OLS, Corte 2024)',
    latex:
      'TST_i = \\beta_0 + \\beta_1(NDVI_i) + \\beta_2(Viento_i) + \\varepsilon_i \\quad\\Longrightarrow\\quad \\widehat{TST} = 25.19 - 10.30\\,(NDVI) - 2.86\\,(Viento)',
    variables: 'N = 120 puntos espaciales (90 m). R² = 0.877, R² aj. = 0.875, F(2, 117) = 417.16 (p < 0.001).',
  },
];

// Tabla 5: Lista de imágenes satelitales trabajadas
export const TABLE_5_IMAGES = [
  { year: 1990, sensor: 'Landsat 5 (TM)', pathRow: '002/071 (L1TP)', date: '17/08/1990', thermalBand: 'Banda 6 (10.40–12.50 μm)', clouds: '0%', preprocessing: 'Calibración radiométrica + DOS1 (óptico) + Canal Único' },
  { year: 1995, sensor: 'Landsat 5 (TM)', pathRow: '002/071 (L1TP)', date: '10/08/1995', thermalBand: 'Banda 6 (10.40–12.50 μm)', clouds: '0%', preprocessing: 'Calibración radiométrica + DOS1 (óptico) + Canal Único' },
  { year: 2000, sensor: 'Landsat 7 (ETM+)', pathRow: '002/071 (L1TP)', date: '18/08/2000', thermalBand: 'Banda 6 (10.40–12.50 μm)', clouds: '0%', preprocessing: 'Calibración radiométrica + DOS1 (óptico) + Canal Único' },
  { year: 2005, sensor: 'Landsat 7 (ETM+)', pathRow: '002/071 (L1TP)', date: '21/08/2005', thermalBand: 'Banda 6 (10.40–12.50 μm)', clouds: '0%', preprocessing: 'Corrección DOS1 (óptico) + Canal Único (térmico)' },
  { year: 2010, sensor: 'Landsat 7 (ETM+)', pathRow: '002/071 (L1TP)', date: '19/08/2010', thermalBand: 'Banda 6 (10.40–12.50 μm)', clouds: '0%', preprocessing: 'Corrección DOS1 (óptico) + Canal Único (térmico)' },
  { year: 2015, sensor: 'Landsat 8 (OLI/TIRS)', pathRow: '002/071 (L1TP)', date: '18/08/2015', thermalBand: 'Banda 10 (10.60–11.19 μm)', clouds: '0%', preprocessing: 'Corrección DOS1 (óptico) + Canal Único (térmico)' },
  { year: 2020, sensor: 'Landsat 8 (OLI/TIRS)', pathRow: '002/071 (L1TP)', date: '23/08/2020', thermalBand: 'Banda 10 (10.60–11.19 μm)', clouds: '0%', preprocessing: 'Corrección DOS1 (óptico) + Canal Único (térmico)' },
  { year: 2024, sensor: 'Landsat 9 (OLI-2/TIRS-2)', pathRow: '002/071 (L1TP)', date: '15/08/2024', thermalBand: 'Banda 10 (10.60–11.19 μm)', clouds: '0%', preprocessing: 'Corrección DOS1 (óptico) + Canal Único (térmico)' },
];

// Tabla 7 & Tabla 8: SENAMHI vs TST Landsat
export const TABLE_7_8_TST = [
  { year: 1990, date: '17/08/1990', senMin: 16.20, senMax: 19.40, senMean: 17.48, lstMin: 12.54, lstMax: 18.45, lstMean: 15.50, diff: -1.98, absDiff: 1.98, mape: 11.33 },
  { year: 1995, date: '10/08/1995', senMin: 16.00, senMax: 19.80, senMean: 18.13, lstMin: 12.30, lstMax: 18.20, lstMean: 15.25, diff: -2.88, absDiff: 2.88, mape: 15.89 },
  { year: 2000, date: '18/08/2000', senMin: 15.60, senMax: 19.80, senMean: 17.82, lstMin: 12.23, lstMax: 18.16, lstMean: 15.20, diff: -2.62, absDiff: 2.62, mape: 14.70 },
  { year: 2005, date: '21/08/2005', senMin: 17.20, senMax: 20.40, senMean: 18.43, lstMin: 12.18, lstMax: 18.33, lstMean: 15.26, diff: -3.17, absDiff: 3.17, mape: 17.20 },
  { year: 2010, date: '19/08/2010', senMin: 17.60, senMax: 22.20, senMean: 19.48, lstMin: 12.36, lstMax: 18.53, lstMean: 15.45, diff: -4.03, absDiff: 4.03, mape: 20.69 },
  { year: 2015, date: '18/08/2015', senMin: 16.40, senMax: 21.40, senMean: 18.48, lstMin: 9.32, lstMax: 17.57, lstMean: 13.45, diff: -5.03, absDiff: 5.03, mape: 27.22 },
  { year: 2020, date: '23/08/2020', senMin: 15.40, senMax: 20.20, senMean: 17.52, lstMin: 13.84, lstMax: 18.32, lstMean: 16.08, diff: -1.44, absDiff: 1.44, mape: 8.22 },
  { year: 2024, date: '15/08/2024', senMin: 15.60, senMax: 20.40, senMean: 17.82, lstMin: 13.93, lstMax: 18.03, lstMean: 15.98, diff: -1.84, absDiff: 1.84, mape: 10.33 },
];

export const TST_GLOBAL_METRICS = {
  senamhiTC: '+0.06%',
  lstTC: '+0.09%',
  lstVP: '+3.10% (+0.48 °C neto)',
  bias: '-2.87 °C',
  mae: '2.87 °C',
  rmse: '3.08 °C',
  mape: '15.70%',
  pearsonR: '-0.334 (p = 0.419)',
};

// Tabla 9: Matriz de confusión TST (2024, 50 puntos)
export const TABLE_9_CONFUSION_TST = [
  { clase: 'C1 (Muy baja)', c1: 9, c2: 1, c3: 0, c4: 0, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '0.900' },
  { clase: 'C2 (Baja)', c1: 1, c2: 9, c3: 0, c4: 0, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '0.818' },
  { clase: 'C3 (Media)', c1: 0, c2: 1, c3: 9, c4: 0, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '0.900' },
  { clase: 'C4 (Alta)', c1: 0, c2: 0, c3: 1, c4: 9, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '1.000' },
  { clase: 'C5 (Muy alta)', c1: 0, c2: 0, c3: 0, c4: 0, c5: 10, total: 10, userAcc: '1.0000', prodAcc: '1.000' },
];

// Tabla 10 y Tabla 11: NDVI Cobertura vegetal (km²) 1990-2024
export const TABLE_10_NDVI_YEARS = [1990, 1995, 2000, 2005, 2010, 2015, 2020, 2024];
export const TABLE_10_11_NDVI = [
  {
    category: 'Sin vegetación / Agua / Nubes / Sombra',
    interval: '−1.0 a 0.0',
    values: [0.1827, 0.1659, 0.1907, 0.2329, 0.1805, 0.1586, 0.1028, 0.1083],
    tcAnual: '-1.53%',
    vpTotal: '-40.72%',
  },
  {
    category: 'Suelo desnudo / Urbano / Rocas',
    interval: '0.0 a 0.1',
    values: [0.8876, 0.5640, 0.9761, 0.7634, 0.8368, 0.8297, 0.8644, 0.9972],
    tcAnual: '+0.34%',
    vpTotal: '+12.35%',
  },
  {
    category: 'Escasa cobertura vegetal',
    interval: '0.1 a 0.2',
    values: [1.3744, 1.7229, 1.2806, 1.4241, 1.4391, 1.4823, 1.4839, 1.3493],
    tcAnual: '-0.05%',
    vpTotal: '-1.83%',
  },
  {
    category: 'Vegetación dispersa',
    interval: '0.2 a 0.4',
    values: [0.0984, 0.0835, 0.0751, 0.0881, 0.0744, 0.0706, 0.0835, 0.0817],
    tcAnual: '-0.55%',
    vpTotal: '-16.97%',
  },
  {
    category: 'Vegetación moderada',
    interval: '> 0.4',
    values: [0.0369, 0.0437, 0.0575, 0.0715, 0.0492, 0.0388, 0.0454, 0.0435],
    tcAnual: '+0.49%',
    vpTotal: '+17.89%',
  },
];

export const NDVI_AGGREGATE_TOTALS = {
  values: [1.5097, 1.8501, 1.4132, 1.5837, 1.5627, 1.5917, 1.6128, 1.4745],
  area1990: 1.5097,
  area2024: 1.4745,
  tcAnual: '-0.07%',
  vpTotal: '-2.33%',
  diffKm2: '-0.0352 km²',
};

// Tabla 13: Matriz de confusión NDVI (2024, 50 puntos)
export const TABLE_13_CONFUSION_NDVI = [
  { clase: 'C1 (Agua/Sin veg.)', c1: 10, c2: 0, c3: 0, c4: 0, c5: 0, total: 10, userAcc: '1.0000', prodAcc: '0.909' },
  { clase: 'C2 (Urbano/Desn.)', c1: 1, c2: 9, c3: 0, c4: 0, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '0.900' },
  { clase: 'C3 (Veg. escasa)', c1: 0, c2: 1, c3: 9, c4: 0, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '0.900' },
  { clase: 'C4 (Veg. dispersa)', c1: 0, c2: 0, c3: 1, c4: 9, c5: 0, total: 10, userAcc: '0.9000', prodAcc: '1.000' },
  { clase: 'C5 (Veg. moderada)', c1: 0, c2: 0, c3: 0, c4: 0, c5: 10, total: 10, userAcc: '1.0000', prodAcc: '1.000' },
];

// Tabla 14 & Anexo 6: Velocidad y dirección del viento (1990-2024)
export const TABLE_14_WIND = [
  { year: 1990, min: 2.40, max: 2.50, mean: 2.45, dir: 'W-NW (292.5°)', source: 'NASA POWER MERRA-2 / Ref. SENAMHI' },
  { year: 1995, min: 2.30, max: 2.50, mean: 2.40, dir: 'W-NW (290.0°)', source: 'NASA POWER MERRA-2 / Ref. SENAMHI' },
  { year: 2000, min: 2.60, max: 2.70, mean: 2.65, dir: 'W-NW (295.0°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
  { year: 2005, min: 2.50, max: 2.60, mean: 2.55, dir: 'W-NW (292.0°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
  { year: 2010, min: 2.30, max: 2.50, mean: 2.40, dir: 'W-NW (288.5°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
  { year: 2015, min: 2.40, max: 2.60, mean: 2.50, dir: 'W-NW (293.0°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
  { year: 2020, min: 2.40, max: 2.48, mean: 2.44, dir: 'W-NW (291.5°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
  { year: 2024, min: 2.40, max: 2.50, mean: 2.45, dir: 'W-NW (292.5°)', source: 'SENAMHI 112104 + NASA POWER MERRA-2' },
];

// Tabla 15: Caracterización del campo interpolado de viento
export const TABLE_15_WIND_STATS = [
  { scale: 'Serie temporal agosto (1990–2024)', n: 8, mean: '2.48', range: '2.40 – 2.65', dispersion: 'DE = 0.080 m/s', dir: 'W-NW' },
  { scale: 'Malla espacial urbana (puntos control)', n: 120, mean: '2.477', range: '2.37 – 2.60', dispersion: 'RMSE = 0.047 / MAE = 0.039 m/s', dir: 'W-NW' },
];

// Tabla 16: Shapiro-Wilk (N = 8)
export const TABLE_16_SHAPIRO = [
  { variable: 'Cobertura vegetal (km²)', stat: '0.886', df: 8, sig: '0.217', normal: true, note: 'Cumple normalidad (p ≥ 0.05)' },
  { variable: 'Temperatura superficial (°C)', stat: '0.785', df: 8, sig: '0.020', normal: false, note: 'Asimetría por mínimo de 2015 (13.45 °C)' },
  { variable: 'Velocidad del viento (m/s)', stat: '0.868', df: 8, sig: '0.146', normal: true, note: 'Cumple normalidad (p ≥ 0.05)' },
];

// Tabla 18: Correlación espacial bivariada (N = 120, corte 2024)
export const TABLE_18_CORRELATION = [
  { pair: 'Índice de Vegetación (NDVI) vs. TST (°C)', sample: '120 puntos (píxel 30 m)', pearson: '-0.934', spearman: '-0.934', r2: '0.873', pval: '< 0.001 (Alt. sig.)' },
  { pair: 'Velocidad del Viento (m/s) vs. TST (°C)', sample: '120 puntos (campo interpolado)', pearson: '-0.628', spearman: '-0.646', r2: '0.394', pval: '< 0.001 (Alt. sig.)' },
];

// Tabla 19: Modelo de Regresión Lineal Múltiple (OLS, N = 120)
export const TABLE_19_OLS = [
  { term: 'Constante (β₀)', coef: '25.19', se: '3.61', beta: '—', test: 't = 6.98', sig: '< 0.001 *', status: 'sig' },
  { term: 'Índice de Vegetación (NDVI)', coef: '-10.30', se: '0.48', beta: '-0.885', test: 't = -21.43', sig: '< 0.001 *', status: 'sig' },
  { term: 'Velocidad del Viento (m/s)', coef: '-2.86', se: '1.49', beta: '-0.079', test: 't = -1.92', sig: '0.058 (marginal)', status: 'nonsig' },
  { term: 'Ajuste Global ANOVA', coef: 'R² = 0.877', se: 'R² Aj. = 0.875', beta: 'gl = (2, 117)', test: 'F = 417.16', sig: '< 0.001 *', status: 'sig' },
  { term: 'Normalidad de Residuos', coef: 'SW W = 0.9787', se: 'JB = 5.16', beta: 'Criterio p ≥ 0.05', test: 'Cumple supuesto', sig: 'p = 0.0543', status: 'ok' },
  { term: 'Homocedasticidad y Colinealidad', coef: 'BP LM = 1.16', se: 'DW = 1.964', beta: 'VIF = 1.624', test: 'VIF < 5 / DW ≈ 2', sig: 'p = 0.5603 (Homoc.)', status: 'ok' },
];

export const HYPOTHESES_RESULTS = [
  {
    code: 'HE1',
    title: 'Evolución Temporal de la TST (1990–2024)',
    test: 'Mann-Kendall & Pendiente de Sen (N = 8)',
    metrics: 'S = 6.0 · Z = 0.619 · p = 0.536 (> 0.05) · Q = +0.0135 °C/año',
    decision: 'No se rechaza H₀',
    accepted: false,
    summary:
      'Descriptivamente la TST media subió +0.48 °C (15.50 a 15.98 °C; +3.10%), pero con N = 8 cortes y el mínimo de agosto 2015 (13.45 °C) no existe tendencia estadísticamente significativa al 5%.',
    plainExplanation:
      'En palabras simples: aunque en 2024 el suelo estuvo casi medio grado más caliente que en 1990, hubo años fríos en el camino (sobre todo 2015 con 13.45 °C). Por eso, la estadística indica que esa subida puede deberse a variaciones naturales del clima y no a una tendencia continua confirmada.',
  },
  {
    code: 'HE2',
    title: 'Cobertura Vegetal (NDVI) vs. TST (Corte 2024)',
    test: 'Correlación Bivariada & OLS parcial (N = 120)',
    metrics: 'Pearson r = -0.934 · Spearman ρ = -0.934 · R² = 0.873 · p < 0.001',
    decision: 'Se rechaza H₀ (Aceptada)',
    accepted: true,
    summary:
      'Asociación espacial inversa muy fuerte y altamente significativa en el corte 2024: a mayor vigor vegetal (NDVI), menor temperatura superficial.',
    plainExplanation:
      'En palabras simples: es una relación inversa casi perfecta. En las zonas de Huancané con más pastos, árboles o cultivos, el suelo está claramente más fresco; en cambio, donde hay cemento, asfalto o tierra seca, la temperatura sube.',
  },
  {
    code: 'HE3',
    title: 'Velocidad del Viento Interpolada vs. TST (Corte 2024)',
    test: 'Pearson bivariado vs. prueba t parcial OLS (N = 120)',
    metrics: 'Bivariado r = -0.628 (p < 0.001) · Parcial OLS B = -2.86 (t = -1.92, p = 0.058)',
    decision: 'Efecto parcial no significativo',
    accepted: false,
    summary:
      'Aunque muestra correlación bivariada inversa moderada-alta, al controlar el NDVI en el modelo conjunto no alcanza significancia parcial al 5% (p = 0.058 > 0.05) por colinealidad (VIF = 1.624) y suavizamiento interpolado.',
    plainExplanation:
      'En palabras simples: si miramos el viento por separado parece enfriar bastante la ciudad, pero cuando lo analizamos junto con la vegetación, el efecto propio del viento queda justo en el límite (p = 0.058) y no se puede asegurar que enfríe por sí solo de forma independiente.',
  },
  {
    code: 'HG',
    title: 'Capacidad Explicativa Conjunta (Modelo OLS 2024)',
    test: 'ANOVA F Global y pruebas t parciales (N = 120)',
    metrics: 'R² = 0.877 · R² aj. = 0.875 · F(2, 117) = 417.16 · p < 0.001',
    decision: 'Ajuste global significativo (solo NDVI significativo individualmente)',
    accepted: true,
    summary:
      'El modelo conjunto explica el 87.7% de la variabilidad espacial de TST en 2024 (evidencia exploratoria circunscrita al corte 2024 por ausencia de I de Moran sobre residuos).',
    plainExplanation:
      'En palabras simples: combinar vegetación y viento permite explicar casi el 88% de por qué unas zonas de Huancané son más calientes que otras en 2024. Sin embargo, el factor decisivo que realmente marca la diferencia es la presencia de vegetación.',
  },
];

export const PLAIN_STATS_GUIDE = [
  {
    title: '¿Qué significa la prueba de Shapiro-Wilk?',
    badge: 'Normalidad de los datos',
    text: 'Comprueba si los datos siguen una curva normal y equilibrada. La vegetación (p = 0.217) y el viento (p = 0.146) sí tuvieron un comportamiento regular, pero la temperatura (p = 0.020) tuvo un año atípico muy frío en 2015 (13.45 °C), por lo que se usó una prueba especial más cautelosa (Mann-Kendall).',
  },
  {
    title: '¿Qué significa el Índice Kappa (0.90 y 0.925)?',
    badge: 'Exactitud de los mapas',
    text: 'Mide qué tanto coinciden los mapas hechos con satélite frente a la realidad observada en 50 puntos de la ciudad. Obtener 0.9000 (92% de aciertos en temperatura) y 0.9250 (94% en vegetación) significa una concordancia casi perfecta.',
  },
  {
    title: '¿Por qué hay -2.87 °C de diferencia con SENAMHI?',
    badge: 'Contraste referencial',
    text: 'No es un error del satélite: el satélite Landsat mide la temperatura directa del suelo a las 10:15 de la mañana (cuando el suelo altoandino recién se está calentando), mientras que la estación SENAMHI mide la temperatura del aire promedio en caseta durante todo el día.',
  },
  {
    title: '¿Qué indica la ecuación de regresión (R² = 0.877)?',
    badge: 'Predicción espacial 2024',
    text: 'Por cada 0.10 puntos que aumenta el verdor de la vegetación (NDVI), la temperatura del suelo baja aproximadamente 1.03 °C. El modelo explica el 87.7% de las diferencias de temperatura dentro de la ciudad en 2024.',
  },
];

export const CONCLUSIONS = [
  {
    num: 'PRIMERA',
    label: 'Objetivo General — Modelamiento Espacial 2024',
    text: 'En el corte espacial consolidado de 2024 (N = 120 puntos), el modelo lineal múltiple conjunto (NDVI y viento) explica el 87.7% de la variabilidad espacial de la TST (R² = 0.877, R² ajustado = 0.875, F(2, 117) = 417.16, p < 0.001). Bajo criterio inferencial estricto, solo el NDVI resultó predictor parcial significativo al 5% (B = -10.30, t = -21.43, p < 0.001), mientras la velocidad del viento interpolada no alcanzó significancia parcial (B = -2.86, t = -1.92, p = 0.058 > 0.05). Por falta de coordenadas X–Y individuales para calcular I de Moran en el archivo tabular final, estas estimaciones revisten carácter exploratorio.',
  },
  {
    num: 'SEGUNDA',
    label: 'Objetivo Específico 1 — Evolución de TST (1990–2024)',
    text: 'La TST media urbana mostró una trayectoria fluctuante: varió de 15.50 °C (1990) a 15.45 °C (2010), registró un mínimo climático en agosto de 2015 (13.45 °C) y ascendió en 2020 (16.08 °C) y 2024 (15.98 °C), reflejando un incremento descriptivo neto de +0.48 °C (+0.09% anual; +3.10% acumulado). Sin embargo, Mann-Kendall (S = 6.0, Z = 0.619, p = 0.536 > 0.05) y Pendiente de Sen (+0.0135 °C/año) demuestran ausencia de tendencia creciente estadísticamente significativa. El contraste referencial frente a SENAMHI arrojó Bias = -2.87 °C, MAE = 2.87 °C, RMSE = 3.08 °C y MAPE = 15.70%, con precisión temática de 92.00% (Kappa = 0.9000).',
  },
  {
    num: 'TERCERA',
    label: 'Objetivo Específico 2 — Influencia de la Cobertura Vegetal',
    text: 'En el corte espacial 2024 (N = 120), el NDVI mantiene una asociación inversa muy fuerte y significativa con la TST (Pearson r = -0.934, Spearman ρ = -0.934, p < 0.001, R² = 0.873). En la evolución multitemporal descriptiva (1990–2024), la vegetación agregada disminuyó en -2.33% (1.5097 a 1.4745 km²; TC anual = -0.07%) frente al aumento de +12.35% en suelo desnudo/urbano/rocas (+0.1096 km²). La verificación temática independiente en 2024 logró 94.00% de exactitud (Kappa = 0.9250).',
  },
  {
    num: 'CUARTA',
    label: 'Objetivo Específico 3 — Influencia del Viento',
    text: 'En el plano multitemporal (agosto 1990–2024), la velocidad media del viento osciló entre 2.40 y 2.65 m/s (media = 2.48 m/s; rumbo predominante W-NW), con variación neta nula entre extremos (2.45 m/s en 1990 y 2024; 0.00%) y -7.55% respecto al pico de 2000. La dispersión interna del campo interpolado de 2024 fue baja (RMSE = 0.047 m/s, MAE = 0.039 m/s). En el corte 2024, aunque el viento mostró correlación bivariada inversa (r = -0.628, p < 0.001), al controlar el NDVI su efecto parcial no fue significativo (p = 0.058 > 0.05).',
  },
];

export const RECOMMENDATIONS = [
  'Emplear imágenes satelitales con mínima o nula presencia de nubosidad (0%) y calidad geométrica Tier 1 para evitar distorsiones radiométricas entre bandas térmicas y multiespectrales.',
  'Desarrollar análisis multitemporales utilizando múltiples sensores satelitales (Landsat 8/9, Sentinel-3 SLSTR, MODIS o ASTER) para comparar la consistencia de estimaciones térmicas y reducir sesgos de resolución.',
  'Contrastar la TST mediante algoritmos térmicos multibanda, la Ecuación de Transferencia Radiativa (ETR) con perfiles atmosféricos locales o aprendizaje automático frente al algoritmo de Canal Único (Mono-Window).',
  'Complementar futuras mediciones satelitales con estaciones meteorológicas automáticas distribuidas en sectores urbanos y campañas in situ con radiómetros portátiles o cámaras termográficas en UAV/drones en horarios síncronos al paso Landsat (~10:15 h).',
  'Incorporar pruebas de autocorrelación espacial sobre residuos (índice I de Moran global/local y modelos GWR con georreferenciación individual), extender la serie a época húmeda/transición e integrar variables de albedo e impermeabilidad (NDBI).',
];

// Catálogo de figuras extraídas del DOCX (mapeo exacto)
export const FIGURES: ThesisFigure[] = [
  { id: 'fig4', number: 'Figura 4', title: 'Mapa de ubicación de la zona en estudio (Huancané, Puno)', note: 'Coordenadas geográficas 15°12\'04.04" S, 69°45\'39.55" O; área urbana 2.58 km².', src: '/assets/figures/image5.png', category: 'ubicacion' },
  { id: 'fig5', number: 'Figura 5', title: 'Imagen satelital con corrección radiométrica (a: sin corrección; b: con corrección)', note: 'Calibración radiométrica en QGIS/SCP.', src: '/assets/figures/image7.png', category: 'metodologia' },
  { id: 'fig6', number: 'Figura 6', title: 'Imagen satelital con corrección atmosférica DOS1', note: 'a) Sin corrección atmosférica; b) Con corrección atmosférica.', src: '/assets/figures/image8.png', category: 'metodologia' },
  { id: 'fig7', number: 'Figura 7', title: 'Organigrama de procesos para la determinación de la temperatura superficial', note: 'Flujo metodológico de calibración radiométrica, emisividad y Canal Único.', src: '/assets/figures/image9.png', category: 'metodologia' },
  { id: 'fig8', number: 'Figura 8', title: 'Organigrama de procesos para la influencia de la cobertura vegetal (NDVI)', note: 'Cálculo de NDVI y reclasificación en 5 intervalos.', src: '/assets/figures/image10.png', category: 'metodologia' },
  { id: 'fig9', number: 'Figura 9', title: 'Organigrama de procesos para la influencia de la velocidad del viento', note: 'Integración SENAMHI 112104 + NASA POWER MERRA-2.', src: '/assets/figures/image11.png', category: 'metodologia' },
  { id: 'fig10', number: 'Figura 10', title: 'Organigrama general de procesos de la metodología', note: 'Síntesis integral del diseño metodológico (1990–2024).', src: '/assets/figures/image12.png', category: 'metodologia' },
  { id: 'fig11', number: 'Figura 11', title: 'Temperatura Superficial Terrestre (TST) de Huancané (1990 – 1995)', note: 'Landsat 5 TM (agosto 1990 y agosto 1995). Datum WGS 84, UTM Zona 19 Sur.', src: '/assets/figures/image13.png', category: 'tst' },
  { id: 'fig12', number: 'Figura 12', title: 'Temperatura Superficial Terrestre (TST) de Huancané (2000 – 2005)', note: 'Landsat 7 ETM+ (agosto 2000 y agosto 2005). Datum WGS 84, UTM Zona 19 Sur.', src: '/assets/figures/image14.png', category: 'tst' },
  { id: 'fig13', number: 'Figura 13', title: 'TST mínima y máxima de Huancané (1990 – 2005)', note: 'Comparación de extremos térmicos quinquenales.', src: '/assets/figures/image15.png', category: 'tst' },
  { id: 'fig14', number: 'Figura 14', title: 'Temperatura Superficial Terrestre (TST) de Huancané (2010 – 2015)', note: 'Landsat 7 ETM+ y Landsat 8 OLI/TIRS (agosto 2010 y agosto 2015).', src: '/assets/figures/image16.png', category: 'tst' },
  { id: 'fig15', number: 'Figura 15', title: 'Temperatura Superficial Terrestre (TST) de Huancané (2020 – 2024)', note: 'Landsat 8 OLI/TIRS y Landsat 9 OLI-2/TIRS-2 (2020 y 2024).', src: '/assets/figures/image17.png', category: 'tst' },
  { id: 'fig16', number: 'Figura 16', title: 'TST mínima y máxima de Huancané (2010 – 2024)', note: 'Comparación de extremos térmicos incluyendo anomalía fría 2015.', src: '/assets/figures/image18.png', category: 'tst' },
  { id: 'fig17', number: 'Figura 17', title: 'Temperatura superficial promedio de Huancané (1990 – 2024)', note: 'Serie quinquenal TST media Landsat (Canal Único) y tendencia Mann-Kendall (p = 0.536).', src: '/assets/figures/image19.png', category: 'tst' },
  { id: 'fig18', number: 'Figura 18', title: 'Recta de concordancia 1:1 y comparación referencial TST vs. SENAMHI', note: 'Contraste inter-fuente en Python 3 (RMSE = 3.08 °C, Bias = -2.87 °C).', src: '/assets/figures/image20.png', category: 'tst' },
  { id: 'fig19', number: 'Figura 19', title: 'Índice de Vegetación de Diferencia Normalizada (NDVI) (1990 – 1995)', note: 'Reclasificación espectral en 5 intervalos sobre Landsat 5 TM (30 m).', src: '/assets/figures/image21.png', category: 'ndvi' },
  { id: 'fig20', number: 'Figura 20', title: 'Índice de Vegetación de Diferencia Normalizada (NDVI) (2000 – 2005)', note: 'Reclasificación espectral en 5 intervalos sobre Landsat 7 ETM+ (30 m).', src: '/assets/figures/image22.png', category: 'ndvi' },
  { id: 'fig21', number: 'Figura 21', title: 'Índice de Vegetación de Diferencia Normalizada (NDVI) (2010 – 2015)', note: 'Landsat 7 ETM+ y Landsat 8 OLI/TIRS (30 m).', src: '/assets/figures/image23.png', category: 'ndvi' },
  { id: 'fig22', number: 'Figura 22', title: 'Índice de Vegetación de Diferencia Normalizada (NDVI) (2020 – 2024)', note: 'Landsat 8 y Landsat 9 (30 m).', src: '/assets/figures/image24.png', category: 'ndvi' },
  { id: 'fig23', number: 'Figura 23', title: 'Velocidad y dirección del viento — Año 1990', note: 'Rango 2.40–2.50 m/s; rumbo predominante W-NW.', src: '/assets/figures/image25.png', category: 'viento' },
  { id: 'fig24', number: 'Figura 24', title: 'Velocidad y dirección del viento — Año 1995', note: 'Rango 2.30–2.50 m/s; rumbo predominante W-NW.', src: '/assets/figures/image26.png', category: 'viento' },
  { id: 'fig25', number: 'Figura 25', title: 'Velocidad y dirección del viento — Año 2000', note: 'Rango 2.60–2.70 m/s (pico quinquenal); rumbo W-NW.', src: '/assets/figures/image27.png', category: 'viento' },
  { id: 'fig26', number: 'Figura 26', title: 'Velocidad y dirección del viento — Año 2005', note: 'Rango 2.50–2.60 m/s; rumbo predominante W-NW.', src: '/assets/figures/image28.png', category: 'viento' },
  { id: 'fig27', number: 'Figura 27', title: 'Velocidad y dirección del viento — Año 2010', note: 'Rango 2.30–2.50 m/s; rumbo predominante W-NW.', src: '/assets/figures/image29.png', category: 'viento' },
  { id: 'fig28', number: 'Figura 28', title: 'Velocidad y dirección del viento — Año 2015', note: 'Rango 2.40–2.60 m/s; rumbo predominante W-NW.', src: '/assets/figures/image30.png', category: 'viento' },
  { id: 'fig29', number: 'Figura 29', title: 'Velocidad y dirección del viento — Año 2020', note: 'Rango 2.40–2.48 m/s; rumbo predominante W-NW.', src: '/assets/figures/image31.png', category: 'viento' },
  { id: 'fig30', number: 'Figura 30', title: 'Velocidad y dirección del viento — Año 2024', note: 'Rango 2.40–2.50 m/s; rumbo predominante W-NW.', src: '/assets/figures/image32.png', category: 'viento' },
  { id: 'fig31', number: 'Figura 31', title: 'Evolución temporal conjunta de TST, Cobertura Vegetal y Viento (1990–2024)', note: 'Gráfico multitemporal de doble eje Y.', src: '/assets/figures/image33.png', category: 'estadistica' },
  { id: 'fig32', number: 'Figura 32', title: 'Zonificación prioritaria de forestación y corredores de ventilación urbana', note: 'Integración de TST (> 16.0 °C), déficit de NDVI y corredores eólicos W-NW.', src: '/assets/figures/image34.png', category: 'viento' },
  { id: 'fig33', number: 'Figura 33', title: 'Diagramas de dispersión bivariada y rectas de regresión (N = 120 puntos)', note: '(a) NDVI vs. TST (r = -0.934); (b) Viento vs. TST (r = -0.628).', src: '/assets/figures/image35.png', category: 'estadistica' },
  { id: 'anexo2a', number: 'Anexo 2a', title: 'Reporte de validación continua y métricas de error de TST', note: 'RMSE = 3.0848 °C, MAE = 2.8738 °C, Bias = -2.8738 °C, MAPE = 15.70%.', src: '/assets/figures/image36.png', category: 'anexos' },
  { id: 'anexo2b', number: 'Anexo 2b', title: 'Validación temática — Estratificación térmica (50 puntos)', note: 'Precisión Global = 92.00%; Índice Kappa = 0.9000.', src: '/assets/figures/image37.png', category: 'anexos' },
  { id: 'anexo3', number: 'Anexo 3', title: 'Matriz de confusión e índice Kappa de cobertura vegetal (NDVI)', note: 'Precisión Global = 94.00%; Índice Kappa = 0.9250.', src: '/assets/figures/image38.png', category: 'anexos' },
  { id: 'anexo5', number: 'Anexo 5', title: 'Dispersión interna y rosa de vientos frente a estación SENAMHI', note: 'Serie 1990–2024 y malla de 120 puntos (RMSE = 0.047 m/s, MAE = 0.039 m/s).', src: '/assets/figures/image39.png', category: 'anexos' },
];
