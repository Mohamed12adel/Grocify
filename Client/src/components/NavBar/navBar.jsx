import { Heart, ShoppingBag } from "lucide-react";
import "./navBar.css";
import { Link } from "react-router";

export function NavBar() {
  return (
    <div className="header">
      <div className="left-header">
        <Link to="/" className="my-link">
          <div className="title">
            Gr<span>O</span>cify
          </div>
        </Link>
      </div>
      <div className="middle-header">
        <div className="home">Home</div>
        <div className="about-us">About Us</div>
        <div className="process">Process</div>
        <div className="contact-us">Contact Us</div>
      </div>
      <div className="right-header">
        <div className="search-bar-container">
          <input className="search-bar" type="text" placeholder="Search" />
          <button className="search-button">
            <img
              className="search-image"
              src="https://supersimple.dev/exercises/youtube/icons/search.svg"
            />
          </button>
        </div>
        <div>
          <Heart />
        </div>
        <div>
          <ShoppingBag />
        </div>
      </div>
    </div>
  );
}
