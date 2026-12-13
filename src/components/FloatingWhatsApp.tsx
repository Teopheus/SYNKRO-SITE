import { buildCommercialWhatsAppUrl } from './RoadmapFaqFooter';

const FLOATING_WHATSAPP_MESSAGE =
  'Olá! Vi a demonstração do Synkro Manager no site e gostaria de tirar uma dúvida sobre a implantação na minha operação.';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildCommercialWhatsAppUrl(FLOATING_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com Especialista no WhatsApp"
      title="Disponível agora"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2.5 rounded-full bg-[#10B981] p-3.5 text-white shadow-xl shadow-emerald-900/20 transition-all duration-300 hover:scale-105 hover:bg-[#059669] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A] sm:px-4 sm:py-3"
    >
      {/* Availability ping indicator */}
      <span
        className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5"
        aria-hidden="true"
      >
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
        <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-white bg-[#34D399]" />
      </span>

      {/* Official WhatsApp SVG Mark */}
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5 shrink-0"
        aria-hidden="true"
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.016-1.297-4.984-4.328-5.141-4.531-.141-.203-1.234-1.641-1.234-3.125s.781-2.219 1.063-2.516c.281-.297.609-.375.813-.375s.406.016.578.016c.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.328.031.531-.094.203-.141.328-.297.5-.156.172-.313.391-.453.516-.156.156-.313.328-.141.625.172.297.781 1.297 1.688 2.109 1.156 1.031 2.141 1.359 2.438 1.5.297.141.469.125.641-.078.172-.203.75-.875.953-1.172.203-.297.406-.25.688-.141.281.109 1.766.828 2.063.984.297.156.5.219.578.344.078.125.078.734-.172 1.438z" />
      </svg>

      <span className="hidden whitespace-nowrap text-sm font-semibold sm:inline">
        Falar com Especialista WMS
      </span>
    </a>
  );
}
