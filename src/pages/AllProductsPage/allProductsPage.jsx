import { Banner } from "../../components/Banner/banner";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navbar";
import { Products } from "../../components/Product/products";
import "./allProductsPage.css";

export function AllProductsPage({ image, title }) {
  const productsData = [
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
