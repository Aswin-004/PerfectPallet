import Hero from "@/components/sections/Hero";
import FeaturedProducts from "@/components/sections/FeaturedProducts";
import Story from "@/components/sections/Story";
import Categories from "@/components/sections/Categories";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <Story />
      <Categories />
      <CTA />
      <Footer />
    </>
  );
}
