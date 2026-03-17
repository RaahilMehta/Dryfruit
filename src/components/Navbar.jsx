import { ShoppingCart, Search } from "lucide-react";
import "../styles/navbar.css";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ cartCount }) {

  const [query, setQuery] = useState("");

  const products = [
    "Almonds",
    "Cashews",
    "Pistachios",
    "Walnuts",
    "Brazil Nuts",
    "Peanuts",
    "Blueberries",
    "Cranberries",
    "Strawberries",
    "Chia",
    "Flax",
    "Pumpkin",
    "Sunflower",
    "Raisins",
    "Anjeer",
    "Apricots",
    "Prunes",
    "Kiwi",
    "Mango",
    "Makhanas"
  ];

  const filteredProducts = products.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <nav className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">HCM</Link>

        <ul className="menu">
          <li>
            <Link to="/">Home</Link>
          </li>

          {/* Mega Dropdown */}
          <li className="dropdown">
            <span className="dropbtn">Categories ▾</span>

            <div className="mega-dropdown">
              <div className="dropdown-column">
                <h4>Nuts</h4>
                <Link to="/category/almonds">Almonds</Link>
                <Link to="/category/cashews">Cashews</Link>
                <Link to="/category/pistachios">Pistachios</Link>
                <Link to="/category/walnuts">Walnuts</Link>
                <Link to="/category/brazil-nuts">Brazil Nuts</Link>
                <Link to="/category/peanuts">Peanuts</Link>
              </div>

              <div className="dropdown-column">
                <h4>Berries</h4>
                <Link to="/category/blueberries">Blueberries</Link>
                <Link to="/category/cranberries">Cranberries</Link>
                <Link to="/category/strawberries">Strawberries</Link>

                <h4>Seeds</h4>
                <Link to="/category/chia">Chia</Link>
                <Link to="/category/flax">Flax</Link>
                <Link to="/category/pumpkin">Pumpkin</Link>
                <Link to="/category/sunflower">Sunflower</Link>
              </div>

              <div className="dropdown-column">
                <h4>Dried Fruits</h4>
                <Link to="/category/raisins">Raisins</Link>
                <Link to="/category/anjeer">Anjeer</Link>
                <Link to="/category/apricots">Apricots</Link>
                <Link to="/category/prunes">Prunes</Link>
                <Link to="/category/kiwi">Kiwi</Link>
                <Link to="/category/mango">Mango</Link>
              </div>

              <div className="dropdown-column">
                <h4>Mixes</h4>
                <Link to="/category/fitness-mix">Fitness Mix</Link>
                <Link to="/category/roasted-party-mix">Roasted Party Mix</Link>
                <Link to="/category/nuts-berries-mix">Nuts & Berries Mix</Link>
                <Link to="/category/berries-mix">Berries Mix</Link>
                <Link to="/category/champion-mix">Champion Mix</Link>
                <Link to="/category/seeds-mix">Seeds Mix</Link>
              </div>

              <div className="dropdown-column">
                <h4>New Launches</h4>
                <Link to="/category/dry-fruit-sweets">Dry Fruit Sweets</Link>
                <Link to="/category/party-snacks">Party Snacks</Link>
                <Link to="/category/makhanas">Makhanas</Link>
              </div>
            </div>
          </li>

          <li>
            <Link to="/gifting">Gifting</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* SEARCH BAR */}
        <div className="search-container">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search dry fruits..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {query && (
            <div className="search-dropdown">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((item, index) => (
                  <Link
                    key={index}
                    to={`/category/${item.toLowerCase().replace(" ", "-")}`}
                    className="search-item"
                  >
                    {item}
                  </Link>
                ))
              ) : (
                <div className="search-item">No results found</div>
              )}
            </div>
          )}
        </div>

        <div className="cart">
          <Link to="/cart"  className="cart-icon">
            <ShoppingCart size={24}/>

            {cartCount > 0 && (
              <span className="cart-count">
                {cartCount > 9 ? "9+" : cartCount}
              </span>
            )}
          </Link>
        </div>

      </div>
    </nav>
  );
}