import { Banner } from "../../components/Banner/banner";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navbar";
import { Products } from "../../components/Product/products";

export function DairyPage({ image, title }) {
  const productsData = [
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
  ];
  return (
    <div>
      <NavBar />
      <Banner image={image} title={title} />
      <Products productsData={productsData} />
      <Footer />
    </div>
  );
}
