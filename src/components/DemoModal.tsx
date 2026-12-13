import { useState, FormEvent } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Printer,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  DemoRequestInput,
  MovementTotals,
  SyntheticMovementRow,
  formatPtBrNumber,
  validateDemoRequest,
} from '../utils/wmsLogic';
import {
  COMMERCIAL_WHATSAPP_NUMBER,
  buildCommercialWhatsAppUrl,
} from './RoadmapFaqFooter';

interface DemoModalProps {
  open: boolean;
  onClose: () => void;
}

const INITIAL_FORM: DemoRequestInput = {
  companyName: '',
  contactName: '',
  phone: '',
  email: '',
  operationType: 'Operador Logístico (3PL)',
  monthlyVolume: '10.000 a 50.000 caixas/mês',
};

export function DemoModal({ open, onClose }: DemoModalProps) {
  const [form, setForm] = useState<DemoRequestInput>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof DemoRequestInput, string>>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const result = validateDemoRequest(form);
    if (!result.isValid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    setForm(INITIAL_FORM);
    onClose();
  };

  const whatsappDirectUrl = COMMERCIAL_WHATSAPP_NUMBER
    ? buildCommercialWhatsAppUrl(
        `Olá! Sou ${form.contactName} da ${form.companyName} (${form.operationType}, volume estimado: ${form.monthlyVolume}). Acabei de solicitar uma demonstração operacional do Synkro Manager.`
      )
    : '#';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    >
      <div className="relative w-full max-w-lg rounded-xl border border-black/[0.08] bg-white shadow-linear-window">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4">
          <div>
            <h2
              id="demo-modal-title"
              className="font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0F172A]"
            >
              Agendar Demonstração Operacional
            </h2>
            <p className="text-xs text-slate-500">
              Apresentação prática de 25 min focada no fluxo do seu armazém
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Fechar janela de agendamento"
            className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6">
            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-50/70 p-4">
              <CheckCircle2 className="mt-0.5 h-5 w-5 text-[#10B981] shrink-0" />
              <div>
                <h3 className="text-sm font-bold text-[#0F172A]">
                  Solicitação registrada para {form.companyName}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  Nosso especialista de implantação recebeu os dados da sua operação ({form.monthlyVolume}) e fará contato pelo WhatsApp{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {form.phone}
                  </span>{' '}
                  ou e-mail{' '}
                  <span className="font-mono font-semibold text-[#0F172A]">
                    {form.email}
                  </span>
                  .
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#10B981] px-4 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#059669] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Falar agora no WhatsApp com nosso especialista
              </a>

              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] transition-colors hover:bg-slate-50 cursor-pointer whitespace-nowrap"
              >
                Voltar para a página
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-6">
            <div>
              <label
                htmlFor="demo-company"
                className="block text-xs font-semibold text-slate-700"
              >
                Empresa / Transportadora *
              </label>
              <input
                id="demo-company"
                type="text"
                value={form.companyName}
                onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                placeholder="Ex: Transportadora Atlântica Ltda"
                className="mt-1 w-full rounded-lg border border-slate-200/90 px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
              />
              {errors.companyName && (
                <p className="mt-1 text-xs text-red-700">{errors.companyName}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-contact"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Seu Nome *
                </label>
                <input
                  id="demo-contact"
                  type="text"
                  value={form.contactName}
                  onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                  placeholder="Ex: Ricardo Mendes"
                  className="mt-1 w-full rounded-lg border border-slate-200/90 px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
                />
                {errors.contactName && (
                  <p className="mt-1 text-xs text-red-700">{errors.contactName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-phone"
                  className="block text-xs font-semibold text-slate-700"
                >
                  WhatsApp com DDD *
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="(11) 98765-4321"
                  className="mt-1 w-full rounded-lg border border-slate-200/90 px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo-email"
                className="block text-xs font-semibold text-slate-700"
              >
                E-mail Corporativo *
              </label>
              <input
                id="demo-email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="gestao@suaempresa.com.br"
                className="mt-1 w-full rounded-lg border border-slate-200/90 px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-700">{errors.email}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-type"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Perfil da Operação
                </label>
                <select
                  id="demo-type"
                  value={form.operationType}
                  onChange={(e) =>
                    setForm({ ...form, operationType: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
                >
                  <option>Operador Logístico (3PL)</option>
                  <option>Transportadora com Armazém</option>
                  <option>Distribuidora Alimentos / Bebidas</option>
                  <option>Distribuidora Farma / Saúde</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-volume"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Giro Mensal Estimado
                </label>
                <select
                  id="demo-volume"
                  value={form.monthlyVolume}
                  onChange={(e) =>
                    setForm({ ...form, monthlyVolume: e.target.value })
                  }
                  className="mt-1 w-full rounded-lg border border-slate-200/90 bg-white px-3 py-2 text-sm text-[#0F172A] shadow-2xs focus:border-[#0F172A] focus:outline-none"
                >
                  <option>Até 10.000 caixas/mês</option>
                  <option>10.000 a 50.000 caixas/mês</option>
                  <option>Acima de 50.000 caixas/mês</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 border-t border-slate-200/70 pt-4">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="rounded-lg bg-[#0F172A] px-5 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#1E293B] cursor-pointer"
              >
                Confirmar Agendamento
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface PolicyModalProps {
  open: boolean;
  onClose: () => void;
}

export function PolicyModal({ open, onClose }: PolicyModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    >
      <div className="w-full max-w-lg rounded-xl border border-black/[0.08] bg-white shadow-linear-window">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#10B981]" />
            <h2
              id="policy-modal-title"
              className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0F172A]"
            >
              Privacidade &amp; Segurança Multi-Empresa
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar política de segurança"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-3 p-6 text-sm leading-relaxed text-slate-600">
          <p>
            <strong className="text-[#0F172A]">Isolamento Multi-Tenant por CNPJ:</strong>{' '}
            Cada empresa operadora e seus respectivos depositantes operam em escopos estritamente isolados, garantindo que saldos, XMLs de NF-e e custos de retrabalho nunca sejam acessíveis entre terceiros.
          </p>
          <p>
            <strong className="text-[#0F172A]">Trilha de Auditoria Imutável:</strong>{' '}
            Toda validação de saída, ajuste retroativo, descarte de avaria e movimentação de paletes PBR registra usuário responsável, data/hora e documento fiscal vinculado.
          </p>
          <p>
            <strong className="text-[#0F172A]">Conformidade LGPD:</strong>{' '}
            Dados de contato e registros operacionais são utilizados exclusivamente para prestação do serviço contratado e rotinas de suporte técnico.
          </p>
          <div className="flex justify-end border-t border-slate-200/70 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface PdfPreviewModalProps {
  data: {
    clientLabel: string;
    periodLabel: string;
    rows: Array<
      SyntheticMovementRow & {
        physicalBoxes: number;
        freeBoxes: number;
        totalWeightKg: number;
      }
    >;
    totals: MovementTotals;
  } | null;
  onClose: () => void;
}

export function PdfPreviewModal({ data, onClose }: PdfPreviewModalProps) {
  if (!data) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-xl border border-black/[0.08] bg-white shadow-linear-window">
        <div className="flex items-center justify-between border-b border-slate-200/80 px-6 py-4">
          <div>
            <h2
              id="pdf-modal-title"
              className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0F172A]"
            >
              Espelho de Impressão PDF · Relatório Sintético
            </h2>
            <p className="text-xs text-slate-500">
              {data.clientLabel} · {data.periodLabel}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#1E293B] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Imprimir / Salvar PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar pré-visualização PDF"
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-6">
          <div className="rounded-lg border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0F172A]">
                  SYNKRO MANAGER · RELATÓRIO SINTÉTICO DE MOVIMENTAÇÃO
                </div>
                <div className="mt-1 text-xs text-slate-600">
                  Depositante: {data.clientLabel}
                </div>
              </div>
              <div className="text-right font-mono text-xs text-slate-600 tabular-nums">
                <div>Referência: {data.periodLabel}</div>
                <div>Emissão: 13/12/2026 · Documento Auditável</div>
              </div>
            </div>

            <table className="mt-4 w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] font-semibold text-slate-700">
                  <th className="py-2 pr-2">SKU</th>
                  <th className="py-2 pr-2">Produto</th>
                  <th className="py-2 text-right">Saldo Ant.</th>
                  <th className="py-2 text-right">Entradas</th>
                  <th className="py-2 text-right">Saídas</th>
                  <th className="py-2 text-right">Físico</th>
                  <th className="py-2 text-right">Livre</th>
                  <th className="py-2 text-right">Peso (kg)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-mono text-[11px] tabular-nums">
                {data.rows.map((row) => (
                  <tr key={row.sku}>
                    <td className="py-2 pr-2 font-semibold">{row.sku}</td>
                    <td className="py-2 pr-2 font-sans text-xs text-slate-800">
                      {row.productName}
                    </td>
                    <td className="py-2 text-right">{formatPtBrNumber(row.prevBalanceBoxes)}</td>
                    <td className="py-2 text-right">{formatPtBrNumber(row.inboundBoxes)}</td>
                    <td className="py-2 text-right">{formatPtBrNumber(row.outboundBoxes)}</td>
                    <td className="py-2 text-right font-semibold">{formatPtBrNumber(row.physicalBoxes)}</td>
                    <td className="py-2 text-right">{formatPtBrNumber(row.freeBoxes)}</td>
                    <td className="py-2 text-right">{formatPtBrNumber(row.totalWeightKg, 2)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-300 font-mono text-xs font-bold text-[#0F172A] tabular-nums">
                  <td colSpan={2} className="py-2.5 font-sans">
                    TOTAIS CONSOLIDADOS
                  </td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalPrevBoxes)}</td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalInBoxes)}</td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalOutBoxes)}</td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalPhysicalBoxes)}</td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalFreeBoxes)}</td>
                  <td className="py-2.5 text-right">{formatPtBrNumber(data.totals.totalWeightKg, 2)} kg</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
