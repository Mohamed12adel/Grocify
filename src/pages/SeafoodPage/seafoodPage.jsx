import { Banner } from "../../components/Banner/banner";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navbar";
import { Products } from "../../components/Product/products";

export function SeafoodPage({ image, title }) {
  const productsData = [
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
