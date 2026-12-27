import "./products.css";
import { ProductComponent } from "./productComponent";

export function Products({ productsData }) {
  return (
    <div className="fruits-container">
      {productsData.map((el) => {
        return (
          <ProductComponent image={el.image} title={el.name} price={el.price} />
        );
      })}
    </div>
  );
}
