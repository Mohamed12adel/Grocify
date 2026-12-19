import "./valueFeature.css";

export function ValueFeature({ title, description, icon }) {
  const cl =
    title === "Trust" || title === "Always Fresh"
      ? "feature-text reverse value-text"
      : "feature-text value-text";
  return (
    <div className="value-feature">
      <div className={cl}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="feature-icon">{icon}</div>
    </div>
  );
}
