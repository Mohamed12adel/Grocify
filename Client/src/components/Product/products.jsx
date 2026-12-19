import "./products.css";
import { ProductComponent } from "./productComponent";

export function Products({ productsData }) {
  return (
    <div className="fruits-container">
      {productsData.map((el) => {
        return (
          <ProductComponent
            key={`${el.title}-${el.price}`}
            image={el.image}
            title={el.title}
            price={el.price}
          />
        );
      })}
    </div>
  );
}
