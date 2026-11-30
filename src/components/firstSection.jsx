import "./firstSection.css";

export function FirstSection() {
  return (
    <div className="first-section">
      <div className="text-container">
        <p className="text-1">Export Best Quality...</p>
        <p className="text-2">Tasty Organic</p>
        <p className="text-3">
          <span>Fruits</span> & <span>Veggies</span>
        </p>
        <p className="text-4">In Your City</p>
        <p className="text-5">
          Bred for a high content of benedicial substances. Our products are all
          fresh and healthy
        </p>
        <button className="shop-button">Shop Now</button>
      </div>
      <div>
        <img src="../../public/grocery.png" alt="" className="vegetables" />
      </div>
    </div>
  );
}
