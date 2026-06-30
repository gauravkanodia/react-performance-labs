import type { Product } from "./types/product";

export const Products = ({ product }: { product: Product }) => {
  console.log("Rendering productcard for:", product.title); // Log the product being rendered
  return (
    <div className="product">
      <img src={product.thumbnail} alt={product.title} />
      <h2>{product.title}</h2>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <p>Rating: {product.rating}</p>
      <p>Category: {product.category}</p>
    </div>
  );
};
