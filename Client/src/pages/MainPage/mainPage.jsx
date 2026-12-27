import { DiscountSection } from "../../components/discountSection/discount";
import { HeroSection } from "../../components/Hero/heroSection";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navbar";
import { ProcessSection } from "../../components/processSection/processes";
import { ProductsScetion } from "../../components/productsSection/productsSection";
import { ReviewsSection } from "../../components/reviewSection/reviews";
import { CategorySection } from "../../components/CategorySection/categorySection";
import { ValueSection } from "../../components/ValueSection/valueSection";
import "./mainPage.css";

export function MainPage() {
  return (
    <div>
      <NavBar />
      <HeroSection />
      <CategorySection />
      <ValueSection />
      <ProductsScetion />
      <DiscountSection />
      <ProcessSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
}
