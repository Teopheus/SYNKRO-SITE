import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  PackageCheck,
  AlertTriangle,
} from 'lucide-react';
import {
  INITIAL_OUTBOUND_QUEUE,
  FIFO_POSITIONS,
  OutboundValidationItem,
  calculateFreeStock,
  formatPhysicalVsFree,
  getExpiryAlertMeta,
  formatPtBrNumber,
} from '../utils/wmsLogic';

interface HeroConsoleProps {
  onOpenDemoModal: () => void;
}

const VOLUME_FLOW_SERIES = [
  { day: 'Seg', inBoxes: 420, outBoxes: 380 },
  { day: 'Ter', inBoxes: 560, outBoxes: 495 },
  { day: 'Qua', inBoxes: 390, outBoxes: 510 },
  { day: 'Qui', inBoxes: 680, outBoxes: 615 },
  { day: 'Sex', inBoxes: 540, outBoxes: 640 },
  { day: 'Sáb', inBoxes: 280, outBoxes: 210 },
];

export function HeroConsole({ onOpenDemoModal }: HeroConsoleProps) {
  const [activeTab, setActiveTab] = useState<'queue' | 'fifo'>('queue');
  const [warehouse, setWarehouse] = useState<'gru' | 'bh'>('gru');
  const [outboundQueue, setOutboundQueue] = useState<OutboundValidationItem[]>(
    INITIAL_OUTBOUND_QUEUE
  );

  const handleValidateNfe = (id: string) => {
    setOutboundQueue((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: 'validated' } : item
      )
    );
  };

  const handleResetQueue = () => {
    setOutboundQueue(INITIAL_OUTBOUND_QUEUE);
  };

  const pendingCount = outboundQueue.filter((i) => i.status === 'pending').length;
  const validatedBoxes = outboundQueue
    .filter((i) => i.status === 'validated')
    .reduce((sum, i) => sum + i.boxesQty, 0);

  const basePhysical = warehouse === 'gru' ? 1527 : 984;
  const totalPhysical = basePhysical - validatedBoxes + 310;
  const pendingReserved = outboundQueue
    .filter((i) => i.status === 'pending')
    .reduce((sum, i) => sum + i.boxesQty, 0);
  const totalDamaged = warehouse === 'gru' ? 18 : 9;
  const totalFree = calculateFreeStock(totalPhysical, pendingReserved, totalDamaged);

  return (
    <section id="topo" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Core Operational Value Proposition */}
          <div className="lg:col-span-5">
            <p className="text-[13px] font-semibold tracking-wide text-[#D97706]">
              WMS Operacional · Armazéns e Operadores Logísticos
            </p>

            <h1 className="mt-3 text-balance font-['Plus_Jakarta_Sans'] text-[clamp(2rem,3.3vw,3rem)] font-extrabold leading-[1.12] tracking-tight text-[#0F172A]">
              O fim do estoque que &ldquo;bate no sistema, mas não bate no galpão&rdquo;.
            </h1>

            <p className="mt-5 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Controle cirúrgico de entradas e saídas, distinção real entre Estoque Físico e Livre, fechamento retroativo de saldo e gestão completa de ocorrências em uma única plataforma feita para o ritmo do armazém.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-2 rounded-md bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                Solicitar Demonstração Gratuita
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#relatorios"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
              >
                Ver Relatórios na Prática
              </a>
            </div>

            {/* 3 Immediate Proof Metrics */}
            <dl className="mt-9 grid grid-cols-1 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-lg font-semibold text-[#0F2942] tabular-nums">
                  100%
                </dt>
                <dd className="mt-1 text-xs leading-snug text-slate-600">
                  XMLs de entrada e saída importados sem digitação
                </dd>
              </div>
              <div>
                <dt className="font-mono text-lg font-semibold text-[#D97706] tabular-nums">
                  FIFO
                </dt>
                <dd className="mt-1 text-xs leading-snug text-slate-600">
                  Zero surpresas de validade com giro automático por lote
                </dd>
              </div>
              <div>
                <dt className="font-mono text-lg font-semibold text-[#059669] tabular-nums">
                  Auditado
                </dt>
                <dd className="mt-1 text-xs leading-snug text-slate-600">
                  Rastreio formal de avarias, descartes e paletes PBR
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Interactive Realistic WMS Operational Console */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#F8FAFC] shadow-sm">
              {/* Console Top Bar */}
              <div className="flex flex-col items-start justify-between gap-2.5 border-b border-slate-200 bg-white px-4 py-3 sm:flex-row sm:items-center">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-['Plus_Jakarta_Sans'] text-xs font-bold tracking-tight text-[#0F2942] whitespace-nowrap">
                    Painel do Galpão
                  </span>
                  <span className="text-slate-300" aria-hidden="true">/</span>
                  <label htmlFor="warehouse-select" className="sr-only">
                    Selecionar unidade de armazém
                  </label>
                  <select
                    id="warehouse-select"
                    value={warehouse}
                    onChange={(e) => setWarehouse(e.target.value as 'gru' | 'bh')}
                    className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 focus:border-[#0F2942] focus:outline-none"
                  >
                    <option value="gru">CD Guarulhos · Matriz</option>
                    <option value="bh">CD Contagem · Filial 02</option>
                  </select>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tabular-nums shrink-0">
                  <span className="rounded border border-slate-200 bg-slate-50 px-2 py-1 font-medium text-[#0F2942] whitespace-nowrap">
                    {formatPhysicalVsFree(totalPhysical, totalFree)}
                  </span>
                  <span className="rounded border border-amber-200 bg-amber-50 px-2 py-1 font-medium text-amber-800 whitespace-nowrap">
                    Avaria: {totalDamaged} cx
                  </span>
                </div>
              </div>

              {/* KPI Strip + Sober Volume Bar Chart */}
              <div className="grid grid-cols-1 gap-3 border-b border-slate-200 bg-white px-4 py-3.5 sm:grid-cols-12">
                <div className="grid grid-cols-3 gap-2.5 sm:col-span-7">
                  <div className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2">
                    <div className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                      XMLs Pendentes
                    </div>
                    <div className="mt-1 font-mono text-lg font-semibold text-[#0F172A] tabular-nums">
                      {pendingCount}
                    </div>
                    <div className="text-[11px] text-amber-700 whitespace-nowrap">
                      {pendingCount > 0 ? 'Na doca' : 'Fila zerada'}
                    </div>
                  </div>
                  <div className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2">
                    <div className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                      Reservado NF-e
                    </div>
                    <div className="mt-1 font-mono text-lg font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                      {formatPtBrNumber(pendingReserved)} cx
                    </div>
                    <div className="text-[11px] text-slate-500 whitespace-nowrap">
                      Em separação
                    </div>
                  </div>
                  <div className="rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2">
                    <div className="text-[11px] font-medium text-slate-500 whitespace-nowrap">
                      Livre Real
                    </div>
                    <div className="mt-1 font-mono text-lg font-semibold text-[#059669] tabular-nums whitespace-nowrap">
                      {formatPtBrNumber(totalFree)} cx
                    </div>
                    <div className="text-[11px] text-[#059669] whitespace-nowrap">
                      Disponível
                    </div>
                  </div>
                </div>

                {/* Sober SVG Movement Chart */}
                <div className="flex flex-col justify-between rounded border border-slate-200 bg-[#F8FAFC] px-3 py-2 sm:col-span-5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-600">
                      Fluxo Semanal (cx)
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      Entrada vs. Saída
                    </span>
                  </div>
                  <div className="mt-2 flex items-end justify-between gap-2 h-12" aria-label="Gráfico de movimentação semanal">
                    {VOLUME_FLOW_SERIES.map((d) => (
                      <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex w-full items-end justify-center gap-0.5 h-9">
                          <div
                            className="w-2 rounded-t-[2px] bg-[#0F2942]"
                            style={{ height: `${Math.round((d.inBoxes / 700) * 34)}px` }}
                            title={`Entradas ${d.day}: ${d.inBoxes} cx`}
                          />
                          <div
                            className="w-2 rounded-t-[2px] bg-[#D97706]"
                            style={{ height: `${Math.round((d.outBoxes / 700) * 34)}px` }}
                            title={`Saídas ${d.day}: ${d.outBoxes} cx`}
                          />
                        </div>
                        <span className="font-mono text-[10px] text-slate-500">
                          {d.day}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Console View Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/70 px-4 py-2">
                <div className="flex items-center gap-1 rounded-md bg-slate-200/70 p-0.5" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'queue'}
                    onClick={() => setActiveTab('queue')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'queue'
                        ? 'bg-white text-[#0F2942] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Esteira de Saídas (XML)
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'fifo'}
                    onClick={() => setActiveTab('fifo')}
                    className={`rounded px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'fifo'
                        ? 'bg-white text-[#0F2942] shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    Posição FIFO &amp; Lotes
                  </button>
                </div>

                {activeTab === 'queue' && pendingCount < 3 && (
                  <button
                    type="button"
                    onClick={handleResetQueue}
                    className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
                  >
                    Restaurar fila de exemplo
                  </button>
                )}
              </div>

              {/* Interactive Operational Table */}
              <div className="overflow-x-auto bg-white">
                {activeTab === 'queue' ? (
                  <table className="w-full border-collapse text-left text-[11px]">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                        <th className="py-2.5 pl-3 pr-1.5">Documento</th>
                        <th className="px-1.5 py-2.5">SKU &amp; Lote</th>
                        <th className="px-1.5 py-2.5 text-right">Qtd / Peso</th>
                        <th className="px-1.5 py-2.5">Validade</th>
                        <th className="py-2.5 pl-1.5 pr-3 text-right">Conferência</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {outboundQueue.map((item) => {
                        const expiryMeta = getExpiryAlertMeta(item.daysToExpiry);
                        return (
                          <tr key={item.id} className="hover:bg-slate-50/80">
                            <td className="py-2.5 pl-3 pr-1.5">
                              <div className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                                {item.nfeNumber}
                              </div>
                              <div className="max-w-[112px] truncate text-[11px] text-slate-500">
                                {item.dock} · {item.client}
                              </div>
                            </td>
                            <td className="px-1.5 py-2.5">
                              <div className="max-w-[132px] truncate text-xs font-medium text-slate-800">
                                {item.productName}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500 whitespace-nowrap">
                                {item.sku} · {item.lotCode}
                              </div>
                            </td>
                            <td className="px-1.5 py-2.5 text-right font-mono tabular-nums whitespace-nowrap">
                              <div className="text-xs font-semibold text-[#0F172A]">
                                {item.boxesQty} cx
                              </div>
                              <div className="text-[11px] text-slate-500">
                                {formatPtBrNumber(item.weightKg)} kg
                              </div>
                            </td>
                            <td className="px-1.5 py-2.5">
                              {expiryMeta.level === 'warning' ? (
                                <span className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-[10.5px] font-medium text-amber-800 whitespace-nowrap">
                                  <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  {expiryMeta.label}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 font-mono text-[10.5px] text-slate-700 whitespace-nowrap">
                                  <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  {expiryMeta.label}
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 pl-1.5 pr-3 text-right">
                              {item.status === 'pending' ? (
                                <button
                                  type="button"
                                  onClick={() => handleValidateNfe(item.id)}
                                  className="inline-flex items-center gap-1 rounded border border-[#0F2942] bg-[#0F2942] px-2 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap cursor-pointer"
                                >
                                  <PackageCheck className="h-3 w-3" aria-hidden="true" />
                                  Conferir XML
                                </button>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-[11px] font-semibold text-[#059669] whitespace-nowrap">
                                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                                  Confirmado
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                ) : (
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-[11px] font-semibold text-slate-600">
                        <th className="px-4 py-2.5">SKU / Produto</th>
                        <th className="px-3 py-2.5">Endereço &amp; Lote</th>
                        <th className="px-3 py-2.5">Validade</th>
                        <th className="px-4 py-2.5 text-right">Status Físico vs. Livre</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {FIFO_POSITIONS.map((pos) => {
                        const free = calculateFreeStock(
                          pos.physicalBoxes,
                          pos.reservedBoxes,
                          pos.damagedBoxes
                        );
                        const expiryMeta = getExpiryAlertMeta(pos.daysToExpiry);
                        return (
                          <tr key={pos.sku} className="hover:bg-slate-50/80">
                            <td className="px-4 py-2.5">
                              <div className="font-medium text-slate-800">
                                {pos.productName}
                              </div>
                              <div className="font-mono text-[11px] text-slate-500">
                                {pos.sku}
                              </div>
                            </td>
                            <td className="px-3 py-2.5 font-mono text-[11px] text-slate-700">
                              <div>{pos.location}</div>
                              <div className="text-slate-500">Lote {pos.lotCode}</div>
                            </td>
                            <td className="px-3 py-2.5">
                              <span
                                className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${
                                  expiryMeta.level === 'warning'
                                    ? 'border-amber-300 bg-amber-50 text-amber-800'
                                    : 'border-slate-200 bg-slate-50 text-slate-700'
                                }`}
                              >
                                {expiryMeta.label}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-right">
                              <span
                                className={`inline-flex items-center rounded border px-2.5 py-1 font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                                  free === 0
                                    ? 'border-amber-300 bg-amber-50 text-amber-900'
                                    : 'border-emerald-200 bg-emerald-50 text-[#059669]'
                                }`}
                              >
                                {formatPhysicalVsFree(pos.physicalBoxes, free)}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2 text-[11px] text-slate-500">
                <span>
                  Simulação interativa: clique em &ldquo;Conferir XML&rdquo; ou alterne entre as abas para testar o cálculo de saldo.
                </span>
                <a
                  href="#relatorios"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F2942] hover:underline"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir Relatório Sintético Completo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
