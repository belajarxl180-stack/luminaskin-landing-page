import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Gallery() {
  const galleryImages = PlaceHolderImages.filter(p => p.id.startsWith('gallery-'));
  
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
        Our product & life
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {galleryImages.map((image) => (
          <div key={image.id} className="overflow-hidden rounded-xl">
            <Image
              src={image.imageUrl}
              alt={image.description}
              width={400}
              height={400}
              className="aspect-square object-cover w-full h-full transform hover:scale-105 transition-transform duration-300 ease-in-out"
              data-ai-hint={image.imageHint}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
