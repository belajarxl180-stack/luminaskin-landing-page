import Image from "next/image";

const galleryImages = [
  { id: "gallery-1", src: "/images/gallery-image-1.png", alt: "Skincare product on a reflective surface.", hint: "skincare product" },
  { id: "gallery-2", src: "/images/gallery-image-2.png", alt: "Collection of skincare bottles.", hint: "skincare bottles" },
  { id: "gallery-3", src: "/images/gallery-image-3.png", alt: "Cosmetic product set against a minimal background.", hint: "cosmetic set" },
  { id: "gallery-4", src: "/images/gallery-image-4.png", alt: "Skincare product with a fabric background.", hint: "skincare background" },
  { id: "gallery-5", src: "/images/gallery-image-5.png", alt: "Dropper with serum.", hint: "serum dropper" },
  { id: "gallery-6", src: "/images/gallery-image-6.png", alt: "A collection of various skincare products.", hint: "skincare collection" },
];

export function Gallery() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
        Our product & life
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {galleryImages.map((image) => (
          <div key={image.id} className="overflow-hidden rounded-xl">
            <Image
              src={image.src}
              alt={image.alt}
              width={400}
              height={400}
              className="aspect-square object-cover w-full h-full transform hover:scale-105 transition-transform duration-300 ease-in-out"
              data-ai-hint={image.hint}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
