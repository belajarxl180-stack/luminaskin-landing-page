import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Benefits } from "@/components/landing/benefits";
import { WhyChooseUs } from "@/components/landing/why-choose-us";
import { ProductDetails } from "@/components/landing/product-details";
import { HowToUse } from "@/components/landing/how-to-use";
import { BeforeAfter } from "@/components/landing/before-after";
import { Testimonials } from "@/components/landing/testimonials";
import { Gallery } from "@/components/landing/gallery";
import { Pricing } from "@/components/landing/pricing";
import { Faq } from "@/components/landing/faq";
import { Footer } from "@/components/landing/footer";
import { FadeIn } from "@/components/landing/fade-in";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Header />
      <main className="flex-1">
        <FadeIn as="div">
          <Hero />
        </FadeIn>
        <FadeIn>
          <Benefits />
        </FadeIn>
        <FadeIn>
          <WhyChooseUs />
        </FadeIn>
        <FadeIn>
          <ProductDetails />
        </FadeIn>
        <FadeIn>
          <HowToUse />
        </FadeIn>
        <FadeIn>
          <BeforeAfter />
        </FadeIn>
        <FadeIn>
          <Testimonials />
        </FadeIn>
        <FadeIn>
          <Gallery />
        </FadeIn>
        <FadeIn>
          <Pricing />
        </FadeIn>
        <FadeIn>
          <Faq />
        </FadeIn>
      </main>
      <Footer />
    </div>
  );
}
