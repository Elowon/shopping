import { useState } from "react";
import styles from "./ProductCard.module.css";
export function ProductCard({ product, onPurchase, background = "slategray" }) {
  const [stockCount, setStockCount] = useState(product.stockCount);
  const [showMore, setShowMore] = useState(false);

  function handleClick() {
    setStockCount((prevStockCount) => prevStockCount -1);
    onPurchase(product);
  }
  function handleTwoClicks(){
    setStockCount((prevStockCount) => prevStockCount -1);
    setStockCount((prevStockCount) => prevStockCount -1);
  }
  return (
    <article
      className={styles.Container}
      style={{
        background,
      }}
    >
      <h2>{product.title}</h2>
      <img
        src={product.imageSrc}
        alt={product.title}
        width={128}
        height={128}
      />
      <p>Specifications:{" "}
      <button onClick={()=> setShowMore(!showMore)}>{showMore ? "hide" : "show"}</button>
      </p>
      {showMore &&<ul className={styles.Specifications}>
        {product.specifications.map((spec, index) => (
          <li key={index}>{spec}</li>
        ))}
      </ul>}
      <Status stockCount={stockCount} />
      {stockCount > 0 && (
        <><p>price ${product.price}</p>
        <button onClick={handleClick}>Buy</button>
        </>
        
      )}
      {stockCount > 1 &&
      <button onClick={handleTwoClicks}>Buy2</button>}
    </article> 
  );
}
function Status({ stockCount }) {
  const notAvailableTemplate = (
    <p className={styles.NotAvailable}>Items not available</p>
  );
  const availableTemplate = (
    <p className={styles.Available}>{stockCount} Items available</p>
  );

  return stockCount === 0 ? notAvailableTemplate : availableTemplate;
}
