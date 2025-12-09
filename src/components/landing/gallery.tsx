import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const galleryImagesIds = [
    "gallery-1",
    "gallery-2",
    "gallery-3",
    "gallery-4",
    "gallery-5",
    "gallery-6",
]

const galleryImages = PlaceHolderImages.filter(p => galleryImagesIds.includes(p.id));

export function Gallery() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
        Our Product in Detail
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
