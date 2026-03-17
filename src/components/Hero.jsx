import PlayImage from "../assets/Play.png";
import "../styles/hero.css"; // make sure you created this file

export default function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
        <button
  className="hero-btn"
  onClick={() => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Shop Now
</button>

      </div>
    </div>
  );
}
