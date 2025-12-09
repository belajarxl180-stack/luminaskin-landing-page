import Image from "next/image";
import { FadeIn } from "./fade-in";

const galleryImages = [
  { id: 'gallery-1', src: '/images/gallery-image-1.png', alt: 'Skincare product display', hint: 'skincare product' },
  { id: 'gallery-2', src: '/images/gallery-image-2.png', alt: 'Woman applying serum', hint: 'skincare application' },
  { id: 'gallery-3', src: '/images/gallery-image-3.png', alt: 'Collection of skincare bottles', hint: 'skincare packaging' },
  { id: 'gallery-4', src: '/images/gallery-image-4.png', alt: 'Close-up of a serum dropper', hint: 'serum dropper' },
  { id: 'gallery-5', src: '/images/gallery-image-5.png', alt: 'Natural ingredients like leaves and flowers', hint: 'natural skincare' },
  { id: 'gallery-6', src: '/images/gallery-image-6.png', alt: 'Person with healthy, glowing skin', hint: 'healthy skin' },
];

export function Gallery() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-12">
        Our product & life
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {galleryImages.map((image, index) => (
          <FadeIn key={image.id} className="overflow-hidden rounded-xl">
            <Image
              src={image.src}
              alt={image.alt}
              width={400}
              height={400}
              className="aspect-square object-cover w-full h-full transform hover:scale-105 transition-transform duration-300 ease-in-out light-shadow-reveal"
              style={{ transitionDelay: `${index * 100}ms` }}
              data-ai-hint={image.hint}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
