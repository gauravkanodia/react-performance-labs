import { useState } from "react";
import { useProducts } from "./hooks/useProducts";
import { SearchBox } from "./searchBox";
import { ProductList } from "./ProductList";
import { Footer } from "./Footer";

function App() {
  const [search, setSearch] = useState<string>("");
  const { products, loading, error } = useProducts();
  console.log("App rendered with products"); // Log the products fetched from the API
  const productsList = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase()),
  );

  if (loading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }
  return (
    <div>
      <SearchBox search={search} setSearch={setSearch} />
      <ProductList products={productsList} />
      <Footer />
    </div>
  );
}

export default App;
