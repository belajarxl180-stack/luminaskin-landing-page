import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const heroImage = PlaceHolderImages.find(p => p.id === 'hero-product');

export function Hero() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 lg:py-32">
      <div className="grid lg:grid-cols-2 lg:gap-16 items-center">
        <div className="flex flex-col gap-6 lg:gap-8 text-center lg:text-left">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl font-headline">
            ✨ Bright & Healthy Skin in 7 Days
          </h1>
          <p className="max-w-xl mx-auto lg:mx-0 text-lg text-muted-foreground">
            Serum with a natural formula that is safe for sensitive skin & effectively reduces dark spots.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto">
              <Link href="#pricing">Buy Now</Link>
            </Button>
          </div>
          <div className="flex items-center justify-center lg:justify-start gap-4 text-sm font-medium text-foreground/80 mt-4 flex-wrap">
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> BPOM Approved</span>
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Dermatologically Tested</span>
            <span className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Natural Ingredients</span>
          </div>
        </div>
        <div className="mt-12 lg:mt-0 flex justify-center">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              width={600}
              height={600}
              className="rounded-xl shadow-2xl"
              data-ai-hint={heroImage.imageHint}
              priority
            />
          )}
        </div>
      </div>
    </section>
  );
}
