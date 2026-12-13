import {
  AlertCircle,
  CheckCircle2,
  ClipboardCheck,
  FileBarChart2,
  Layers,
  ShieldAlert,
  Truck,
} from 'lucide-react';

const TRADITIONAL_PAINS = [
  {
    title: 'Promessa de estoque já comprometido',
    detail:
      'O ERP mostra 195 caixas no galpão, o comercial fatura de novo e só na hora do carregamento descobrem que a carga já tinha NF-e emitida.',
  },
  {
    title: 'Perda silenciosa de lotes por vencimento',
    detail:
      'Sem FIFO automático na separação, lotes antigos ficam esquecidos no fundo do porta-palete até vencerem e virarem prejuízo na conta do operador.',
  },
  {
    title: 'Planilhas paralelas para controlar avarias',
    detail:
      'Caixas molhadas, latas amassadas e devoluções são anotadas em caderno ou Excel solto, impedindo o repasse justo de custos de retrabalho.',
  },
  {
    title: 'Relatórios que ninguém consegue conferir',
    detail:
      'No fechamento mensal de armazenagem, o saldo do sistema não bate com a contagem física nem há histórico confiável de uma data retroativa.',
  },
];

const SYNKRO_SOLUTIONS = [
  {
    title: 'Separação cirúrgica: Físico vs. Livre',
    detail:
      'Assim que o XML de saída entra na esteira, o saldo é reservado. O galpão vê Físico: 195 | Livre: 0 e nunca vende duas vezes a mesma caixa.',
  },
  {
    title: 'FIFO automático por validade com alertas',
    detail:
      'O separador é direcionado sempre para o lote mais antigo. Alertas em âmbar destacam vencimentos críticos (ex: 28 dias) antes da perda.',
  },
  {
    title: 'Segregação formal e cálculo de retrabalho',
    detail:
      'Toda avaria ou coleta de retorno gera registro auditado com motivo, descarte formal e apuração automática do custo operacional para faturamento.',
  },
  {
    title: 'Posição histórica e precisão de auditoria',
    detail:
      'Consulte a fotografia exata do estoque de qualquer dia do passado e exporte relatórios sintéticos em caixas e quilogramas com um clique.',
  },
];

export function ProblemSolutionAndPillars() {
  return (
    <>
      {/* Section 3: Problem vs Solution */}
      <section className="border-b border-slate-200 bg-[#F8FAFC] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#D97706]">
              Diagnóstico de Chão de Galpão
            </p>
            <h2 className="mt-2 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Por que o ERP administrativo falha dentro do armazém
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Sistemas fiscais nasceram para emitir nota e calcular imposto, não para controlar doca, lote, validade e divergência física em tempo real.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
            {/* Column A: Traditional ERPs */}
            <article className="flex flex-col rounded-lg border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-semibold text-slate-500">
                    Cenário A · Sem WMS Especializado
                  </span>
                  <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0F172A]">
                    Como funciona nos ERPs tradicionais
                  </h3>
                </div>
                <AlertCircle className="h-5 w-5 text-amber-700 shrink-0" aria-hidden="true" />
              </div>

              <ul className="mt-6 flex-1 space-y-5">
                {TRADITIONAL_PAINS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-sm bg-amber-600 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>

            {/* Column B: Synkro Manager */}
            <article className="flex flex-col rounded-lg border border-[#0F2942]/25 bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <span className="text-xs font-semibold text-[#059669]">
                    Cenário B · Operação Padronizada
                  </span>
                  <h3 className="mt-1 font-['Plus_Jakarta_Sans'] text-lg font-bold text-[#0F2942]">
                    Como funciona no Synkro Manager
                  </h3>
                </div>
                <CheckCircle2 className="h-5 w-5 text-[#059669] shrink-0" aria-hidden="true" />
              </div>

              <ul className="mt-6 flex-1 space-y-5">
                {SYNKRO_SOLUTIONS.map((item) => (
                  <li key={item.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 text-[#059669] shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-[#0F172A]">
                        {item.title}
                      </h4>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Section 4: The 4 System Pillars */}
      <section id="controle-fluxo" className="border-b border-slate-200 bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold text-[#D97706]">
              Arquitetura Operacional
            </p>
            <h2 className="mt-2 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Os 4 pilares do controle no Synkro Manager
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Cada módulo foi desenhado para eliminar retrabalho administrativo, dar visibilidade para a diretoria e acelerar a conferência na doca.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Pillar 1 */}
            <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A]">
                    01. Controle de Fluxo
                  </span>
                  <ClipboardCheck className="h-5 w-5 text-[#0F2942]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0F172A]">
                  Fluxo de Entrada e Saída sem atrito
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Importação automática de XMLs de entrada e saída sem digitação manual. Pedidos faturados alimentam a esteira de pendências da doca com separação guiada por FIFO e bloqueio imediato do saldo reservado.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>Leitura de XML NF-e em lote</span>
                    <span className="font-mono font-medium text-[#059669]">Sem redigitação</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Esteira de pendências para conferência</span>
                    <span className="font-mono font-medium text-[#0F2942]">Fila por Doca</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Regra FIFO automática por lote</span>
                    <span className="font-mono font-medium text-amber-800">Alerta 30 dias</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] tabular-nums">
                <span className="text-slate-600">NF-e 048.219 · Lote LT-2609A</span>
                <span className="rounded border border-amber-300 bg-amber-50 px-2 py-0.5 font-medium text-amber-800">
                  Vencimento em 28 dias
                </span>
              </div>
            </article>

            {/* Pillar 2 */}
            <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A]">
                    02. Auditoria e Fechamento
                  </span>
                  <FileBarChart2 className="h-5 w-5 text-[#0F2942]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0F172A]">
                  Central de Relatórios de Auditoria
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Prestação de contas transparente para operações próprias e 3PL. Gere o Relatório Sintético por volume e quilogramas, recupere a Posição Histórica de qualquer data retroativa e apure Picos de Estoque para faturamento.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>Relatório Sintético (Caixas e kg)</span>
                    <span className="font-mono font-medium text-[#0F2942]">PDF / Excel</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Posição Histórica Retroativa</span>
                    <span className="font-mono font-medium text-[#0F2942]">Qualquer data</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Relatório de Picos de Estoque</span>
                    <span className="font-mono font-medium text-[#059669]">Base de cobrança</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] tabular-nums">
                <span className="text-slate-600">Corte retroativo · 15/11/2026</span>
                <span className="rounded border border-slate-300 bg-white px-2 py-0.5 font-medium text-[#0F2942]">
                  Pico: 3.840 pos/palete
                </span>
              </div>
            </article>

            {/* Pillar 3 */}
            <article
              id="ocorrencias"
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A]">
                    03. Qualidade e Custos
                  </span>
                  <ShieldAlert className="h-5 w-5 text-[#0F2942]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0F172A]">
                  Ocorrências, Avarias &amp; Retrabalho
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Chega de misturar produto bom com caixa danificada no saldo livre. Segregue avarias na entrada ou no retorno de entrega, registre descarte formal com trilha de auditoria e calcule o custo de retrabalho para repasse ao depositante.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>Segregação imediata do Saldo Livre</span>
                    <span className="font-mono font-medium text-amber-800">Bloqueio automático</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Descarte formal e devolução de rota</span>
                    <span className="font-mono font-medium text-[#0F2942]">Laudo por NF-e</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Cálculo de retrabalho e reembalagem</span>
                    <span className="font-mono font-medium text-[#059669]">Repasse faturável</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] tabular-nums">
                <span className="text-slate-600">OC-1094 · Reembalagem Stretch</span>
                <span className="rounded border border-slate-300 bg-white px-2 py-0.5 font-medium text-[#0F2942]">
                  Físico: 195 | Livre: 0
                </span>
              </div>
            </article>

            {/* Pillar 4 */}
            <article
              id="diferenciais"
              className="flex flex-col justify-between rounded-lg border border-slate-200 bg-[#F8FAFC] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#1E3A8A]">
                    04. Operação Integrada
                  </span>
                  <Truck className="h-5 w-5 text-[#0F2942]" aria-hidden="true" />
                </div>
                <h3 className="mt-2 font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#0F172A]">
                  Diferenciais Nativos para Transportadoras e 3PL
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Recursos que normalmente exigem sistemas paralelos já vêm nativos no Synkro Manager: controle de ativo de paletes PBR em poder de motoristas e clientes, emissão de notas fiscais avulsas e módulo dedicado de pneus para frotas.
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-200 pt-4 text-xs text-slate-700">
                  <li className="flex items-center justify-between gap-2">
                    <span>Conta-corrente de Paletes PBR</span>
                    <span className="font-mono font-medium text-[#0F2942]">Motorista &amp; Cliente</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Emissão de NF-e avulsa / retorno</span>
                    <span className="font-mono font-medium text-[#0F2942]">Integrado SEFAZ</span>
                  </li>
                  <li className="flex items-center justify-between gap-2">
                    <span>Módulo de Pneus e recapagem</span>
                    <span className="font-mono font-medium text-[#059669]">Vida útil por eixo</span>
                  </li>
                </ul>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 font-mono text-[11px] tabular-nums">
                <span className="flex items-center gap-1.5 text-slate-600">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  Saldo PBR em rota: 142 un
                </span>
                <span className="rounded border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-medium text-[#059669]">
                  Sem planilhas extras
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
