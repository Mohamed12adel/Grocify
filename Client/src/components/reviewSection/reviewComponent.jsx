import "./reviewComponent.css";
import { Star } from "lucide-react";

export function ReviewComponent({
  customerImage,
  customerName,
  customerTitle,
  starsNumber,
  review,
}) {
  return (
    <div className="review-container">
      <div className="customer-info">
        <div>
          <img className="customer-image" src={customerImage} loading="lazy" />
        </div>
        <div>
          <h2 className="customer-name">{customerName}</h2>
          <h4 className="customer-title">{customerTitle}</h4>
          <div className="stars">
            {Array.from({ length: starsNumber }, (_, index) => (
              <Star key={index} size={20} color="#ffd502" fill="#ffd502" />
            ))}
          </div>
        </div>
      </div>
      <p className="customer-review">{review}</p>
    </div>
  );
}
