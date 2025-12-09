import Image from "next/image";

const galleryImages = [
  { id: "gallery-1", src: "/images/skincare-1.jpg", alt: "Produk skincare di rak" },
  { id: "gallery-2", src: "/images/skincare-2.jpg", alt: "Botol-botol skincare" },
  { id: "gallery-3", src: "/images/skincare-3.jpg", alt: "Set produk kosmetik" },
  { id: "gallery-4", src: "/images/skincare-4.jpg", alt: "Produk skincare dengan latar kain" },
  { id: "gallery-5", src: "/images/skincare-5.jpg", alt: "Pipet dengan serum" },
  { id: "gallery-6", src: "/images/skincare-6.jpg", alt: "Koleksi produk skincare" },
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
            />
          </div>
        ))}
      </div>
    </section>
  );
}
