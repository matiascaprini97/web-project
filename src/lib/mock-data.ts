import { SimulatorInput } from "./calculator";

export type CountryCode = "AR" | "PE" | "CO";
export type CatalogCategory = "REFORMER" | "EQUIPMENT" | "PLAN";
export type VideoCategory = "FREE_CLASS" | "EQUIPMENT_GUIDE" | "BRAND";

export interface CountryConfig {
    countryCode: CountryCode;
    countryName: string;
    currencyCode: string;
    currencySymbol: string;
    useLocalCurrency: boolean;
    simulatorDefaults: SimulatorInput;
}

export interface CatalogItemMock {
    id: string;
    slug: string;
    title: string;
    category: CatalogCategory;
    description: string;
    specs: string[];
    priceRef: number | null;
    priceCurrency: "USD" | "LOCAL";
    isFeatured: boolean;
    sortOrder: number;
}

export interface VideoItemMock {
    id: string;
    title: string;
    description: string;
    category: VideoCategory;
    youtubeId: string;
    durationLabel: string;
    sortOrder: number;
}

export interface SiteConfigMock {
    brandName: string;
    tagline: string;
    whatsappNumber: string;
    shopUrl: string;
    shopLabel: string;
    defaultCountry: CountryCode;
    disclaimerText: string;
}

export const MOCK_SITE_CONFIG: SiteConfigMock = {
    brandName: "PHIIT Equipments",
    tagline: "Tu próximo estudio comienza acá. Calculá tu inversión y proyectá tus ingresos.",
    whatsappNumber: "5491100000000", // Reemplazar por el número comercial real de PHIIT
    shopUrl: "#simulador", // Temporal hasta conectar el e-commerce en Etapa 2
    shopLabel: "Tienda (Próximamente)",
    defaultCountry: "AR",
    disclaimerText:
        "Simulación orientativa. No garantiza rentabilidad futura ni incluye otras inversiones de apertura, obra, depósito, capital de trabajo, impuestos o financiación si no se cargan como gastos.",
};

export const MOCK_COUNTRIES: Record<CountryCode, CountryConfig> = {
    AR: {
        countryCode: "AR",
        countryName: "Argentina",
        currencyCode: "ARS",
        currencySymbol: "$",
        useLocalCurrency: false, // Por defecto en USD; configurable desde /admin
        simulatorDefaults: {
            reformersCount: 6,
            reformerUnitPrice: 2800,
            classPrice: 15,
            dailyShifts: 6,
            occupancyPct: 50,
            workDaysPerMonth: 26,
            operatingExpensesPct: 50,
        },
    },
    PE: {
        countryCode: "PE",
        countryName: "Perú",
        currencyCode: "PEN",
        currencySymbol: "S/",
        useLocalCurrency: false,
        simulatorDefaults: {
            reformersCount: 6,
            reformerUnitPrice: 2800,
            classPrice: 15,
            dailyShifts: 6,
            occupancyPct: 50,
            workDaysPerMonth: 26,
            operatingExpensesPct: 50,
        },
    },
    CO: {
        countryCode: "CO",
        countryName: "Colombia",
        currencyCode: "COP",
        currencySymbol: "COP$",
        useLocalCurrency: false,
        simulatorDefaults: {
            reformersCount: 6,
            reformerUnitPrice: 2800,
            classPrice: 15,
            dailyShifts: 6,
            occupancyPct: 50,
            workDaysPerMonth: 26,
            operatingExpensesPct: 50,
        },
    },
};

export const MOCK_CATALOG_ITEMS: CatalogItemMock[] = [
    {
        id: "item-ph1001",
        slug: "reformer-ph1001",
        title: "Reformer PH1001 Tradicional",
        category: "REFORMER",
        description:
            "Equipo diseñado para uso intensivo en estudios de Pilates, con desplazamiento suave, estructura robusta y regulación ágil para distintos niveles.",
        specs: [
            "Estructura reforzada para uso profesional diario",
            "Sistema de resortes calibrados de alta durabilidad",
            "Carro acolchado de alta densidad y fácil limpieza",
            "Ideal para estudios nuevos y expansión de salas",
        ],
        priceRef: 2800,
        priceCurrency: "USD",
        isFeatured: true,
        sortOrder: 1,
    },
    {
        id: "item-mancuernas",
        slug: "set-mancuernas-accesorios",
        title: "Mancuernas y Accesorios de Studio",
        category: "EQUIPMENT",
        description:
            "Complementos esenciales para sumar variedad, intensidad y dinamismo a las clases grupales o personalizadas de Pilates.",
        specs: [
            "Recubrimiento antideslizante de tacto agradable",
            "Diferentes pesos para progresión de alumnos",
            "Fácil organización y almacenamiento en sala",
        ],
        priceRef: null,
        priceCurrency: "USD",
        isFeatured: true,
        sortOrder: 2,
    },
    {
        id: "item-plan-estudio",
        slug: "plan-apertura-estudio",
        title: "Plan Apertura de Estudio",
        category: "PLAN",
        description:
            "Esquema pensado para quienes abren su primer estudio y buscan configurar su equipamiento base con acompañamiento comercial.",
        specs: [
            "Asesoramiento en cantidad de equipos según espacio",
            "Cotización escalonada y atención directa",
            "Acceso a recursos y guías de la marca",
        ],
        priceRef: null,
        priceCurrency: "USD",
        isFeatured: true,
        sortOrder: 3,
    },
];

export const MOCK_VIDEOS: VideoItemMock[] = [
    {
        id: "vid-1",
        title: "Clase Introductoria de Pilates Reformer (Demo)",
        description:
            "Rutina base de muestra para conocer la fluidez del movimiento y la estructura de una clase guiada.",
        category: "FREE_CLASS",
        youtubeId: "dQw4w9WgXcQ", // ID de prueba; cambiar por el link real de YouTube
        durationLabel: "18 min",
        sortOrder: 1,
    },
    {
        id: "vid-2",
        title: "Ajustes clave y cuidado diario del Reformer",
        description:
            "Recomendaciones prácticas para revisar resortes, correas y superficies antes de arrancar los turnos del día.",
        category: "EQUIPMENT_GUIDE",
        youtubeId: "dQw4w9WgXcQ", // ID de prueba
        durationLabel: "09 min",
        sortOrder: 2,
    },
    {
        id: "vid-3",
        title: "Cómo armar tu estudio desde cero con PHIIT",
        description:
            "Panorama general de cómo planificar tu sala, distribuir los equipos y proyectar tus primeros meses.",
        category: "BRAND",
        youtubeId: "dQw4w9WgXcQ", // ID de prueba
        durationLabel: "06 min",
        sortOrder: 3,
    },
];