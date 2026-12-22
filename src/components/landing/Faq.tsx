import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 border-t border-border py-20 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading
          eyebrow="Student FAQ"
          title="Questions students ask us"
          description="Straight answers about how FutureSkills DNA works, what you can submit and how to read your results."
        />

        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-2xl border border-border bg-card px-5 last:border-b sm:px-6"
            >
              <AccordionTrigger className="gap-4 py-5 text-left text-base font-semibold hover:no-underline">
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
                  {faq.question}
                  {faq.status && (
                    <span className="rounded-full border border-brand/40 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-widest text-brand">
                      {faq.status}
                    </span>
                  )}
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
