import React from "react";
import {useNavigate} from "react-router-dom";
import "../styles/ProductCard.css";

export default function ProductCard({ name, image, slug }) {
  const navigate = useNavigate();
  return (
    <div className="product-card">
      <img src={image} alt={name} className="product-image" />
      <h3 className="product-name">{name}</h3>
      <button className="product-button" onClick={() => navigate(`/${slug}`)}>
        View Products
      </button>
    </div>
  );
}
