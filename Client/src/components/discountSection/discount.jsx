import "./discount.css";

export function DiscountSection() {
  return (
    <div className="discount-container">
      <div className="percent">
        <h1>20%</h1>
      </div>
      <div className="banner-info">
        <h1 className="bannertitle">First Order Discount!</h1>
        <p className="banner-description">
          Enjoy an exclusive first order discount on our grocery website! Shop
          fresh essentials and save big on your first purchase. Fast delivery
          and quality guaranteed.
        </p>
        <button className="get-discount-button">Get a Discount</button>
      </div>
      <div className="fresh-fruits-banner-container">
        <img className="fresh-fruits-banner" src="./fresh-fruits.webp" loading="lazy" />
      </div>
    </div>
  );
}
