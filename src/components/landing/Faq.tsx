import { TriangleAlert } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs, provisionalLabel, provisionalNotice } from "@/lib/landing-content";
import { SectionHeading } from "./SectionHeading";

const HEADING_ID = "faq-heading";

export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby={HEADING_ID}
      className="scroll-mt-20 border-t border-border py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
        <SectionHeading
          headingId={HEADING_ID}
          eyebrow="Student FAQ"
          title="Questions students ask us"
          description="Straight answers about how FutureSkills DNA works, what you can submit and how to read your results."
        />

        {/* Radix accordion: each question is a button in a heading with aria-expanded and
            aria-controls, each answer a labelled region; Tab, Enter/Space, arrows, Home and End work. */}
        <Accordion type="single" collapsible className="flex flex-col gap-3">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`faq-${index}`}
              className="rounded-2xl border border-border bg-card last:border-b focus-within:border-brand/60"
            >
              <AccordionTrigger className="min-h-14 gap-4 rounded-2xl px-5 py-5 text-left text-base font-semibold outline-hidden hover:no-underline focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-6">
                <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-2">
                  {faq.question}
                  {faq.provisional && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/10 px-2.5 py-0.5 font-mono text-[11px] font-medium uppercase tracking-widest text-brand">
                      <TriangleAlert className="size-3" aria-hidden="true" />
                      <span className="sr-only">Answer status: </span>
                      {provisionalLabel}
                    </span>
                  )}
                </span>
              </AccordionTrigger>
              <AccordionContent className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground sm:px-6 sm:text-base">
                {faq.provisional && (
                  <p
                    role="note"
                    className="mb-4 flex items-start gap-2.5 rounded-xl border border-brand/40 bg-brand/10 px-4 py-3 text-sm font-medium text-foreground"
                  >
                    <TriangleAlert className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                    {provisionalNotice}
                  </p>
                )}
                <p>{faq.answer}</p>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
