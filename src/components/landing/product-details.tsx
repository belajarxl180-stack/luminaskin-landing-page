import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

const ingredients = [
    { name: "Niacinamide 10%", description: "Brightens & reduces blemishes" },
    { name: "Hyaluronic Acid", description: "Hydrates all day long" },
    { name: "Centella Asiatica", description: "Soothes irritated skin" },
    { name: "Vitamin C", description: "Provides a natural glowing effect" },
];

const detailsImage = PlaceHolderImages.find(p => p.id === 'details-product');

export function ProductDetails() {
  return (
    <section className="container mx-auto px-4 py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="flex justify-center">
            {detailsImage && (
                <Image
                    src={detailsImage.imageUrl}
                    alt={detailsImage.description}
                    width={500}
                    height={500}
                    className="rounded-xl shadow-lg"
                    data-ai-hint={detailsImage.imageHint}
                />
            )}
        </div>
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl font-headline mb-8">
            Serum with Quality Active Ingredients
          </h2>
          <ul className="space-y-6">
            {ingredients.map((ingredient) => (
              <li key={ingredient.name} className="text-lg">
                <p className="font-bold font-headline">{ingredient.name}</p>
                <p className="text-muted-foreground">{ingredient.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
