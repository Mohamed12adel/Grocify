import "./valueSection.css";
import { ValueFeature } from "./valueFeature";
import { Heart, ShieldCheck, Leaf, Sprout } from "lucide-react";

export function ValueSection() {
  return (
    <div className="third-section-container">
      <div className="title-container">
        <h1 className="third-section-title">
          <span>Our</span> Value
        </h1>
      </div>
      <div className="values-container">
        <div className="left-features">
          <ValueFeature
            title={"Trust"}
            description={
              "It is a long established fact that a reader will be distracted by the readable."
            }
            icon={<Heart />}
          />
          <ValueFeature
            title={"Always Fresh"}
            description={
              "It is a long established fact that a reader will be distracted by the readable."
            }
            icon={<ShieldCheck />}
          />
        </div>
        <div className="vegetables-image-container">
          <img
            className="full-vegetables-image"
            src="./basket-full-vegetables.webp"
            loading="lazy"
          />
        </div>
        <div className="right-features">
          <ValueFeature
            title={"Food Safety"}
            description={
              "It is a long established fact that a reader will be distracted by the readable."
            }
            icon={<Leaf />}
          />
          <ValueFeature
            title={"100% Organic"}
            description={
              "It is a long established fact that a reader will be distracted by the readable."
            }
            icon={<Sprout />}
          />
        </div>
      </div>
    </div>
  );
}
