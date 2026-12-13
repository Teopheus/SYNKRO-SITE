import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Lock,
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
    <section
      id="topo"
      className="relative overflow-hidden border-b border-slate-200/80 bg-white bg-precision-grid"
    >
      {/* Subtle radial mask so grid softens gracefully toward edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,transparent_45%,rgba(255,255,255,0.92)_100%)]"
      />

      <div className="relative mx-auto max-w-[1640px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20 xl:px-12 xl:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column: Core Operational Value Proposition */}
          <div className="lg:col-span-5">
            <p className="text-[13px] xl:text-[14px] font-semibold tracking-tight text-[#D97706]">
              WMS Operacional · Armazéns e Operadores Logísticos
            </p>

            <h1 className="mt-3.5 text-balance font-['Plus_Jakarta_Sans'] text-[clamp(2.2rem,3.25vw,3.6rem)] font-extrabold leading-[1.08] tracking-tight text-[#0F172A]">
              O fim do estoque que &ldquo;bate no sistema, mas não bate no galpão&rdquo;.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-[17px] xl:text-[18px]">
              Controle cirúrgico de entradas e saídas, distinção real entre Estoque Físico e Livre, fechamento retroativo de saldo e gestão completa de ocorrências em uma única plataforma feita para o ritmo do armazém.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenDemoModal}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-4.5 py-3 2xl:px-6 2xl:py-3.5 text-[13.5px] 2xl:text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-[#1E293B] hover:shadow-[0_6px_18px_rgba(15,23,42,0.18)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                Solicitar Demonstração Gratuita
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#relatorios"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-4.5 py-3 2xl:px-6 2xl:py-3.5 text-[13.5px] 2xl:text-[15px] font-semibold text-slate-800 shadow-xs transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
              >
                Ver Relatórios na Prática
              </a>
            </div>

            {/* 3 Immediate Proof Metrics */}
            <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-7 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-xl xl:text-2xl font-semibold text-[#0F172A] tabular-nums">
                  100%
                </dt>
                <dd className="mt-1.5 text-xs xl:text-[13px] leading-snug text-slate-600">
                  XMLs de entrada e saída importados sem digitação
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xl xl:text-2xl font-semibold text-[#D97706] tabular-nums">
                  FIFO
                </dt>
                <dd className="mt-1.5 text-xs xl:text-[13px] leading-snug text-slate-600">
                  Zero surpresas de validade com giro automático por lote
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xl xl:text-2xl font-semibold text-[#10B981] tabular-nums">
                  Auditado
                </dt>
                <dd className="mt-1.5 text-xs xl:text-[13px] leading-snug text-slate-600">
                  Rastreio formal de avarias, descartes e paletes PBR
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Hero App Chrome + Orbiting Proof Cards */}
          <div className="relative lg:col-span-7 lg:py-12">
            {/* Orbiting Card 1 (Desktop top-right, clear of titlebar) */}
            <div
              className="pointer-events-none hidden lg:flex absolute -top-2.5 right-4 z-20 items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white/95 px-4 py-2.5 backdrop-blur-sm shadow-linear-card"
              aria-label="NF-e 19008 validada na Doca +100 cx"
            >
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-emerald-500/10 text-[#10B981]">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-left">
                <div className="text-xs font-semibold text-[#0F172A] whitespace-nowrap">
                  NF-e 19008 validada na Doca
                </div>
                <div className="font-mono text-[11px] font-medium text-[#10B981] tabular-nums whitespace-nowrap">
                  +100 cx · XML capturado por e-mail
                </div>
              </div>
            </div>

            {/* App Chrome Window */}
            <div className="relative z-10 overflow-hidden rounded-xl border border-black/[0.08] bg-white shadow-linear-window">
              {/* macOS / Browser Titlebar */}
              <div className="flex items-center justify-between gap-2 sm:grid sm:grid-cols-[auto_1fr_auto] border-b border-slate-200/80 bg-[#FAFAFA] px-3 sm:px-4 py-2.5">
                <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]/65" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/65" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/65" />
                </div>

                <div className="min-w-0 text-center font-mono text-[10.5px] sm:text-xs font-medium text-slate-500 truncate">
                  <span className="sm:hidden">Synkro WMS</span>
                  <span className="hidden sm:inline">Synkro WMS · Terminal de Doca</span>
                </div>

                <div className="flex justify-end shrink-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-50 px-2 sm:px-2.5 py-0.5 text-[10.5px] sm:text-xs font-semibold text-emerald-700 whitespace-nowrap">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse"
                      aria-hidden="true"
                    />
                    Doca 02 · Ao Vivo
                  </span>
                </div>
              </div>

              {/* Toolbar: Warehouse Segmented Control + Live Stock Readout */}
              <div className="flex flex-col items-start justify-between gap-2.5 border-b border-slate-200/70 bg-white px-4 sm:px-5 py-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2.5">
                  <span className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                    Unidade
                  </span>
                  <div
                    role="group"
                    aria-label="Selecionar unidade de armazém"
                    className="inline-flex items-center rounded-lg bg-slate-100 p-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setWarehouse('gru')}
                      aria-pressed={warehouse === 'gru'}
                      className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        warehouse === 'gru'
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      GRU
                    </button>
                    <button
                      type="button"
                      onClick={() => setWarehouse('bh')}
                      aria-pressed={warehouse === 'bh'}
                      className={`rounded-md px-3 py-1 font-mono text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                        warehouse === 'bh'
                          ? 'bg-white text-[#0F172A] shadow-xs'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      BH
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 font-mono text-xs tabular-nums shrink-0">
                  <span className="rounded-md border border-slate-200/80 bg-[#FAFAFA] px-2.5 py-1 font-medium text-[#0F172A] whitespace-nowrap">
                    {formatPhysicalVsFree(totalPhysical, totalFree)}
                  </span>
                  <span className="rounded-md border border-amber-500/30 bg-amber-50/80 px-2.5 py-1 font-medium text-amber-800 whitespace-nowrap">
                    Avaria: {totalDamaged} cx
                  </span>
                </div>
              </div>

              {/* KPI Strip + Sober Volume Bar Chart */}
              <div className="grid grid-cols-1 gap-3 border-b border-slate-200/70 bg-white px-4 sm:px-5 py-3.5 sm:grid-cols-12">
                <div className="grid grid-cols-3 gap-2 sm:gap-2.5 sm:col-span-7">
                  <div className="min-w-0 rounded-lg border border-slate-200/80 bg-[#FAFAFA] px-2 py-2 sm:px-3">
                    <div className="text-[10px] sm:text-xs font-medium text-slate-500 truncate">
                      XMLs Pendentes
                    </div>
                    <div className="mt-1 font-mono text-[15px] sm:text-lg xl:text-xl font-semibold text-[#0F172A] tabular-nums">
                      {pendingCount}
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-[#D97706] truncate">
                      {pendingCount > 0 ? 'Via XML e-mail' : 'Fila zerada'}
                    </div>
                  </div>
                  <div className="min-w-0 rounded-lg border border-slate-200/80 bg-[#FAFAFA] px-2 py-2 sm:px-3">
                    <div className="text-[10px] sm:text-xs font-medium text-slate-500 truncate">
                      Reservado NF-e
                    </div>
                    <div className="mt-1 font-mono text-[15px] sm:text-lg xl:text-xl font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                      {formatPtBrNumber(pendingReserved)} cx
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-slate-500 truncate">
                      Em separação
                    </div>
                  </div>
                  <div className="min-w-0 rounded-lg border border-slate-200/80 bg-[#FAFAFA] px-2 py-2 sm:px-3">
                    <div className="text-[10px] sm:text-xs font-medium text-slate-500 truncate">
                      Livre Real
                    </div>
                    <div className="mt-1 font-mono text-[15px] sm:text-lg xl:text-xl font-semibold text-[#10B981] tabular-nums whitespace-nowrap">
                      {formatPtBrNumber(totalFree)} cx
                    </div>
                    <div className="text-[10px] sm:text-[11px] text-emerald-700 truncate">
                      Disponível
                    </div>
                  </div>
                </div>

                {/* Sober SVG Movement Chart */}
                <div className="flex flex-col justify-between rounded-lg border border-slate-200/80 bg-[#FAFAFA] px-3 py-2 sm:col-span-5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="font-medium text-slate-600">
                      Fluxo Semanal (cx)
                    </span>
                    <span className="font-mono text-[10px] text-slate-500">
                      Entrada vs. Saída
                    </span>
                  </div>
                  <div
                    className="mt-2 flex h-12 items-end justify-between gap-2"
                    aria-label="Gráfico de movimentação semanal"
                  >
                    {VOLUME_FLOW_SERIES.map((d) => (
                      <div key={d.day} className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex h-9 w-full items-end justify-center gap-0.5">
                          <div
                            className="w-2 rounded-t-[2px] bg-[#0F172A]"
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

              {/* Segmented Tab Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 bg-[#FAFAFA] px-4 py-2">
                <div
                  className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-0.5"
                  role="tablist"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'queue'}
                    onClick={() => setActiveTab('queue')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'queue'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    Fila de Saída
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeTab === 'fifo'}
                    onClick={() => setActiveTab('fifo')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === 'fifo'
                        ? 'bg-white text-[#0F172A] shadow-xs'
                        : 'text-slate-600 hover:text-[#0F172A]'
                    }`}
                  >
                    FIFO por Validade
                  </button>
                </div>

                {activeTab === 'queue' && (
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600 whitespace-nowrap">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" aria-hidden="true" />
                      Inbound XML por e-mail
                    </span>

                    {pendingCount < 3 && (
                      <button
                        type="button"
                        onClick={handleResetQueue}
                        className="text-xs font-medium text-[#0F172A] hover:underline cursor-pointer"
                      >
                        Restaurar fila de exemplo
                      </button>
                    )}
                  </div>
                )}
              </div>

              {/* Interactive Operational Table */}
              <div className="overflow-x-auto bg-white">
                {activeTab === 'queue' ? (
                  <table className="w-full border-collapse text-left text-[11.5px] 2xl:text-xs">
                    <thead>
                      <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] 2xl:text-xs font-semibold text-slate-600">
                        <th className="py-2.5 pl-3.5 pr-1.5 2xl:pl-4 2xl:pr-2">Documento</th>
                        <th className="px-1.5 2xl:px-2 py-2.5">SKU &amp; Lote</th>
                        <th className="px-1.5 2xl:px-2 py-2.5 text-right">Qtd / Peso</th>
                        <th className="px-1.5 2xl:px-2 py-2.5">Validade</th>
                        <th className="py-2.5 pl-1.5 pr-3.5 2xl:pl-2 2xl:pr-4 text-right">Conferência</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {outboundQueue.map((item) => {
                        const expiryMeta = getExpiryAlertMeta(item.daysToExpiry);
                        return (
                          <tr key={item.id} className="transition-colors hover:bg-slate-50/70">
                            <td className="py-2.5 pl-3.5 pr-1.5 2xl:pl-4 2xl:pr-2">
                              <div className="font-mono text-xs 2xl:text-[13px] font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                                {item.nfeNumber}
                              </div>
                              <div className="max-w-[114px] xl:max-w-[128px] 2xl:max-w-[205px] truncate text-[11px] 2xl:text-xs text-slate-500">
                                {item.dock} · {item.client}
                              </div>
                            </td>
                            <td className="px-1.5 2xl:px-2 py-2.5">
                              <div className="max-w-[132px] xl:max-w-[148px] 2xl:max-w-[235px] truncate text-xs 2xl:text-[13px] font-medium text-slate-800">
                                {item.productName}
                              </div>
                              <div className="font-mono text-[11px] 2xl:text-xs text-slate-500 whitespace-nowrap">
                                {item.sku} · {item.lotCode}
                              </div>
                            </td>
                            <td className="px-1.5 2xl:px-2 py-2.5 text-right font-mono tabular-nums whitespace-nowrap">
                              <div className="text-xs 2xl:text-[13px] font-semibold text-[#0F172A]">
                                {item.boxesQty} cx
                              </div>
                              <div className="text-[11px] 2xl:text-xs text-slate-500">
                                {formatPtBrNumber(item.weightKg)} kg
                              </div>
                            </td>
                            <td className="px-1.5 2xl:px-2 py-2.5">
                              {expiryMeta.level === 'warning' ? (
                                <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-50 px-2 2xl:px-2.5 py-0.5 font-mono text-[10.5px] 2xl:text-[11px] font-medium text-amber-800 whitespace-nowrap">
                                  <AlertTriangle className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  {expiryMeta.label}
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2 2xl:px-2.5 py-0.5 font-mono text-[10.5px] 2xl:text-[11px] text-slate-700 whitespace-nowrap">
                                  <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                                  {expiryMeta.label}
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 pl-1.5 pr-3.5 2xl:pl-2 2xl:pr-4 text-right">
                              {item.status === 'pending' ? (
                                <button
                                  type="button"
                                  onClick={() => handleValidateNfe(item.id)}
                                  className="inline-flex items-center gap-1 rounded-md bg-[#0F172A] px-2.5 py-1.5 text-[11px] 2xl:text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E293B] whitespace-nowrap cursor-pointer"
                                >
                                  <PackageCheck className="h-3.5 w-3.5" aria-hidden="true" />
                                  Conferir XML
                                </button>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-1 text-[11px] 2xl:text-xs font-semibold text-emerald-700 whitespace-nowrap">
                                  <span
                                    className="h-1.5 w-1.5 rounded-full bg-[#10B981] animate-pulse"
                                    aria-hidden="true"
                                  />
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
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-semibold text-slate-600">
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
                          <tr key={pos.sku} className="transition-colors hover:bg-slate-50/70">
                            <td className="px-4 py-2.5">
                              <div className="font-medium text-[#0F172A]">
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
                                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium whitespace-nowrap ${
                                  expiryMeta.level === 'warning'
                                    ? 'border-amber-500/30 bg-amber-50 text-amber-800'
                                    : 'border-slate-200 bg-slate-50 text-slate-700'
                                }`}
                              >
                                {expiryMeta.label}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-right">
                              <span
                                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums whitespace-nowrap ${
                                  free === 0
                                    ? 'border-amber-500/30 bg-amber-50 text-amber-900'
                                    : 'border-emerald-500/30 bg-emerald-50 text-emerald-700'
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 bg-[#FAFAFA] px-4 sm:px-5 py-2.5 text-xs text-slate-500">
                <span>
                  Fila alimentada automaticamente via XML recebido por e-mail — valide o embarque físico em &ldquo;Conferir XML&rdquo;.
                </span>
                <a
                  href="#relatorios"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F172A] hover:underline whitespace-nowrap"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
                  Abrir Relatório Sintético
                </a>
              </div>
            </div>

            {/* Orbiting Card 2 (Desktop bottom-left, clear of footer strip) */}
            <div
              className="pointer-events-none hidden lg:flex absolute -bottom-3.5 left-5 z-20 items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white/95 px-4 py-2.5 backdrop-blur-sm shadow-linear-card"
              aria-label="Estoque Livre: 0 cx · 195 cx reservadas"
            >
              <span className="flex h-6.5 w-6.5 items-center justify-center rounded-full bg-amber-500/10 text-[#D97706]">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-left">
                <div className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums whitespace-nowrap">
                  Estoque Livre: 0 cx · 195 cx reservadas
                </div>
                <div className="text-[11px] text-slate-500 whitespace-nowrap">
                  Bloqueio automático contra dupla venda
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Compact Proof Strip (non-overlapping) */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              <div className="flex items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white px-3.5 py-2.5 shadow-linear-card">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/10 text-[#10B981] shrink-0">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-semibold text-[#0F172A]">
                    NF-e 19008 validada na Doca
                  </div>
                  <div className="font-mono text-[11px] font-medium text-[#10B981] tabular-nums">
                    +100 cx · XML capturado por e-mail
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2.5 rounded-xl border border-black/[0.08] bg-white px-3.5 py-2.5 shadow-linear-card">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-amber-500/10 text-[#D97706] shrink-0">
                  <Lock className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <div className="font-mono text-xs font-semibold text-[#0F172A] tabular-nums">
                    Estoque Livre: 0 cx · 195 cx reservadas
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Bloqueio automático contra dupla venda
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
