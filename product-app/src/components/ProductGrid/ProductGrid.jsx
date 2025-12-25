import { useState } from "react";
import { products as initialProducts } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import styles from "./ProductGrid.module.scss";

export default function ProductGrid() {
  const [products, setProducts] = useState(initialProducts);
  return (
    <div>
      <h1 className={styles.title}>Продукты</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
