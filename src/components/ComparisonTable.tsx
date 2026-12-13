import { ArrowRight, CheckCircle2, Minus, X } from 'lucide-react';

interface ComparisonTableProps {
  onOpenDemoModal: () => void;
}

const IMPACT_METRICS = [
  {
    metric: '0 horas gastas',
    description:
      'com redigitação de notas fiscais enviadas por clientes depositantes.',
    accent: 'text-[#0F172A]',
  },
  {
    metric: '100% dos Paletes PBR',
    description:
      'rastreados entre doca, clientes e motoristas, eliminando furos de ativo.',
    accent: 'text-[#D97706]',
  },
  {
    metric: 'Zero divergências',
    description:
      'entre o que o comercial fatura (Livre) e o que está fisicamente no armazém (Físico).',
    accent: 'text-[#10B981]',
  },
];

const COMPARISON_ROWS = [
  {
    challenge: 'Custo de Implantação e Licenças',
    spreadsheet: 'Zero inicial (mas gera prejuízos invisíveis de furos)',
    erp: 'R$ 15.000 a R$ 60.000+ em consultorias caras',
    synkro: 'Acessível, sem taxa abusiva e mensalidade previsível',
  },
  {
    challenge: 'Tempo de Entrada em Operação',
    spreadsheet: 'Imediato (sem auditoria nem rastreabilidade)',
    erp: '3 a 6 meses de implantação lenta',
    synkro: 'Até 48 horas (importação via XML ou planilha)',
  },
  {
    challenge: 'Recebimento de XMLs de Saída por E-mail',
    spreadsheet: 'Manual (digitação nota por nota)',
    erp: 'Exige integradores pagos ou customização',
    synkro: 'Nativo e automático (cria esteira na doca)',
  },
  {
    challenge: 'Conta-Corrente de Paletes PBR',
    spreadsheet: 'Fórmulas manuais que quebram e perdem o histórico',
    erp: 'Módulo extra cobrado à parte',
    synkro: 'Saldo em tempo real por motorista e cliente',
  },
  {
    challenge: 'Separação Físico vs. Livre (FIFO Real)',
    spreadsheet: 'Alto risco de vender produto já comprometido',
    erp: 'Complexo de operar no chão de fábrica',
    synkro: 'Reserva imediata e conferência física na doca',
  },
  {
    challenge: 'Portal do Cliente / Depositante (3PL)',
    spreadsheet: 'Envio diário e exaustivo de e-mails/WhatsApp',
    erp: 'Cobrança cara por usuário extra de consulta',
    synkro: 'Acesso 100% Read-only seguro e ilimitado',
  },
];

export function ComparisonTable({ onOpenDemoModal }: ComparisonTableProps) {
  return (
    <section className="border-b border-slate-200/80 bg-[#FAFAFA] py-16 lg:py-24">
      <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Mini-Bloco de Impacto Financeiro e Eficiência Operacional */}
        <div className="mb-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {IMPACT_METRICS.map((item) => (
            <div
              key={item.metric}
              className="rounded-xl border border-slate-200/80 bg-white p-6 sm:p-7 xl:p-8 shadow-linear-card transition-all duration-300 hover:border-slate-400 hover:shadow-lg"
            >
              <div
                className={`font-['Plus_Jakarta_Sans'] text-3xl font-extrabold tracking-tight tabular-nums sm:text-4xl xl:text-[40px] ${item.accent}`}
              >
                {item.metric}
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 xl:text-[15px]">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison Header */}
        <div className="max-w-3xl">
          <span className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-50/90 px-2.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#D97706] uppercase">
            COMPARAÇÃO DE MERCADO
          </span>
          <h2 className="mt-3 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl xl:text-4xl">
            Por que operadores e transportadoras estão substituindo planilhas e ERPs engessados
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Sistemas legados custam caro e não entendem a rotina da doca. Planilhas causam furos silenciosos de estoque. O Synkro Manager foi desenhado para o chão de operação.
          </p>
        </div>

        {/* Comparison Table Frame */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-linear-card">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200/80 bg-[#FAFAFA]/80">
                  <th className="w-[24%] px-6 py-4.5 text-xs font-semibold tracking-wide text-slate-500 uppercase">
                    Recurso / Desafio Operacional
                  </th>
                  <th className="w-[23%] px-5 py-4.5 text-sm font-semibold text-slate-700">
                    Planilhas de Excel
                  </th>
                  <th className="w-[24%] px-5 py-4.5 text-sm font-semibold text-slate-700">
                    ERPs Corporativos Tradicionais
                  </th>
                  <th className="w-[29%] border-l border-slate-200/80 bg-slate-50/80 px-6 py-4.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-['Plus_Jakarta_Sans'] text-base font-bold text-[#0F172A]">
                        Synkro Manager
                      </span>
                      <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold tracking-wide text-emerald-700 uppercase">
                        RECOMENDADO
                      </span>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr
                    key={row.challenge}
                    className="transition-colors hover:bg-slate-50/40"
                  >
                    <td className="px-6 py-4 font-semibold text-[#0F172A]">
                      {row.challenge}
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <div className="flex items-start gap-2">
                        <X
                          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                        <span>{row.spreadsheet}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">
                      <div className="flex items-start gap-2">
                        <Minus
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#D97706]"
                          aria-hidden="true"
                        />
                        <span>{row.erp}</span>
                      </div>
                    </td>
                    <td className="border-l border-slate-200/80 bg-slate-50/60 px-6 py-4 font-medium text-[#0F172A]">
                      <div className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#10B981]"
                          aria-hidden="true"
                        />
                        <span>{row.synkro}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer CTA inside Table Card */}
          <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-200/80 bg-[#FAFAFA] px-6 py-5 sm:flex-row sm:items-center">
            <p className="text-sm text-slate-600">
              Pronto para abandonar controles paralelos e operar com rastreio em tempo real na doca?
            </p>
            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center gap-2 rounded-lg bg-[#0F172A] px-5 py-3 text-sm font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-[#1E293B] hover:shadow-[0_6px_18px_rgba(15,23,42,0.18)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
            >
              Quero migrar minha operação para o Synkro
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
