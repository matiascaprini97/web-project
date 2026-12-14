export interface SimulatorInput {
    reformersCount: number;     // Cantidad de reformers
    reformerUnitPrice: number;  // Precio por reformer
    classPrice: number;         // Precio por clase
    dailyShifts: number;        // Turnos diarios
    occupancyPct: number;       // Ocupación promedio (0 - 100)
    workDaysPerMonth: number;   // Días al mes
    operatingExpensesPct: number; // Gastos operativos (0 - 100)
}

export interface MonthlyProjectionPoint {
    month: number;
    label: string;
    cumulativeOperatingResult: number;
    investmentTarget: number;
}

export interface SimulatorResult {
    investmentAmount: number;
    monthlyAttendance: number;
    monthlyRevenue: number;
    monthlyOperatingResult: number;
    paybackMonths: number | null; // null cuando no hay recuperación
    hasPayback: boolean;
    projection12Months: MonthlyProjectionPoint[];
}

export const DEFAULT_SIMULATOR_INPUT: SimulatorInput = {
    reformersCount: 6,
    reformerUnitPrice: 2800,
    classPrice: 15,
    dailyShifts: 6,
    occupancyPct: 50,
    workDaysPerMonth: 26,
    operatingExpensesPct: 50,
};

function sanitizeNonNegative(value: number, max?: number): number {
    if (!Number.isFinite(value) || value < 0) return 0;
    if (typeof max === "number" && value > max) return max;
    return value;
}

export function calculateSimulator(rawInput: SimulatorInput): SimulatorResult {
    const reformersCount = Math.floor(sanitizeNonNegative(rawInput.reformersCount, 200));
    const reformerUnitPrice = sanitizeNonNegative(rawInput.reformerUnitPrice);
    const classPrice = sanitizeNonNegative(rawInput.classPrice);
    const dailyShifts = Math.floor(sanitizeNonNegative(rawInput.dailyShifts, 50));
    const occupancyPct = sanitizeNonNegative(rawInput.occupancyPct, 100);
    const workDaysPerMonth = Math.floor(sanitizeNonNegative(rawInput.workDaysPerMonth, 31));
    const operatingExpensesPct = sanitizeNonNegative(rawInput.operatingExpensesPct, 100);

    // Inversión en equipos = Cantidad x precio unitario
    const investmentAmount = reformersCount * reformerUnitPrice;

    // Asistencias mensuales = Cantidad x turnos/día x días x ocupación / 100
    const monthlyAttendance =
        reformersCount * dailyShifts * workDaysPerMonth * (occupancyPct / 100);

    // Facturación mensual = Asistencias x precio por clase
    const monthlyRevenue = monthlyAttendance * classPrice;

    // Resultado operativo mensual = Facturación x (1 - gastos / 100)
    const monthlyOperatingResult =
        monthlyRevenue * (1 - operatingExpensesPct / 100);

    // Recuperación en meses = Inversión / resultado operativo mensual
    const hasPayback = monthlyOperatingResult > 0 && investmentAmount > 0;
    const paybackMonths = hasPayback
        ? investmentAmount / monthlyOperatingResult
        : null;

    // Proyección acumulada a 12 meses
    const projection12Months: MonthlyProjectionPoint[] = Array.from(
        { length: 13 },
        (_, month) => ({
            month,
            label: month === 0 ? "Inicio" : `Mes ${month}`,
            cumulativeOperatingResult: Number((monthlyOperatingResult * month).toFixed(2)),
            investmentTarget: Number(investmentAmount.toFixed(2)),
        })
    );

    return {
        investmentAmount: Number(investmentAmount.toFixed(2)),
        monthlyAttendance: Number(monthlyAttendance.toFixed(1)),
        monthlyRevenue: Number(monthlyRevenue.toFixed(2)),
        monthlyOperatingResult: Number(monthlyOperatingResult.toFixed(2)),
        paybackMonths: paybackMonths !== null ? Number(paybackMonths.toFixed(1)) : null,
        hasPayback,
        projection12Months,
    };
}