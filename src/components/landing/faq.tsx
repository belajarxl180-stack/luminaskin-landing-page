import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
    {
        question: "Is it safe for sensitive skin?",
        answer: "Safe, alcohol & fragrance free.",
    },
    {
        question: "When will the results be visible?",
        answer: "7–14 days.",
    },
    {
        question: "Has it been registered with BPOM?",
        answer: "Yes.",
    },
];

export function Faq() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
          Frequently Asked Questions
        </h2>
        <Accordion type="single" collapsible className="w-full text-left">
            {faqs.map((faq, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                    <AccordionTrigger className="text-lg">{faq.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                        {faq.answer}
                    </AccordionContent>
                </AccordionItem>
            ))}
        </Accordion>
      </div>
    </section>
  );
}
