import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Faq } from "@/components/landing/Faq";
import { faqs, privacyPolicyFinal, provisionalNotice } from "@/lib/landing-content";

const privacyQuestion = /privacy|private/i;

describe("Provisional privacy answer", () => {
  it("keeps every privacy answer flagged provisional until the final policy is supplied", () => {
    const privacyFaqs = faqs.filter((faq) => privacyQuestion.test(faq.question));

    expect(privacyFaqs.length).toBeGreaterThan(0);
    if (!privacyPolicyFinal) {
      for (const faq of privacyFaqs) {
        expect(faq.provisional).toBe(true);
      }
    }
  });

  it("shows the provisional label on the closed question and the notice with the answer", () => {
    render(<Faq />);

    const question = screen.getByRole("button", { name: privacyQuestion });
    expect(question).toHaveAccessibleName(/Provisional/);
    expect(question).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(question);

    expect(question).toHaveAttribute("aria-expanded", "true");
    const answer = screen.getByRole("region", { name: privacyQuestion });
    expect(within(answer).getByRole("note")).toHaveTextContent(provisionalNotice);
    expect(provisionalNotice).toMatch(/not a final or approved privacy policy/);
  });
});
