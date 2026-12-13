import { useMemo, useState } from 'react';
import {
  Check,
  Download,
  FileText,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  SYNTHETIC_REPORT_DATA,
  filterAndAggregateReport,
  formatPtBrNumber,
  generateCsvReport,
} from '../utils/wmsLogic';

interface SyntheticReportSectionProps {
  onOpenPdfPreview: (
    clientLabel: string,
    periodLabel: string,
    rows: ReturnType<typeof filterAndAggregateReport>['filteredRows'],
    totals: ReturnType<typeof filterAndAggregateReport>['totals']
  ) => void;
}

const CLIENT_OPTIONS = [
  { value: 'all', label: 'Todos os Depositantes' },
  { value: 'Alimentos Serra Verde S.A.', label: 'Alimentos Serra Verde S.A.' },
  { value: 'Distribuidora Vale Sul Ltda', label: 'Distribuidora Vale Sul Ltda' },
  { value: 'FarmaLog Brasil Dist.', label: 'FarmaLog Brasil Dist.' },
];

const PERIOD_OPTIONS = [
  { value: '2026-11', label: 'Novembro / 2026 (Fechamento)' },
  { value: '2026-11-15', label: 'Posição Retroativa · 15/11/2026' },
  { value: '2026-10', label: 'Outubro / 2026 (Auditado)' },
];

export function SyntheticReportSection({
  onOpenPdfPreview,
}: SyntheticReportSectionProps) {
  const [selectedClient, setSelectedClient] = useState<string>('all');
  const [selectedPeriod, setSelectedPeriod] = useState<string>('2026-11');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [csvFeedback, setCsvFeedback] = useState<boolean>(false);
  const [pdfFeedback, setPdfFeedback] = useState<boolean>(false);

  const { filteredRows, totals } = useMemo(
    () =>
      filterAndAggregateReport(
        SYNTHETIC_REPORT_DATA,
        selectedClient,
        selectedPeriod,
        searchQuery
      ),
    [selectedClient, selectedPeriod, searchQuery]
  );

  const activeClientLabel =
    CLIENT_OPTIONS.find((c) => c.value === selectedClient)?.label ??
    'Todos os Depositantes';
  const activePeriodLabel =
    PERIOD_OPTIONS.find((p) => p.value === selectedPeriod)?.label ??
    selectedPeriod;

  const handleExportCsv = () => {
    if (filteredRows.length === 0) return;
    const csvContent = generateCsvReport(filteredRows);
    const blob = new Blob(['\uFEFF' + csvContent], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `synkro-sintetico-${selectedPeriod}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setCsvFeedback(true);
    setTimeout(() => setCsvFeedback(false), 3000);
  };

  const handlePdfClick = () => {
    if (filteredRows.length === 0) return;
    setPdfFeedback(true);
    setTimeout(() => setPdfFeedback(false), 1800);
    onOpenPdfPreview(activeClientLabel, activePeriodLabel, filteredRows, totals);
  };

  const handleResetFilters = () => {
    setSelectedClient('all');
    setSelectedPeriod('2026-11');
    setSearchQuery('');
  };

  return (
    <section
      id="relatorios"
      className="border-b border-slate-200/80 bg-[#FAFAFA] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[13px] xl:text-[14px] font-semibold tracking-tight text-[#D97706]">
              Transparência de Faturamento e Inventário
            </p>
            <h2 className="mt-2.5 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl xl:text-4xl">
              Relatório Sintético de Movimentação com precisão de auditoria
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-[17px]">
              A diretoria do armazém confia neste espelho para fechar o mês sem atrito: saldo anterior, entradas por XML, saídas conferidas, avarias segregadas e peso exato em quilogramas em uma única visão auditável.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-5 rounded-xl border border-black/[0.08] bg-white p-6 shadow-linear-card lg:col-span-5">
            <div>
              <div className="text-xs xl:text-[13px] font-medium text-slate-500">
                Conferência de Fechamento
              </div>
              <div className="mt-1 font-mono text-base xl:text-lg font-semibold text-[#0F172A] tabular-nums">
                Caixas + Peso (kg)
              </div>
              <div className="mt-1 text-[11px] xl:text-xs text-slate-500">
                Base exata para cobrança de armazenagem e movimentação
              </div>
            </div>
            <div className="border-l border-slate-200/80 pl-5">
              <div className="text-xs xl:text-[13px] font-medium text-slate-500">
                Auditoria Retroativa
              </div>
              <div className="mt-1 font-mono text-base xl:text-lg font-semibold text-[#10B981] tabular-nums">
                Qualquer Data
              </div>
              <div className="mt-1 text-[11px] xl:text-xs text-slate-500">
                Reconstrução fiel de saldo sem alterar o estoque atual
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Report Replica Frame */}
        <div className="mt-8 overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-linear-window">
          {/* Report Toolbar */}
          <div className="flex flex-col gap-4 border-b border-slate-200/80 bg-[#FAFAFA] px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-3.5">
              <div>
                <label
                  htmlFor="report-client"
                  className="block text-xs font-semibold text-slate-500"
                >
                  Depositante / Cliente
                </label>
                <select
                  id="report-client"
                  value={selectedClient}
                  onChange={(e) => setSelectedClient(e.target.value)}
                  className="mt-1 rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-[13px] font-medium text-[#0F172A] shadow-2xs transition-colors focus:border-[#0F172A] focus:outline-none"
                >
                  {CLIENT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-period"
                  className="block text-xs font-semibold text-slate-500"
                >
                  Período / Posição Histórica
                </label>
                <select
                  id="report-period"
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="mt-1 rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-[13px] font-medium text-[#0F172A] shadow-2xs transition-colors focus:border-[#0F172A] focus:outline-none"
                >
                  {PERIOD_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="report-search"
                  className="block text-xs font-semibold text-slate-500"
                >
                  Buscar SKU ou Produto
                </label>
                <div className="relative mt-1">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="report-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Ex: BEB-9042 ou Azeite"
                    className="w-48 rounded-lg border border-slate-200/90 bg-white py-2 pl-8 pr-3 text-[13px] text-[#0F172A] shadow-2xs placeholder:text-slate-400 focus:border-[#0F172A] focus:outline-none sm:w-60 xl:w-72"
                  />
                </div>
              </div>
            </div>

            {/* Minimalist Export Actions with click feedback */}
            <div className="flex flex-wrap items-center gap-2.5 lg:self-end">
              <button
                type="button"
                onClick={handlePdfClick}
                disabled={filteredRows.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-4 py-2 text-[13px] font-semibold text-[#0F172A] shadow-2xs transition-all duration-150 hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {pdfFeedback ? (
                  <>
                    <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    PDF Aberto
                  </>
                ) : (
                  <>
                    <FileText className="h-4 w-4 text-slate-600" aria-hidden="true" />
                    Exportar PDF
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleExportCsv}
                disabled={filteredRows.length === 0}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-[13px] font-semibold text-white shadow-xs transition-all duration-150 hover:bg-[#1E293B] disabled:cursor-not-allowed disabled:opacity-50 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {csvFeedback ? (
                  <>
                    <Check className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
                    Excel (.CSV) Baixado
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4" aria-hidden="true" />
                    Exportar Excel
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Report Document Header Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-white px-4 py-3 text-[13px] text-slate-600 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-semibold text-[#0F172A]">
                Espelho Sintético de Movimentação
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeClientLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-xs text-slate-500">
                {activePeriodLabel}
              </span>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {filteredRows.length} {filteredRows.length === 1 ? 'SKU listado' : 'SKUs listados'}
            </span>
          </div>

          {/* Report Dense Data Table */}
          <div className="overflow-x-auto">
            {filteredRows.length > 0 ? (
              <table className="w-full min-w-[920px] border-collapse text-left text-[13px]">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-[#FAFAFA] text-xs font-semibold text-slate-600">
                    <th className="px-4 py-3.5 sm:pl-6">SKU</th>
                    <th className="px-3 py-3.5">Descrição do Produto / Depositante</th>
                    <th className="px-3 py-3.5 text-right">Saldo Ant. (cx)</th>
                    <th className="px-3 py-3.5 text-right">Entradas (cx)</th>
                    <th className="px-3 py-3.5 text-right">Saídas (cx)</th>
                    <th className="px-3 py-3.5 text-right">Avaria (cx)</th>
                    <th className="px-3 py-3.5 text-right">Físico Atual</th>
                    <th className="px-3 py-3.5 text-right">Livre p/ Faturar</th>
                    <th className="px-4 py-3.5 text-right sm:pr-6">Peso Total (kg)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRows.map((row) => (
                    <tr
                      key={`${row.period}-${row.sku}`}
                      className="transition-colors hover:bg-slate-50/70"
                    >
                      <td className="px-4 py-3.5 font-mono font-semibold text-[#0F172A] sm:pl-6">
                        {row.sku}
                      </td>
                      <td className="px-3 py-3">
                        <div className="font-medium text-[#0F172A]">
                          {row.productName}
                        </div>
                        <div className="text-[11px] text-slate-500">
                          {row.client}
                        </div>
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-700 tabular-nums">
                        {formatPtBrNumber(row.prevBalanceBoxes)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-[#10B981] tabular-nums">
                        +{formatPtBrNumber(row.inboundBoxes)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono text-slate-700 tabular-nums">
                        -{formatPtBrNumber(row.outboundBoxes)}
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums">
                        {row.damagedBoxes > 0 ? (
                          <span className="font-medium text-[#D97706]">
                            {formatPtBrNumber(row.damagedBoxes)}
                          </span>
                        ) : (
                          <span className="text-slate-400">0</span>
                        )}
                      </td>
                      <td className="px-3 py-3 text-right font-mono font-semibold text-[#0F172A] tabular-nums">
                        {formatPtBrNumber(row.physicalBoxes)} cx
                      </td>
                      <td className="px-3 py-3 text-right font-mono tabular-nums">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            row.freeBoxes === 0
                              ? 'border-amber-500/30 bg-amber-50 text-amber-800'
                              : 'border-emerald-500/30 bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {row.freeBoxes > 0 && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-[#10B981]"
                              aria-hidden="true"
                            />
                          )}
                          {formatPtBrNumber(row.freeBoxes)} cx
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-medium text-[#0F172A] tabular-nums sm:pr-6">
                        {formatPtBrNumber(row.totalWeightKg, 2)} kg
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-slate-200 bg-[#0F172A] text-[13px] font-semibold text-white">
                    <td className="px-4 py-4 sm:pl-6" colSpan={2}>
                      Totais Consolidados do Período
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                      {formatPtBrNumber(totals.totalPrevBoxes)}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-emerald-400 tabular-nums">
                      +{formatPtBrNumber(totals.totalInBoxes)}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                      -{formatPtBrNumber(totals.totalOutBoxes)}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-amber-300 tabular-nums">
                      {formatPtBrNumber(totals.totalDamagedBoxes)}
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono tabular-nums">
                      {formatPtBrNumber(totals.totalPhysicalBoxes)} cx
                    </td>
                    <td className="px-3 py-3.5 text-right font-mono text-emerald-400 tabular-nums">
                      {formatPtBrNumber(totals.totalFreeBoxes)} cx
                    </td>
                    <td className="px-4 py-3.5 text-right font-mono tabular-nums sm:pr-6">
                      {formatPtBrNumber(totals.totalWeightKg, 2)} kg
                    </td>
                  </tr>
                </tfoot>
              </table>
            ) : (
              <div className="flex flex-col items-center justify-center px-6 py-12 text-center">
                <p className="text-sm font-semibold text-[#0F172A]">
                  Nenhum item encontrado para os filtros aplicados
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Ajuste o depositante, período ou termo de busca para visualizar os saldos.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-xs hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
