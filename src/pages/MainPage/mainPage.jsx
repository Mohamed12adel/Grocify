import { DiscountSection } from "../../components/discountSection/discount";
import { FirstSection } from "../../components/FirstSection/firstSection";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navbar";
import { ProcessSection } from "../../components/processSection/processes";
import { ProductsScetion } from "../../components/productsSection/productsSection";
import { ReviewsSection } from "../../components/reviewSection/reviews";
import { SecondSection } from "../../components/SecondSection/secondSection";
import { ThirdSection } from "../../components/ThirdSection/thirdSection";
import "./mainPage.css";

export function MainPage() {
  const categoryData = [
    {
      id: 1,
      image: "/fruits-and-veggies.png",
      title: "Fruits & Veggies",
      description:
        "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    },
    {
      id: 2,
      image: "/dairy-and-eggs.png",
      title: "Dairy & Eggs",
      description:
        "Wholesome dairy products and free-range eggs, From creamy milk and yogurt to artisanal cheeses.",
    },
    {
      id: 3,
      image: "/meat-and-seafood.png",
      title: "Meat & SeaFood",
      description:
        "High-quality, responsibly sourced meat and seafood, choose from fresh cuts, maintained options, and more.",
    },
  ];
  const productsData = [
    [
      {
        image: "/strawberry.png",
        title: "Strawberry",
        price: "$3.00",
      },
      {
        image: "/kiwi.png",
        title: "Kiwi",
        price: "$2.05",
      },
      {
        image: "/cabbage.png",
        title: "Cabbage",
        price: "$3.00",
      },
      {
        image: "/eggplant.png",
        title: "Eggplant",
        price: "$4.00",
      },
      {
        image: "/butter.png",
        title: "Butter",
        price: "$3.00",
      },
      {
        image: "/cheese.png",
        title: "Cheese",
        price: "$3.00",
      },
      {
        image: "/beef.png",
        title: "Beef",
        price: "$3.00",
      },
      {
        image: "/chicken-breast.png",
        title: "Chicken Breast",
        price: "$3.00",
      },
    ],
    [
      {
        image: "/strawberry.png",
        title: "Strawberry",
        price: "$3.00",
      },
      {
        image: "/kiwi.png",
        title: "Kiwi",
        price: "$2.05",
      },
      {
        image: "/banana.png",
        title: "Banana",
        price: "$4.00",
      },
      {
        image: "/pineapple.png",
        title: "Pineapple",
        price: "$4.00",
      },
    ],
    [
      {
        image: "/cabbage.png",
        title: "Cabbage",
        price: "$3.00",
      },
      {
        image: "/eggplant.png",
        title: "Eggplant",
        price: "$4.00",
      },
      {
        image: "/broccoli.png",
        title: "Broccoli",
        price: "$4.00",
      },
      {
        image: "/capsicum.png",
        title: "Capsicum",
        price: "$4.00",
      },
      {
        image: "/grapes.png",
        title: "Grapes",
        price: "$4.00",
      },
      {
        image: "/kale.png",
        title: "Kale",
        price: "$4.00",
      },
      {
        image: "/lettuce.png",
        title: "Lettuce",
        price: "$4.00",
      },
    ],
    [
      {
        image: "/butter.png",
        title: "Butter",
        price: "$3.00",
      },
      {
        image: "/cheese.png",
        title: "Cheese",
        price: "$3.00",
      },
      {
        image: "/condensed-milk.png",
        title: "Condensed Milk",
        price: "$4.00",
      },
      {
        image: "/eggs.png",
        title: "Eggs",
        price: "$2.05",
      },
      {
        image: "/milk.png",
        title: "Milk",
        price: "$4.00",
      },
      {
        image: "/ricotta-cheese.png",
        title: "Ricotta Cheese",
        price: "$4.00",
      },
      {
        image: "/slice-cheese.png",
        title: "Slice Cheese",
        price: "$4.00",
      },
      {
        image: "/tofu.png",
        title: "Tofu",
        price: "$4.00",
      },
      {
        image: "/yogurt.png",
        title: "Yogurt",
        price: "$4.00",
      },
    ],
    [
      {
        image: "/beef.png",
        title: "Beef",
        price: "$3.00",
      },
      {
        image: "/chicken-breast.png",
        title: "Chicken Breast",
        price: "$3.00",
      },
      {
        image: "/salmon.png",
        title: "Salmon",
        price: "$4.00",
      },
      {
        image: "/shrimp.png",
        title: "Shrimp",
        price: "$2.05",
      },
      {
        image: "/tilapia.png",
        title: "Tilapia",
        price: "$4.00",
      },
    ],
  ];
  return (
    <div>
      <NavBar />
      <FirstSection />
      <SecondSection categoryData={categoryData} />
      <ThirdSection />
      <ProductsScetion productsData={productsData} />
      <DiscountSection />
      <ProcessSection />
      <ReviewsSection />
      <Footer />
    </div>
  );
}
