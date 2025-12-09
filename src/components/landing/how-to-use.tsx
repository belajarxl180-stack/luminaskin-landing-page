import { Card, CardContent } from "@/components/ui/card";

const steps = [
  {
    step: "1️⃣",
    title: "Cleanse your face",
  },
  {
    step: "2️⃣",
    title: "Drop 2–3 drops of serum",
  },
  {
    step: "3️⃣",
    title: "Use morning & night",
  },
];

export function HowToUse() {
  return (
    <section className="bg-secondary w-full py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
          Simple Steps to Glowing Skin
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((item, index) => (
            <Card key={index} className="border-0 bg-transparent shadow-none text-center">
              <CardContent className="flex flex-col items-center gap-4 p-0">
                <div className="text-5xl">{item.step}</div>
                <p className="text-xl font-semibold">{item.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-12 text-muted-foreground">
          Use sunscreen for maximum results.
        </p>
      </div>
    </section>
  );
}
