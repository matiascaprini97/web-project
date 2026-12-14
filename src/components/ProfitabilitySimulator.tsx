"use client";

import { useMemo, useState } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ReferenceLine,
} from "recharts";
import { MessageCircle, RotateCcw, AlertTriangle } from "lucide-react";
import {
    calculateSimulator,
    SimulatorInput,
} from "../lib/calculator"
import {
    CountryCode,
    MOCK_COUNTRIES,
    MOCK_SITE_CONFIG,
} from "../lib/mock-data";

interface ProfitabilitySimulatorProps {
    whatsappNumber?: string;
}

export function ProfitabilitySimulator({
    whatsappNumber = MOCK_SITE_CONFIG.whatsappNumber,
}: ProfitabilitySimulatorProps) {
    const [country, setCountry] = useState<CountryCode>(
        MOCK_SITE_CONFIG.defaultCountry
    );
    const [useLocalCurrency, setUseLocalCurrency] = useState<boolean>(
        MOCK_COUNTRIES[MOCK_SITE_CONFIG.defaultCountry].useLocalCurrency
    );
    const [inputs, setInputs] = useState<SimulatorInput>(
        MOCK_COUNTRIES[MOCK_SITE_CONFIG.defaultCountry].simulatorDefaults
    );

    const activeCountry = MOCK_COUNTRIES[country];

    const currencyLabel = useLocalCurrency
        ? `${activeCountry.currencySymbol} (${activeCountry.currencyCode})`
        : "USD (US$)";

    const currencyPrefix = useLocalCurrency
        ? `${activeCountry.currencySymbol} `
        : "US$ ";

    const result = useMemo(() => calculateSimulator(inputs), [inputs]);

    const monthlyAttendancePerEquipment = useMemo(() => {
        if (inputs.reformersCount <= 0) return 0;
        return Number(
            (result.monthlyAttendance / inputs.reformersCount).toFixed(0)
        );
    }, [result.monthlyAttendance, inputs.reformersCount]);

    function handleCountryChange(nextCountry: CountryCode) {
        setCountry(nextCountry);
        const nextConfig = MOCK_COUNTRIES[nextCountry];
        setUseLocalCurrency(nextConfig.useLocalCurrency);
        setInputs({ ...nextConfig.simulatorDefaults });
    }

    function updateField<K extends keyof SimulatorInput>(
        key: K,
        rawValue: number,
        max?: number
    ) {
        const safeValue = Number.isNaN(rawValue)
            ? 0
            : Math.max(0, typeof max === "number" ? Math.min(max, rawValue) : rawValue);

        setInputs((prev) => ({
            ...prev,
            [key]: safeValue,
        }));
    }

    function handleReset() {
        setInputs({ ...activeCountry.simulatorDefaults });
    }

    function formatMoney(amount: number) {
        return `${currencyPrefix}${amount.toLocaleString("es-AR", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2,
        })}`;
    }

    function buildWhatsAppUrl() {
        const recoveryText = result.hasPayback
            ? `${result.paybackMonths} meses`
            : "Sin recuperación en este escenario";

        const lines = [
            `Hola! Simulé mi estudio en *${MOCK_SITE_CONFIG.brandName}* (${activeCountry.countryName}):`,
            `• Reformers: ${inputs.reformersCount} (${formatMoney(inputs.reformerUnitPrice)} c/u)`,
            `• Inversión estimada: ${formatMoney(result.investmentAmount)}`,
            `• Precio por clase: ${formatMoney(inputs.classPrice)}`,
            `• Turnos/día: ${inputs.dailyShifts} | Ocupación: ${inputs.occupancyPct}% | Días/mes: ${inputs.workDaysPerMonth}`,
            `• Gastos operativos: ${inputs.operatingExpensesPct}%`,
            `• Asistencias mensuales: ${result.monthlyAttendance}`,
            `• Facturación mensual: ${formatMoney(result.monthlyRevenue)}`,
            `• Resultado operativo mensual: ${formatMoney(result.monthlyOperatingResult)}`,
            `• Recuperación estimada: ${recoveryText}`,
            `Quisiera solicitar una propuesta comercial.`,
        ];

        const text = encodeURIComponent(lines.join("\n"));
        return `https://wa.me/${whatsappNumber}?text=${text}`;
    }

    return (
        <section
            id="simulador"
            className="w-full max-w-6xl mx-auto py-12 px-4 sm:px-6 lg:px-8"
        >
            {/* Encabezado */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500 font-semibold mb-1">
                        {MOCK_SITE_CONFIG.brandName} — Proyectá tu negocio
                    </p>
                    <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-900">
                        Tu próximo estudio comienza acá.
                    </h2>
                    <p className="text-neutral-600 mt-2">
                        Calculá tu inversión y proyectá tus ingresos. Configurá tu estudio y
                        ajustá los valores en tiempo real.
                    </p>
                </div>

                {/* Selector de País + Moneda + Reset */}
                <div className="flex flex-wrap items-center gap-2">
                    {(["AR", "PE", "CO"] as CountryCode[]).map((code) => (
                        <button
                            key={code}
                            type="button"
                            onClick={() => handleCountryChange(code)}
                            className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition ${country === code
                                ? "bg-neutral-900 text-white border-neutral-900"
                                : "bg-white text-neutral-700 border-neutral-300 hover:bg-neutral-100"
                                }`}
                        >
                            {MOCK_COUNTRIES[code].countryName}
                        </button>
                    ))}

                    <button
                        type="button"
                        onClick={() => setUseLocalCurrency((v) => !v)}
                        className="px-3 py-1.5 rounded-lg text-sm font-medium border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-100 transition"
                        title="Alternar entre moneda local configurada y USD"
                    >
                        Moneda: {currencyLabel}
                    </button>

                    <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border border-neutral-200 bg-neutral-50 text-neutral-600 hover:bg-neutral-100 transition"
                    >
                        <RotateCcw className="w-4 h-4" />
                        Restablecer
                    </button>
                </div>
            </div>

            {/* Layout en 2 columnas */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Columna izquierda: Controles */}
                <div className="lg:col-span-6 bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm space-y-6">
                    <div className="border-b border-neutral-100 pb-3">
                        <h3 className="text-lg font-semibold text-neutral-900">
                            Configurá tu estudio
                        </h3>
                        <p className="text-xs text-neutral-500 mt-0.5">
                            Deslizá para ajustar los valores o ingresá el número exacto.
                        </p>
                    </div>

                    <ControlRow
                        label="Cantidad de reformers"
                        value={inputs.reformersCount}
                        min={0}
                        max={30}
                        step={1}
                        onChange={(v) => updateField("reformersCount", v, 200)}
                    />

                    <ControlRow
                        label={`Precio por reformer (${currencyLabel})`}
                        value={inputs.reformerUnitPrice}
                        min={0}
                        max={10000}
                        step={50}
                        onChange={(v) => updateField("reformerUnitPrice", v)}
                    />

                    <ControlRow
                        label={`Precio por clase (${currencyLabel})`}
                        value={inputs.classPrice}
                        min={0}
                        max={200}
                        step={1}
                        onChange={(v) => updateField("classPrice", v)}
                    />

                    <ControlRow
                        label="Turnos diarios"
                        value={inputs.dailyShifts}
                        min={0}
                        max={16}
                        step={1}
                        onChange={(v) => updateField("dailyShifts", v, 50)}
                    />

                    <ControlRow
                        label="Ocupación promedio (%)"
                        value={inputs.occupancyPct}
                        min={0}
                        max={100}
                        step={5}
                        suffix="%"
                        onChange={(v) => updateField("occupancyPct", v, 100)}
                    />

                    <ControlRow
                        label="Días al mes"
                        value={inputs.workDaysPerMonth}
                        min={0}
                        max={31}
                        step={1}
                        onChange={(v) => updateField("workDaysPerMonth", v, 31)}
                    />

                    <ControlRow
                        label="Gastos operativos (%)"
                        value={inputs.operatingExpensesPct}
                        min={0}
                        max={95}
                        step={5}
                        suffix="%"
                        onChange={(v) => updateField("operatingExpensesPct", v, 100)}
                    />
                </div>

                {/* Columna derecha: Resultados y Gráfico */}
                <div className="lg:col-span-6 space-y-6">
                    <div className="bg-neutral-950 text-white rounded-2xl p-6 shadow-sm space-y-6">
                        <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                            <div>
                                <h3 className="text-lg font-semibold">Tu negocio en números</h3>
                                <p className="text-xs text-neutral-400">
                                    Resultados actualizados al instante • Valores en {currencyLabel}
                                </p>
                            </div>
                            <span className="text-xs px-2.5 py-1 rounded-full bg-neutral-800 text-neutral-200">
                                {activeCountry.countryName}
                            </span>
                        </div>

                        {/* Métricas principales */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <MetricCard
                                label="Inversión en equipos"
                                value={formatMoney(result.investmentAmount)}
                                sublabel={`${inputs.reformersCount} equipos × ${formatMoney(inputs.reformerUnitPrice)}`}
                            />
                            <MetricCard
                                label="Facturación mensual"
                                value={formatMoney(result.monthlyRevenue)}
                                sublabel={`${result.monthlyAttendance} asistencias × ${formatMoney(inputs.classPrice)}`}
                            />
                            <MetricCard
                                label="Resultado operativo mensual"
                                value={formatMoney(result.monthlyOperatingResult)}
                                sublabel={`Tras ${inputs.operatingExpensesPct}% de gastos operativos`}
                                highlightPositive={result.monthlyOperatingResult > 0}
                            />
                            <MetricCard
                                label="Recuperación del equipamiento"
                                value={
                                    result.hasPayback
                                        ? `${result.paybackMonths} meses`
                                        : "Sin recuperación en este escenario"
                                }
                                sublabel={
                                    result.hasPayback
                                        ? `Ocupación ${inputs.occupancyPct}% • ${monthlyAttendancePerEquipment} asistencias/equipo`
                                        : "Ajustá precio, ocupación o gastos para evaluar retorno"
                                }
                                isWarning={!result.hasPayback}
                            />
                        </div>

                        {/* Aviso cuando no hay recuperación */}
                        {!result.hasPayback && (
                            <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-amber-950/60 border border-amber-800/70 text-amber-200 text-xs">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                                <span>
                                    Sin recuperación en este escenario: el resultado operativo
                                    mensual es cero o negativo con los parámetros actuales.
                                </span>
                            </div>
                        )}

                        {/* Gráfico de recuperación acumulada a 12 meses */}
                        <div className="pt-2">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-medium text-neutral-200">
                                    Recuperación acumulada a 12 meses ({currencyLabel})
                                </p>
                                <span className="text-xs text-neutral-400">
                                    Meta: {formatMoney(result.investmentAmount)}
                                </span>
                            </div>

                            <div className="h-56 w-full bg-neutral-900/70 rounded-xl p-3 border border-neutral-800">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={result.projection12Months}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#262626" />
                                        <XAxis
                                            dataKey="label"
                                            tick={{ fill: "#a3a3a3", fontSize: 11 }}
                                            interval={2}
                                        />
                                        <YAxis
                                            tick={{ fill: "#a3a3a3", fontSize: 11 }}
                                            width={70}
                                        />
                                        <Tooltip
                                            contentStyle={{
                                                backgroundColor: "#171717",
                                                borderColor: "#404040",
                                                borderRadius: "10px",
                                                color: "#fff",
                                                fontSize: "12px",
                                            }}
                                        />
                                        <ReferenceLine
                                            y={result.investmentAmount}
                                            stroke="#f59e0b"
                                            strokeDasharray="4 4"
                                        />
                                        <Area
                                            type="monotone"
                                            dataKey="cumulativeOperatingResult"
                                            name="Resultado acumulado"
                                            stroke="#38bdf8"
                                            fill="#0284c7"
                                            fillOpacity={0.25}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Botón de WhatsApp */}
                        <a
                            href={buildWhatsAppUrl()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-semibold transition"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Solicitar una propuesta comercial por WhatsApp
                        </a>
                    </div>

                    {/* Disclaimer legal */}
                    <p className="text-xs text-neutral-500 leading-relaxed px-1">
                        {MOCK_SITE_CONFIG.disclaimerText}
                    </p>
                </div>
            </div>
        </section>
    );
}

interface ControlRowProps {
    label: string;
    value: number;
    min: number;
    max: number;
    step: number;
    suffix?: string;
    onChange: (value: number) => void;
}

function ControlRow({
    label,
    value,
    min,
    max,
    step,
    suffix = "",
    onChange,
}: ControlRowProps) {
    const sliderValue = Math.min(max, Math.max(min, value));

    return (
        <div className="space-y-2">
            <div className="flex items-center justify-between gap-4">
                <label className="text-sm font-medium text-neutral-800">
                    {label}
                </label>
                <div className="flex items-center gap-1.5">
                    <input
                        type="number"
                        min={0}
                        step={step}
                        value={value}
                        onChange={(e) => onChange(parseFloat(e.target.value))}
                        className="w-24 px-2.5 py-1 text-right text-sm font-semibold border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                    />
                    {suffix && (
                        <span className="text-sm font-medium text-neutral-500">
                            {suffix}
                        </span>
                    )}
                </div>
            </div>

            <input
                type="range"
                min={min}
                max={max}
                step={step}
                value={sliderValue}
                onChange={(e) => onChange(parseFloat(e.target.value))}
                className="w-full accent-neutral-900 cursor-pointer"
            />
        </div>
    );
}

interface MetricCardProps {
    label: string;
    value: string;
    sublabel: string;
    highlightPositive?: boolean;
    isWarning?: boolean;
}

function MetricCard({
    label,
    value,
    sublabel,
    highlightPositive,
    isWarning,
}: MetricCardProps) {
    return (
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-xl p-4">
            <p className="text-xs text-neutral-400">{label}</p>
            <p
                className={`text-xl font-bold mt-1 ${isWarning
                    ? "text-amber-400"
                    : highlightPositive
                        ? "text-emerald-400"
                        : "text-white"
                    }`}
            >
                {value}
            </p>
            <p className="text-[11px] text-neutral-400 mt-1">{sublabel}</p>
        </div>
    );
}