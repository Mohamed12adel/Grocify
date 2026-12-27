import { Footer } from "../../components/Footer/footer";
import { Products } from "../../components/Product/products";
import { NavBar } from "../../components/NavBar/navBar";
import { Banner } from "../../components/Banner/banner";
import { useContext } from "react";
import { ProductContext } from "../../context/Context";

export function FruitsPage({ image, title }) {
  const productsData = useContext(ProductContext);
  const fruitsData = productsData.filter((el) => {
    return el.cat_id === 3;
  });
  return (
    <div>
      <NavBar />
      <Banner image={image} title={title} />
      <Products productsData={fruitsData} />
      <Footer />
    </div>
  );
}
