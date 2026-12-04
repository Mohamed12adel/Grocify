import { FirstSection } from "../../components/FirstSection/firstSection";
import { NavBar } from "../../components/NavBar/navbar";
import { SecondSection } from "../../components/SecondSection/secondSection";
import "./mainPage.css";

export function MainPage() {
  const categoryData = [
    {
      image: "/fruits-and-veggies.png",
      title: "Fruits & Veggies",
      description:
        "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
    },
    {
      image: "/dairy-and-eggs.png",
      title: "Dairy & Eggs",
      description:
        "Wholesome dairy products and free-range eggs, From creamy milk and yogurt to artisanal cheeses.",
    },
    {
      image: "/meat-and-seafood.png",
      title: "Meat & SeaFood",
      description:
        "High-quality, responsibly sourced meat and seafood, choose from fresh cuts, maintained options, and more.",
    },
  ];
  return (
    <div>
      <NavBar />
      <FirstSection />
      <SecondSection categoryData={categoryData} />
    </div>
  );
}
