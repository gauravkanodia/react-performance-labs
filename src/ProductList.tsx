import type { Product } from "./types/product";
import { Products } from "./Products";

export function ProductList({ products }: { products: Product[] }) {
  console.log("Rendering ProductList with products"); // Log the products being rendered
  return (
    <div className="product-list">
      {products.map((product) => (
        <Products key={product.id} product={product} />
      ))}
    </div>
  );
}
