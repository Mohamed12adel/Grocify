import "./footer.css";
import { ChevronRight } from "lucide-react";

export function Footer() {
  return (
    <div className="footer-container">
      <div className="first-column">
        <h1>
          Gr<span>O</span>cify
        </h1>
        <h5>
          Bred for a high content of beneficial substances. Our products are all
          fresh and healthy.
        </h5>
        <h5>2026 @ All Rights Reserved</h5>
      </div>
      <div className="second-column">
        <h1>Company</h1>
        <h5>About</h5>
        <h5>FAQ'S</h5>
      </div>
      <div className="third-column">
        <h1>Support</h1>
        <h5>Support Center</h5>
        <h5>Feedback</h5>
        <h5>Contact Us</h5>
      </div>
      <div className="fourth-column">
        <h1>Stay Connected</h1>
        <h5>
          Questions or Feedback?
          <br /> We'd love to hear from you.
        </h5>
        <div className="input-container">
          <input placeholder="Email Address" className="enter-email-input" />
          <button className="enter-email-button">
            <ChevronRight size={24} color="white" />
          </button>
        </div>
      </div>
    </div>
  );
}
