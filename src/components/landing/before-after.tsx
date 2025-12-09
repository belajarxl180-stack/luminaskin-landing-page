import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const beforeImage = PlaceHolderImages.find(p => p.id === 'before-shot');
const afterImage = PlaceHolderImages.find(p => p.id === 'after-shot');

export function BeforeAfter() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-4">
        Real Results in 7–14 Days
      </h2>
      <p className="max-w-2xl mx-auto text-lg text-muted-foreground mb-12">
        Users feel brighter, smoother, and more moisturized skin after regular use.
      </p>
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="flex flex-col items-center gap-2">
            {beforeImage && (
                <Image
                    src={beforeImage.imageUrl}
                    alt={beforeImage.description}
                    width={500}
                    height={500}
                    className="rounded-xl shadow-md"
                    data-ai-hint={beforeImage.imageHint}
                />
            )}
            <p className="font-semibold text-lg mt-2">Before</p>
        </div>
        <div className="flex flex-col items-center gap-2">
            {afterImage && (
                <Image
                    src={afterImage.imageUrl}
                    alt={afterImage.description}
                    width={500}
                    height={500}
                    className="rounded-xl shadow-md"
                    data-ai-hint={afterImage.imageHint}
                />
            )}
            <p className="font-semibold text-lg mt-2">After</p>
        </div>
      </div>
    </section>
  );
}
