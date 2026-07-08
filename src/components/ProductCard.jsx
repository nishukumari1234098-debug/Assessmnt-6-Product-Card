import React from "react";

function ProductCard({ product, addToCart }) {
  console.log("Rendered:", product.title);

  return (
    <div className="product-card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>

      <p className="price">${product.price}</p>

      <button onClick={() => addToCart(product)}>Add To Cart</button>
    </div>
  );
}

export default React.memo(ProductCard);
