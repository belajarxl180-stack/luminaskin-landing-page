import { CheckCircle2 } from "lucide-react";

const features = [
  "Safe for sensitive skin",
  "Without parabens, alcohol, fragrance",
  "Already registered with BPOM",
  "Results visible in 7–14 days",
  "Dermatologically tested",
];

export function WhyChooseUs() {
  return (
    <section className="bg-secondary w-full py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline">
          Why Thousands of People Choose Us?
        </h2>
        <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 max-w-4xl mx-auto">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center justify-center sm:justify-start gap-3">
              <CheckCircle2 className="h-6 w-6 text-primary" />
              <span className="text-lg">{feature}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
