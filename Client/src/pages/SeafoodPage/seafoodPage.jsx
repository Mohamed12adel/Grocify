import { useContext } from "react";
import { Banner } from "../../components/Banner/banner";
import { Footer } from "../../components/Footer/footer";
import { NavBar } from "../../components/NavBar/navBar";
import { Products } from "../../components/Product/products";
import { ProductContext } from "../../context/Context";

export function SeafoodPage({ image, title }) {
  const productsData = useContext(ProductContext);
  const seafoodData = productsData.filter((el) => {
    return el.cat_id === 5;
  });
  return (
    <div>
      <NavBar />
      <Banner image={image} title={title} />
      <Products productsData={seafoodData} />
      <Footer />
    </div>
  );
}
