import { useState } from "react";
import { ReviewComponent } from "./reviewComponent";
import "./reviews.css";
import { ChevronRight, ChevronLeft } from "lucide-react";

const VISIBLE = 3;

export function ReviewsSection() {
  const customers = [
    {
      customerImage: "./customer1.webp",
      customerName: "Emily Johnson",
      customerTitle: "Food Blogger",
      starsNumber: 3,
      review:
        "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    },
    {
      customerImage: "./customer2.webp",
      customerName: "David Smith",
      customerTitle: "Chef",
      starsNumber: 4,
      review:
        "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
    },
    {
      customerImage: "./customer3.webp",
      customerName: "Alya Zahra",
      customerTitle: "Model",
      starsNumber: 3,
      review:
        "Shopping online with FreshBasket has saved me so much time. I trust them for my family weekly groceries—always fresh, affordable, and reliable.",
    },
    {
      customerImage: "./customer4.webp",
      customerName: "Carlos Mendes",
      customerTitle: "Fitness Coach",
      starsNumber: 5,
      review:
        "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    },
    {
      customerImage: "./customer5.webp",
      customerName: "Natcha Phongchai",
      customerTitle: "Nutritionist",
      starsNumber: 3,
      review:
        "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    },
  ];

  const [start, setStart] = useState(0);

  function handleNext() {
    setStart((prev) => (prev + 1) % customers.length);
  }

  function handlePrev() {
    setStart((prev) => (prev - 1 + customers.length) % customers.length);
  }

  const visibleReviews = Array.from({ length: VISIBLE }, (_, i) => {
    return customers[(start + i) % customers.length];
  });

  return (
    <div className="reviews-section">
      <div className="customers-title-container">
        <h1 className="customers-title">
          <span>Customers</span> Saying
        </h1>
      </div>
      <div className="reviews-buttons-container">
        <button onClick={handlePrev}>
          <ChevronLeft size={24} color="black" />
        </button>
        <button onClick={handleNext}>
          <ChevronRight size={24} color="black" />
        </button>
      </div>
      <div className="reviews-container">
        {visibleReviews.map((el) => {
          return (
            <ReviewComponent
              customerImage={el.customerImage}
              customerName={el.customerName}
              customerTitle={el.customerTitle}
              starsNumber={el.starsNumber}
              review={el.review}
            />
          );
        })}
      </div>
    </div>
  );
}
