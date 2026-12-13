import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

const NAV_LINKS = [
  { href: '#controle-fluxo', label: 'Controle de Fluxo' },
  { href: '#relatorios', label: 'Relatórios & Posição' },
  { href: '#ocorrencias', label: 'Ocorrências & Avarias' },
  { href: '#diferenciais', label: 'Diferenciais' },
];

export function Navbar({ onOpenDemoModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1640px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-10 xl:px-12">
        {/* Zone 1: Brand Lockup */}
        <a
          href="#topo"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A]"
        >
          <span className="relative h-9 w-9 overflow-hidden rounded-lg border border-black/[0.08] bg-white shadow-xs shrink-0">
            <img
              src="/assets/aistudio/synkro-logo_74dc4669.png"
              alt="Synkro"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain origin-[50%_34.1%] scale-[3.8]"
            />
          </span>
          <span className="font-['Plus_Jakarta_Sans'] text-[17px] font-bold tracking-tight text-[#0F172A]">
            Synkro Manager
          </span>
        </a>

        {/* Zone 2: Navigation Links (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 xl:gap-9 text-[14px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative whitespace-nowrap shrink-0 py-1 text-slate-600 transition-colors hover:text-[#0F172A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F172A]"
            >
              <span>{link.label}</span>
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-[#0F172A] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#0F172A] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,0.12)] transition-all duration-200 hover:bg-[#1E293B] hover:shadow-[0_4px_12px_rgba(15,23,42,0.18)] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
          >
            Agendar Demonstração
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-slate-200/80 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200/70 bg-white/95 px-4 py-4 backdrop-blur-md lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100/80 hover:text-[#0F172A]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-slate-200/70">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemoModal();
              }}
              className="w-full rounded-lg bg-[#0F172A] px-4 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#1E293B] cursor-pointer"
            >
              Agendar Demonstração
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
