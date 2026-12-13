import { useState } from 'react';
import {
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Users,
  FileCode2,
  Warehouse,
} from 'lucide-react';

export const COMMERCIAL_WHATSAPP_NUMBER = '5511999990000';

export function buildCommercialWhatsAppUrl(customMessage?: string): string {
  const defaultMessage =
    'Olá, gostaria de agendar uma demonstração operacional do Synkro Manager WMS.';
  return `https://wa.me/${COMMERCIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    customMessage ?? defaultMessage
  )}`;
}

interface RoadmapFaqFooterProps {
  onOpenDemoModal: () => void;
  onOpenPolicyModal: () => void;
}

const ROADMAP_STEPS = [
  {
    step: 'Passo 01',
    timeframe: 'Horas 0 a 6',
    title: 'Cadastro da empresa e usuários com papéis definidos',
    description:
      'Configuramos sua estrutura multi-empresa, depositantes e permissões claras para Operador de Doca, Admin e Gestor Logístico sem misturar alçadas.',
    roles: [
      'Operador (Conferência e Separação)',
      'Admin (XMLs e Cadastros)',
      'Gestor (Auditoria e Custos)',
    ],
    icon: Users,
  },
  {
    step: 'Passo 02',
    timeframe: 'Horas 6 a 24',
    title: 'Configuração do recebimento automático de XMLs',
    description:
      'Integramos o fluxo de entrada e saída via XML de NF-e e subimos o inventário inicial com lotes, validades e separação entre saldo Físico e Livre.',
    roles: [
      'Leitura automática NF-e',
      'Carga inicial de lotes FIFO',
      'Regras de alerta por validade',
    ],
    icon: FileCode2,
  },
  {
    step: 'Passo 03',
    timeframe: 'Horas 24 a 48',
    title: 'Equipe treinada no galpão com foco em agilidade',
    description:
      'Treinamento prático direto na operação de doca: conferência rápida de saídas pendentes, registro de avarias, controle de paletes PBR e emissão do primeiro fechamento.',
    roles: [
      'Treinamento operacional de doca',
      'Simulação de ocorrência/avaria',
      'Virada assistida em produção',
    ],
    icon: Warehouse,
  },
];

const FAQ_ITEMS = [
  {
    question: 'O sistema substitui o ERP fiscal do meu cliente?',
    answer:
      'Não. O Synkro Manager atua como camada especializada de WMS operacional no armazém e conversa com o ERP do seu cliente ou da sua transportadora via importação automática de XMLs de NF-e. O ERP continua cuidando da contabilidade e dos impostos; o Synkro garante que o galpão execute exatamente o que foi faturado, com lote, validade e avaria sob controle.',
  },
  {
    question: 'Como funciona o cálculo de Estoque Físico vs. Estoque Livre?',
    answer:
      'Estoque Físico é tudo o que está fisicamente dentro do porta-palete no galpão. Estoque Livre é o saldo realmente disponível para novos pedidos, calculado automaticamente como: Físico menos as caixas reservadas em XMLs de saída pendentes de embarque menos as caixas segregadas por avaria. Se há 195 caixas no galpão, mas todas estão comprometidas em uma NF-e em separação, o sistema exibe Físico: 195 | Livre: 0.',
  },
  {
    question: 'Consigo auditar o estoque de 30 dias atrás para prestação de contas?',
    answer:
      'Sim. A funcionalidade de Posição Histórica reconstrói o saldo exato de qualquer SKU e depositante em qualquer data retroativa, preservando entradas, saídas conferidas e ocorrências até aquele corte. Isso elimina discussões no fechamento mensal de armazenagem e permite gerar o Relatório de Picos de Estoque com rastreabilidade completa.',
  },
  {
    question: 'Como o sistema trata produtos avariados ou recolhidos da carga?',
    answer:
      'Qualquer caixa danificada no recebimento, na movimentação interna ou em retorno de entrega é registrada como ocorrência vinculada à NF-e e movida para saldo segregado, saindo na hora do Estoque Livre. Você pode documentar o descarte formal com auditoria ou registrar serviços de retrabalho e reembalagem com cálculo automático do custo operacional para repasse ao cliente.',
  },
  {
    question: 'Como funciona a entrada automática de notas de saída por e-mail?',
    answer:
      'Seu cliente ou depositante envia o XML da NF-e emitida diretamente por e-mail para o canal dedicado da operação. O Synkro Manager captura o arquivo automaticamente, processa os itens, lotes e pesos e já lança a nota como saída pendente na esteira da doca, bloqueando o Estoque Livre na hora. Sem digitação manual, o conferente do armazém só precisa fazer a conferência física e validar o embarque real.',
  },
  {
    question: 'Meus clientes ou depositantes podem acompanhar a operação no sistema?',
    answer:
      'Sim. O operador logístico pode liberar logins exclusivos no Portal do Depositante com acesso 100% somente leitura (read-only). Seu cliente consulta em tempo real entradas, saídas, saldo Físico vs. Livre, lotes, cargas segregadas, laudos de ocorrências/avarias e relatórios sintéticos — com garantia total de segurança de que não pode criar, alterar ou apagar nenhum dado do sistema.',
  },
];

export function RoadmapFaqFooter({
  onOpenDemoModal,
  onOpenPolicyModal,
}: RoadmapFaqFooterProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number>(0);

  return (
    <>
      {/* Section 6: 48h Onboarding Roadmap */}
      <section className="border-b border-slate-200/80 bg-[#FAFAFA] py-16 lg:py-24">
        <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-[13px] xl:text-[14px] font-semibold tracking-tight text-[#D97706]">
                Roteiro de Implantação Ágil
              </p>
              <h2 className="mt-2.5 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl xl:text-4xl">
                Operação rodando no galpão em menos de 48 horas
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Sem parar o armazém e sem treinamentos complexos. O Synkro Manager foi estruturado para entrar em produção no ritmo real da sua doca.
              </p>
            </div>

            <div className="flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-50/70 px-5 py-4 shadow-2xs lg:max-w-lg">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <p className="text-xs leading-relaxed text-slate-700 sm:text-[13px]">
                <strong className="font-semibold text-[#0F172A]">
                  Virada sem paralisação:
                </strong>{' '}
                rodamos em paralelo ou em um cliente piloto nos primeiros 14 dias sem risco para sua expedição diária.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 lg:grid-cols-3">
            {ROADMAP_STEPS.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.step}
                  className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-white p-6 sm:p-7 xl:p-8 shadow-linear-card transition-all duration-300 hover:border-slate-400 hover:shadow-lg"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 border-b border-slate-200/70 pb-4">
                      <div className="flex items-center gap-2 font-mono text-xs xl:text-[13px]">
                        <span className="font-semibold text-[#0F172A]">{item.step}</span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="font-medium text-[#D97706]">{item.timeframe}</span>
                      </div>
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-700">
                        <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      </span>
                    </div>

                    <h3 className="mt-4 font-['Plus_Jakarta_Sans'] text-lg xl:text-xl font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm xl:text-[15px] leading-relaxed text-slate-600">
                      {item.description}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200/70 pt-4 text-xs xl:text-[13px] font-medium text-slate-700">
                    {item.roles.map((role) => (
                      <li key={role} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0F172A]" aria-hidden="true" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 7: Operational FAQ */}
      <section className="border-b border-slate-200/80 bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-[1640px] px-4 sm:px-6 lg:px-10 xl:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-[13px] xl:text-[14px] font-semibold tracking-tight text-[#D97706]">
                Dúvidas Operacionais Frequentes
              </p>
              <h2 className="mt-2.5 text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl xl:text-4xl">
                Perguntas diretas de quem toca armazém todo dia
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-[17px]">
                Respostas práticas sobre integração via XML, separação de saldo Físico vs. Livre, auditoria retroativa e controle formal de avarias.
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-slate-200/80 overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-linear-card">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div key={item.question}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4.5 text-left transition-colors hover:bg-slate-50/70 sm:px-6 cursor-pointer"
                    >
                      <span className="font-['Plus_Jakarta_Sans'] text-sm font-semibold text-[#0F172A] sm:text-base xl:text-[17px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-4.5 w-4.5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#0F172A]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 bg-[#FAFAFA] px-5 py-4.5 text-sm xl:text-[15px] leading-relaxed text-slate-600 sm:px-6">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Final CTA & Institutional Footer */}
      <section className="bg-[#0F172A] py-16 text-white lg:py-22">
        <div className="mx-auto flex max-w-[1640px] flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-10 xl:px-12">
          <div className="max-w-3xl">
            <h2 className="text-balance font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-white sm:text-3xl xl:text-4xl">
              Pronto para ter controle absoluto do que entra, fica e sai do seu armazém?
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-[17px]">
              Converse diretamente com um especialista de implantação logística ou agende uma demonstração com os seus próprios XMLs de NF-e.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href={buildCommercialWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#10B981] px-5.5 py-3.5 text-sm xl:text-[15px] font-semibold text-white shadow-xs transition-colors hover:bg-[#059669] whitespace-nowrap shrink-0"
            >
              <MessageCircle className="h-4.5 w-4.5" aria-hidden="true" />
              Falar no WhatsApp Comercial
            </a>

            <button
              type="button"
              onClick={onOpenDemoModal}
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-5.5 py-3.5 text-sm xl:text-[15px] font-semibold text-white transition-colors hover:bg-white/10 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Agendar Demonstração
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200/80 bg-white py-10 text-[13px] text-slate-600">
        <div className="mx-auto flex max-w-[1640px] flex-col justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-10 xl:px-12">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/synkro-logo_74dc4669.png"
              alt="Logotipo Synkro Manager"
              referrerPolicy="no-referrer"
              className="h-12 w-12 rounded-lg border border-slate-200/80 bg-white object-contain p-0.5 shrink-0"
            />
            <div>
              <div className="font-['Plus_Jakarta_Sans'] text-[15px] font-bold text-[#0F172A]">
                Synkro Manager · WMS Operacional
              </div>
              <p className="mt-0.5 text-slate-500">
                Arquitetura multi-empresa com isolamento por CNPJ e trilha de auditoria.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button
              type="button"
              onClick={onOpenPolicyModal}
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 hover:text-[#0F172A] hover:underline cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 text-[#10B981]" aria-hidden="true" />
              Privacidade &amp; Segurança Multi-Empresa
            </button>
            <a
              href="mailto:suporte@synkromanager.com.br"
              className="font-medium text-slate-600 hover:text-[#0F172A] hover:underline"
            >
              Suporte: suporte@synkromanager.com.br
            </a>
            <span className="text-slate-400">
              © 2026 Synkro Manager Tecnologia Logística
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}
