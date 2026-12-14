import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import type { FaqItem } from "./faq-data";

/** Lista de perguntas (ilha `client:visible`). */
export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion
      type="single"
      collapsible
      defaultValue={items[0]?.id}
      className="reveal lg:col-span-7"
    >
      {items.map((item, i) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border-line border-b first:border-t"
        >
          <AccordionTrigger className="group/trigger hover:text-primary data-[state=open]:text-primary items-center gap-6 rounded-none py-6 text-base font-medium hover:no-underline sm:text-lg [&>svg]:size-5">
            <span className="flex items-baseline gap-5">
              <span className="text-subtle font-mono text-xs">
                {String(i + 1).padStart(2, "0")}
              </span>
              {item.title}
            </span>
          </AccordionTrigger>
          <AccordionContent className="text-muted-foreground pb-7 pl-10 text-[0.95rem] leading-relaxed">
            {item.content}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
