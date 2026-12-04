import { useEffect, useState } from "react";
import { ProductContext } from "./ProductContext";

function ProductContextProvider({ children }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const data = await response.json();
        setProducts(data.products);
      } catch (error) {
        console.log(`Something went wrong ${error}`);
      }
    }
    getData();
  }, []);

  return (
    <ProductContext.Provider value={products}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductContextProvider;