export interface OutboundValidationItem {
  id: string;
  nfeNumber: string;
  client: string;
  sku: string;
  productName: string;
  lotCode: string;
  daysToExpiry: number;
  boxesQty: number;
  weightKg: number;
  dock: string;
  status: 'pending' | 'validated';
}

export interface FifoStockPosition {
  sku: string;
  productName: string;
  lotCode: string;
  location: string;
  daysToExpiry: number;
  physicalBoxes: number;
  reservedBoxes: number;
  damagedBoxes: number;
  unitWeightKg: number;
}

export interface SyntheticMovementRow {
  sku: string;
  productName: string;
  client: string;
  period: '2026-11' | '2026-10' | '2026-11-15';
  prevBalanceBoxes: number;
  inboundBoxes: number;
  outboundBoxes: number;
  damagedBoxes: number;
  reservedBoxes: number;
  unitWeightKg: number;
}

export interface MovementTotals {
  totalPrevBoxes: number;
  totalInBoxes: number;
  totalOutBoxes: number;
  totalDamagedBoxes: number;
  totalPhysicalBoxes: number;
  totalFreeBoxes: number;
  totalWeightKg: number;
}

export interface DemoRequestInput {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  operationType: string;
  monthlyVolume: string;
}

export interface DemoRequestValidation {
  isValid: boolean;
  errors: Partial<Record<keyof DemoRequestInput, string>>;
}

export function calculateFreeStock(
  physicalBoxes: number,
  reservedBoxes: number,
  damagedBoxes: number
): number {
  return Math.max(0, physicalBoxes - reservedBoxes - damagedBoxes);
}

export function formatPhysicalVsFree(physicalBoxes: number, freeBoxes: number): string {
  return `Físico: ${formatPtBrNumber(physicalBoxes)} | Livre: ${formatPtBrNumber(freeBoxes)}`;
}

export function getExpiryAlertMeta(daysToExpiry: number): {
  level: 'critical' | 'warning' | 'nominal';
  label: string;
} {
  if (daysToExpiry <= 0) {
    return {
      level: 'critical',
      label: `Vencido há ${Math.abs(daysToExpiry)} dias`,
    };
  }
  if (daysToExpiry <= 30) {
    return {
      level: 'warning',
      label: `Vencimento em ${daysToExpiry} dias`,
    };
  }
  return {
    level: 'nominal',
    label: `Validade: ${daysToExpiry} dias`,
  };
}

export function computeRowPhysicalAndFree(row: SyntheticMovementRow): {
  physicalBoxes: number;
  freeBoxes: number;
  totalWeightKg: number;
} {
  const physicalBoxes = Math.max(
    0,
    row.prevBalanceBoxes + row.inboundBoxes - row.outboundBoxes
  );
  const freeBoxes = calculateFreeStock(
    physicalBoxes,
    row.reservedBoxes,
    row.damagedBoxes
  );
  const totalWeightKg = Number((physicalBoxes * row.unitWeightKg).toFixed(2));
  return { physicalBoxes, freeBoxes, totalWeightKg };
}

export function filterAndAggregateReport(
  rows: SyntheticMovementRow[],
  selectedClient: string,
  selectedPeriod: string,
  searchQuery: string
): {
  filteredRows: Array<
    SyntheticMovementRow & {
      physicalBoxes: number;
      freeBoxes: number;
      totalWeightKg: number;
    }
  >;
  totals: MovementTotals;
} {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredRows = rows
    .filter((row) => {
      const matchesPeriod = row.period === selectedPeriod;
      const matchesClient =
        selectedClient === 'all' || row.client === selectedClient;
      const matchesQuery =
        normalizedQuery === '' ||
        row.sku.toLowerCase().includes(normalizedQuery) ||
        row.productName.toLowerCase().includes(normalizedQuery) ||
        row.client.toLowerCase().includes(normalizedQuery);
      return matchesPeriod && matchesClient && matchesQuery;
    })
    .map((row) => ({
      ...row,
      ...computeRowPhysicalAndFree(row),
    }));

  const totals = filteredRows.reduce<MovementTotals>(
    (acc, row) => ({
      totalPrevBoxes: acc.totalPrevBoxes + row.prevBalanceBoxes,
      totalInBoxes: acc.totalInBoxes + row.inboundBoxes,
      totalOutBoxes: acc.totalOutBoxes + row.outboundBoxes,
      totalDamagedBoxes: acc.totalDamagedBoxes + row.damagedBoxes,
      totalPhysicalBoxes: acc.totalPhysicalBoxes + row.physicalBoxes,
      totalFreeBoxes: acc.totalFreeBoxes + row.freeBoxes,
      totalWeightKg: Number((acc.totalWeightKg + row.totalWeightKg).toFixed(2)),
    }),
    {
      totalPrevBoxes: 0,
      totalInBoxes: 0,
      totalOutBoxes: 0,
      totalDamagedBoxes: 0,
      totalPhysicalBoxes: 0,
      totalFreeBoxes: 0,
      totalWeightKg: 0,
    }
  );

  return { filteredRows, totals };
}

export function generateCsvReport(
  rows: Array<
    SyntheticMovementRow & {
      physicalBoxes: number;
      freeBoxes: number;
      totalWeightKg: number;
    }
  >
): string {
  const header = [
    'SKU',
    'Produto',
    'Depositante',
    'Saldo Anterior (cx)',
    'Entradas (cx)',
    'Saídas (cx)',
    'Avaria/Segregado (cx)',
    'Físico Atual (cx)',
    'Livre p/ Faturar (cx)',
    'Peso Total (kg)',
  ].join(';');

  const escapeCell = (val: string | number) => {
    const str = String(val).replace(/"/g, '""');
    return `"${str}"`;
  };

  const lines = rows.map((row) =>
    [
      escapeCell(row.sku),
      escapeCell(row.productName),
      escapeCell(row.client),
      row.prevBalanceBoxes,
      row.inboundBoxes,
      row.outboundBoxes,
      row.damagedBoxes,
      row.physicalBoxes,
      row.freeBoxes,
      row.totalWeightKg.toFixed(2).replace('.', ','),
    ].join(';')
  );

  return [header, ...lines].join('\n');
}

export function validateDemoRequest(input: DemoRequestInput): DemoRequestValidation {
  const errors: Partial<Record<keyof DemoRequestInput, string>> = {};

  if (input.companyName.trim().length < 2) {
    errors.companyName = 'Informe a razão social ou nome da operação.';
  }
  if (input.contactName.trim().length < 2) {
    errors.contactName = 'Informe o nome do responsável.';
  }
  const phoneDigits = input.phone.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    errors.phone = 'Informe um WhatsApp ou telefone válido com DDD.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Informe um e-mail corporativo válido.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatPtBrNumber(value: number, decimals = 0): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export const INITIAL_OUTBOUND_QUEUE: OutboundValidationItem[] = [
  {
    id: 'xml-48219',
    nfeNumber: 'NF-e 048.219',
    client: 'Alimentos Serra Verde S.A.',
    sku: 'BEB-9042',
    productName: 'Suco Integral Uva 12x1L',
    lotCode: 'LT-2609A',
    daysToExpiry: 28,
    boxesQty: 195,
    weightKg: 2340,
    dock: 'Doca 03',
    status: 'pending',
  },
  {
    id: 'xml-48224',
    nfeNumber: 'NF-e 048.224',
    client: 'Distribuidora Vale Sul Ltda',
    sku: 'ALI-3310',
    productName: 'Azeite Extra Virgem 24x500ml',
    lotCode: 'LT-2604C',
    daysToExpiry: 19,
    boxesQty: 84,
    weightKg: 1092,
    dock: 'Doca 01',
    status: 'pending',
  },
  {
    id: 'xml-48227',
    nfeNumber: 'NF-e 048.227',
    client: 'FarmaLog Brasil Dist.',
    sku: 'FAR-1180',
    productName: 'Soro Fisiológico 0,9% Cx 20un',
    lotCode: 'LT-2611F',
    daysToExpiry: 94,
    boxesQty: 310,
    weightKg: 3410,
    dock: 'Doca 05',
    status: 'validated',
  },
  {
    id: 'xml-48231',
    nfeNumber: 'NF-e 048.231',
    client: 'Alimentos Serra Verde S.A.',
    sku: 'ALI-7721',
    productName: 'Extrato de Tomate Bag 6x2kg',
    lotCode: 'LT-2608B',
    daysToExpiry: 42,
    boxesQty: 140,
    weightKg: 1680,
    dock: 'Doca 02',
    status: 'pending',
  },
];

export const FIFO_POSITIONS: FifoStockPosition[] = [
  {
    sku: 'BEB-9042',
    productName: 'Suco Integral Uva 12x1L',
    lotCode: 'LT-2609A',
    location: 'R02-P04-N1',
    daysToExpiry: 28,
    physicalBoxes: 195,
    reservedBoxes: 195,
    damagedBoxes: 0,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-3310',
    productName: 'Azeite Extra Virgem 24x500ml',
    lotCode: 'LT-2604C',
    location: 'R01-P11-N2',
    daysToExpiry: 19,
    physicalBoxes: 240,
    reservedBoxes: 84,
    damagedBoxes: 6,
    unitWeightKg: 13.0,
  },
  {
    sku: 'FAR-1180',
    productName: 'Soro Fisiológico 0,9% Cx 20un',
    lotCode: 'LT-2611F',
    location: 'R04-P02-N1',
    daysToExpiry: 94,
    physicalBoxes: 680,
    reservedBoxes: 110,
    damagedBoxes: 0,
    unitWeightKg: 11.0,
  },
  {
    sku: 'ALI-7721',
    productName: 'Extrato de Tomate Bag 6x2kg',
    lotCode: 'LT-2608B',
    location: 'R03-P08-N3',
    daysToExpiry: 42,
    physicalBoxes: 412,
    reservedBoxes: 140,
    damagedBoxes: 12,
    unitWeightKg: 12.0,
  },
];

export const SYNTHETIC_REPORT_DATA: SyntheticMovementRow[] = [
  // Periodo 2026-11
  {
    sku: 'BEB-9042',
    productName: 'Suco Integral Uva 12x1L',
    client: 'Alimentos Serra Verde S.A.',
    period: '2026-11',
    prevBalanceBoxes: 420,
    inboundBoxes: 360,
    outboundBoxes: 585,
    damagedBoxes: 0,
    reservedBoxes: 195,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-7721',
    productName: 'Extrato de Tomate Bag 6x2kg',
    client: 'Alimentos Serra Verde S.A.',
    period: '2026-11',
    prevBalanceBoxes: 540,
    inboundBoxes: 280,
    outboundBoxes: 408,
    damagedBoxes: 12,
    reservedBoxes: 140,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-3310',
    productName: 'Azeite Extra Virgem 24x500ml',
    client: 'Distribuidora Vale Sul Ltda',
    period: '2026-11',
    prevBalanceBoxes: 310,
    inboundBoxes: 190,
    outboundBoxes: 260,
    damagedBoxes: 6,
    reservedBoxes: 84,
    unitWeightKg: 13.0,
  },
  {
    sku: 'BEB-5518',
    productName: 'Água Mineral Sem Gás 12x1,5L',
    client: 'Distribuidora Vale Sul Ltda',
    period: '2026-11',
    prevBalanceBoxes: 980,
    inboundBoxes: 1200,
    outboundBoxes: 1340,
    damagedBoxes: 18,
    reservedBoxes: 220,
    unitWeightKg: 18.4,
  },
  {
    sku: 'FAR-1180',
    productName: 'Soro Fisiológico 0,9% Cx 20un',
    client: 'FarmaLog Brasil Dist.',
    period: '2026-11',
    prevBalanceBoxes: 820,
    inboundBoxes: 640,
    outboundBoxes: 780,
    damagedBoxes: 0,
    reservedBoxes: 110,
    unitWeightKg: 11.0,
  },
  {
    sku: 'FAR-2290',
    productName: 'Álcool Etílico 70% Hospitalar 12x1L',
    client: 'FarmaLog Brasil Dist.',
    period: '2026-11',
    prevBalanceBoxes: 460,
    inboundBoxes: 240,
    outboundBoxes: 315,
    damagedBoxes: 4,
    reservedBoxes: 65,
    unitWeightKg: 10.5,
  },
  // Periodo retroativo 2026-11-15
  {
    sku: 'BEB-9042',
    productName: 'Suco Integral Uva 12x1L',
    client: 'Alimentos Serra Verde S.A.',
    period: '2026-11-15',
    prevBalanceBoxes: 420,
    inboundBoxes: 180,
    outboundBoxes: 290,
    damagedBoxes: 0,
    reservedBoxes: 90,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-7721',
    productName: 'Extrato de Tomate Bag 6x2kg',
    client: 'Alimentos Serra Verde S.A.',
    period: '2026-11-15',
    prevBalanceBoxes: 540,
    inboundBoxes: 120,
    outboundBoxes: 195,
    damagedBoxes: 6,
    reservedBoxes: 80,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-3310',
    productName: 'Azeite Extra Virgem 24x500ml',
    client: 'Distribuidora Vale Sul Ltda',
    period: '2026-11-15',
    prevBalanceBoxes: 310,
    inboundBoxes: 95,
    outboundBoxes: 130,
    damagedBoxes: 2,
    reservedBoxes: 45,
    unitWeightKg: 13.0,
  },
  {
    sku: 'FAR-1180',
    productName: 'Soro Fisiológico 0,9% Cx 20un',
    client: 'FarmaLog Brasil Dist.',
    period: '2026-11-15',
    prevBalanceBoxes: 820,
    inboundBoxes: 320,
    outboundBoxes: 410,
    damagedBoxes: 0,
    reservedBoxes: 60,
    unitWeightKg: 11.0,
  },
  // Periodo 2026-10
  {
    sku: 'BEB-9042',
    productName: 'Suco Integral Uva 12x1L',
    client: 'Alimentos Serra Verde S.A.',
    period: '2026-10',
    prevBalanceBoxes: 380,
    inboundBoxes: 490,
    outboundBoxes: 450,
    damagedBoxes: 3,
    reservedBoxes: 60,
    unitWeightKg: 12.0,
  },
  {
    sku: 'ALI-3310',
    productName: 'Azeite Extra Virgem 24x500ml',
    client: 'Distribuidora Vale Sul Ltda',
    period: '2026-10',
    prevBalanceBoxes: 290,
    inboundBoxes: 260,
    outboundBoxes: 240,
    damagedBoxes: 4,
    reservedBoxes: 40,
    unitWeightKg: 13.0,
  },
  {
    sku: 'FAR-1180',
    productName: 'Soro Fisiológico 0,9% Cx 20un',
    client: 'FarmaLog Brasil Dist.',
    period: '2026-10',
    prevBalanceBoxes: 740,
    inboundBoxes: 720,
    outboundBoxes: 640,
    damagedBoxes: 2,
    reservedBoxes: 95,
    unitWeightKg: 11.0,
  },
];
