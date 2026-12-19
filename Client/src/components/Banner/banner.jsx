import "./banner.css";

export function Banner({ image, title }) {
  return (
    <div className="banner">
      <img src={image} alt="Fruits and vegetables" className="banner-image" />
      <h2 className="banner-title">{title}</h2>
    </div>
  );
}
