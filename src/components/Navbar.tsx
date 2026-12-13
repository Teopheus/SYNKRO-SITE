import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
}

const NAV_LINKS = [
  { href: '#controle-fluxo', label: 'Controle de Fluxo' },
  { href: '#relatorios', label: 'Relatórios & Posição Histórica' },
  { href: '#ocorrencias', label: 'Ocorrências & Avarias' },
  { href: '#diferenciais', label: 'Diferenciais Integrados' },
];

export function Navbar({ onOpenDemoModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Lockup (single line, clean mark) */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2942]"
        >
          <span className="relative h-8 w-8 overflow-hidden rounded-[6px] border border-slate-200 bg-white shrink-0">
            <img
              src="/assets/aistudio/synkro-logo_74dc4669.png"
              alt="Synkro"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain origin-[50%_34.1%] scale-[3.8]"
            />
          </span>
          <span className="font-['Plus_Jakarta_Sans'] text-[17px] font-bold tracking-tight text-[#0F2942]">
            Synkro Manager
          </span>
        </a>

        {/* Zone 2: Navigation Links (desktop) */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-6 text-[13px] font-medium text-slate-600"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 text-slate-600 transition-colors hover:text-[#0F2942] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2942]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDemoModal}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-[#0F2942] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
          >
            Agendar Demonstração Operacional
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#0F2942]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 pt-3 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDemoModal();
              }}
              className="w-full rounded-md bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1E3A8A] cursor-pointer"
            >
              Agendar Demonstração Operacional
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
