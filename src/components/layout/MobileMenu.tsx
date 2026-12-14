import { useState } from "react";
import { ArrowUpRight, CalendarPlus, Menu } from "lucide-react";
import { Logo, SocialIcon } from "@/components/icons/icons";
import { ActionLink } from "@/components/ui/action-link";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { mainNav, site } from "@/lib/site";

/** Menu lateral do mobile (ilha hidratada só abaixo de `lg`). */
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          className="border-line-strong flex h-9 w-9 items-center justify-center rounded-full border bg-white/4 transition-colors hover:bg-white/8 lg:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-4 w-4" />
        </button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="border-line bg-surface-3 w-full gap-0 p-0 sm:max-w-sm"
      >
        <div className="flex items-center gap-3 px-6 pt-6">
          <Logo className="text-primary h-7 w-auto" />
          <SheetTitle className="text-base font-semibold tracking-tight">
            {site.name}
          </SheetTitle>
        </div>
        <SheetDescription className="sr-only">
          Navegação principal do site
        </SheetDescription>

        <nav aria-label="Menu" className="mt-10 flex-1 px-6">
          <ul className="flex flex-col">
            {mainNav.map((item, i) => (
              <li key={item.href} className="border-line border-b">
                <a
                  href={item.href}
                  onClick={close}
                  className="group flex items-baseline gap-4 py-4"
                >
                  <span className="text-subtle font-mono text-xs">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="group-hover:text-primary text-3xl font-semibold tracking-tight transition-colors">
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-5 p-6">
          <ActionLink
            href={site.booking.general}
            size="lg"
            className="w-full"
            onClick={close}
          >
            <CalendarPlus />
            Agendar uma aula
          </ActionLink>
          <div className="text-muted-foreground flex items-center justify-between text-sm">
            <a
              href={site.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary inline-flex items-center gap-1 transition-colors"
            >
              WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <div className="flex items-center gap-4">
              <a
                href={site.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-primary transition-colors"
              >
                <SocialIcon name="instagram" className="h-4 w-4" />
              </a>
              <a
                href={site.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-primary transition-colors"
              >
                <SocialIcon name="youtube" className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
