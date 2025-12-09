import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Sun, Shield, Droplets } from "lucide-react";

const benefits = [
  {
    icon: <Sun className="h-8 w-8 text-primary" />,
    title: "Brighten skin",
    description: "Helps fade dark spots in 7 days.",
  },
  {
    icon: <Shield className="h-8 w-8 text-primary" />,
    title: "Reduce acne",
    description: "Relieves inflammation and accelerates healing.",
  },
  {
    icon: <Droplets className="h-8 w-8 text-primary" />,
    title: "Intensive moisturizing",
    description: "Hydrating without the sticky feeling.",
  },
];

export function Benefits() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((benefit, index) => (
          <Card key={index} className="text-center border-0 shadow-none bg-transparent">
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
