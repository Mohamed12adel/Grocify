import { Footer } from "../../components/Footer/footer";
import { Products } from "../../components/Product/products";
import { NavBar } from "../../components/NavBar/navBar";
import { Banner } from "../../components/Banner/banner";

export function FruitsPage({ image, title }) {
  const productsData = [
    {
      image: "/strawberry.png",
      title: "Strawberry",
      price: "$3.00",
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
      image: "/pineapple.png",
      title: "Pineapple",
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
