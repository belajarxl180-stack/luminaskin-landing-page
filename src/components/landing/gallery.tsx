import Image from "next/image";
import { FadeIn } from "./fade-in";
import galleryImage1 from '@/public/images/gallery-image-1.png';
import galleryImage2 from '@/public/images/gallery-image-2.png';
import galleryImage3 from '@/public/images/gallery-image-3.png';
import galleryImage4 from '@/public/images/gallery-image-4.png';
import galleryImage5 from '@/public/images/gallery-image-5.png';
import galleryImage6 from '@/public/images/gallery-image-6.png';


const galleryImages = [
  { id: 'gallery-1', src: galleryImage1, alt: 'Skincare product display', hint: 'skincare product' },
  { id: 'gallery-2', src: galleryImage2, alt: 'Woman applying serum', hint: 'skincare application' },
  { id: 'gallery-3', src: galleryImage3, alt: 'Collection of skincare bottles', hint: 'skincare packaging' },
  { id: 'gallery-4', src: galleryImage4, alt: 'Close-up of a serum dropper', hint: 'serum dropper' },
  { id: 'gallery-5', src: galleryImage5, alt: 'Natural ingredients like leaves and flowers', hint: 'natural skincare' },
  { id: 'gallery-6', src: galleryImage6, alt: 'Person with healthy, glowing skin', hint: 'healthy skin' },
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
              className="aspect-square object-cover w-full h-full transform hover:scale-105 transition-transform duration-300 ease-in-out"
              style={{ transitionDelay: `${index * 100}ms` }}
              data-ai-hint={image.hint}
            />
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
