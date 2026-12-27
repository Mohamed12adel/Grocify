import { useContext } from "react";
import { Banner } from "../../components/Banner/banner";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navBar";
import { Products } from "../../components/Product/products";
import { ProductContext } from "../../context/Context";
import "./allProductsPage.css";

export function AllProductsPage({ image, title }) {
  const productsData = useContext(ProductContext);

  return (
    <div>
      <NavBar />
      <Banner image={image} title={title} />
      <Products productsData={productsData} />
      <Footer />
    </div>
  );
}
