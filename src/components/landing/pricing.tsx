import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const plans = [
    {
        name: "Basic",
        price: "Rp 149.000",
        description: "1 Serum",
        isBestSeller: false,
    },
    {
        name: "Best Seller",
        price: "Rp 238.000",
        description: "2 Serums (save 20%)",
        isBestSeller: true,
    },
    {
        name: "Premium Set",
        price: "Rp 357.000",
        description: "3 Serums + bonus",
        isBestSeller: false,
    },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-secondary w-full py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
          Get Your LuminaSkin Today
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card key={plan.name} className={cn("flex flex-col relative", plan.isBestSeller && "border-primary border-2 shadow-lg")}>
              {plan.isBestSeller && (
                  <Badge className="absolute -top-3 right-4">Best Seller</Badge>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-2xl font-headline">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow flex items-center justify-center">
                <p className="text-4xl font-bold">{plan.price}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={plan.isBestSeller ? "default" : "outline"}>
                  Buy Now
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
