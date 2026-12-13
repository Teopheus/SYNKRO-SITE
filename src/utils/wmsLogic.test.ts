import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFreeStock,
  formatPhysicalVsFree,
  getExpiryAlertMeta,
  filterAndAggregateReport,
  generateCsvReport,
  validateDemoRequest,
  SYNTHETIC_REPORT_DATA,
} from './wmsLogic';

test('calculateFreeStock deducts reserved and damaged boxes without going negative', () => {
  assert.equal(calculateFreeStock(195, 195, 0), 0);
  assert.equal(calculateFreeStock(240, 84, 6), 150);
  assert.equal(calculateFreeStock(10, 15, 2), 0);
  assert.equal(formatPhysicalVsFree(195, 0), 'Físico: 195 | Livre: 0');
});

test('getExpiryAlertMeta classifies critical, warning, and nominal lots accurately', () => {
  assert.deepEqual(getExpiryAlertMeta(28), {
    level: 'warning',
    label: 'Vencimento em 28 dias',
  });
  assert.deepEqual(getExpiryAlertMeta(-3), {
    level: 'critical',
    label: 'Vencido há 3 dias',
  });
  assert.deepEqual(getExpiryAlertMeta(94), {
    level: 'nominal',
    label: 'Validade: 94 dias',
  });
});

test('filterAndAggregateReport calculates exact totals for filtered client and period', () => {
  const { filteredRows, totals } = filterAndAggregateReport(
    SYNTHETIC_REPORT_DATA,
    'Alimentos Serra Verde S.A.',
    '2026-11',
    ''
  );
  assert.equal(filteredRows.length, 2);
  assert.equal(totals.totalPrevBoxes, 960);
  assert.equal(totals.totalInBoxes, 640);
  assert.equal(totals.totalOutBoxes, 993);
  assert.equal(totals.totalDamagedBoxes, 12);
  assert.equal(totals.totalPhysicalBoxes, 607);
  assert.equal(totals.totalFreeBoxes, 260);
  assert.equal(totals.totalWeightKg, 7284);
});

test('generateCsvReport formats semicolon-separated Brazilian CSV correctly', () => {
  const { filteredRows } = filterAndAggregateReport(
    SYNTHETIC_REPORT_DATA,
    'FarmaLog Brasil Dist.',
    '2026-11',
    'Soro'
  );
  const csv = generateCsvReport(filteredRows);
  const lines = csv.split('\n');
  assert.equal(lines.length, 2);
  assert.match(lines[0], /^SKU;Produto;Depositante;/);
  assert.match(lines[1], /"FAR-1180";"Soro Fisiológico 0,9% Cx 20un"/);
});

test('validateDemoRequest catches invalid fields and accepts complete valid submissions', () => {
  const invalid = validateDemoRequest({
    companyName: '',
    contactName: 'A',
    phone: '1199',
    email: 'invalid-email',
    operationType: '3PL',
    monthlyVolume: '5000+',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.companyName);
  assert.ok(invalid.errors.contactName);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);

  const valid = validateDemoRequest({
    companyName: 'Transportadora Atlântica Ltda',
    contactName: 'Ricardo Mendes',
    phone: '(11) 98765-4321',
    email: 'ricardo@atlanticalog.com.br',
    operationType: 'Operador Logístico (3PL)',
    monthlyVolume: '10.000 a 50.000 caixas/mês',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});
