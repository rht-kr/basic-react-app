import { useState } from "react";

function Product({ index, title, description, price }) {
  const [likes, setLikes] = useState(0);

  return (
    <article className="product-item">
      <div className="product-item__top">
        <span className="comp-tag comp-tag--amber">&lt;Product /&gt;</span>
        <span className="product-item__num">#{String(index).padStart(2, "0")}</span>
      </div>
      <h3 className="product-item__title">{title}</h3>
      <p className="product-item__desc">{description}</p>
      <div className="product-item__actions">
        <span className="product-item__price">{price}</span>
        <button type="button" className="btn-sm" onClick={() => setLikes((n) => n + 1)}>
          ♥ {likes}
        </button>
      </div>
    </article>
  );
}

export default Product;
