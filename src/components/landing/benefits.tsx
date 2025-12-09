import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sparkles, Droplets, Zap } from "lucide-react";

const benefits = [
  {
    icon: <Zap className="h-8 w-8 text-[#B76E79]" />,
    title: "Brighten skin",
    description: "Helps fade dark spots in 7 days.",
  },
  {
    icon: <Sparkles className="h-8 w-8 text-[#B76E79]" />,
    title: "Reduce acne",
    description: "Relieves inflammation and accelerates healing.",
  },
  {
    icon: <Droplets className="h-8 w-8 text-[#B76E79]" />,
    title: "Intensive moisturizing",
    description: "Hydrating without the sticky feeling.",
  },
];

export function Benefits() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <Card key={index} className="text-center border-0 shadow-none">
            <CardHeader className="items-center gap-4">
              {benefit.icon}
              <CardTitle className="font-headline">{benefit.title}</CardTitle>
              <CardDescription>{benefit.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </section>
  );
}
