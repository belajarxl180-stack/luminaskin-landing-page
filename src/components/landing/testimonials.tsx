import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const testimonials = [
  {
    name: "Rina",
    avatarId: "testimonial-rina",
    quote: "My acne scars faded in 10 days!",
  },
  {
    name: "Alya",
    avatarId: "testimonial-alya",
    quote: "Light on the skin and absorbs quickly.",
  },
  {
    name: "Dewi",
    avatarId: "testimonial-dewi",
    quote: "My skin is more glowing and soft.",
  },
];

export function Testimonials() {
  return (
    <section className="bg-secondary w-full py-16 sm:py-24">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
          Loved by Our Customers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => {
            const avatarImage = PlaceHolderImages.find(p => p.id === testimonial.avatarId);
            return (
              <Card key={index} className="text-center">
                <CardContent className="pt-6 flex flex-col items-center gap-4">
                  {avatarImage && (
                    <Avatar>
                      <AvatarImage src={avatarImage.imageUrl} alt={testimonial.name} data-ai-hint={avatarImage.imageHint}/>
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  )}
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <blockquote className="italic text-lg">“{testimonial.quote}”</blockquote>
                  <p className="font-semibold">{testimonial.name}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  );
}
