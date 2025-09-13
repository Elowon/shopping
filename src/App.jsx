import { Fragment } from "react";
import { ProductList } from "./components/ProductList";
import { ProductCard } from "./components/ProductCard";
import  styles from"./App.module.css";

function App() {
  function handlePurchase(product) {
    alert(`You clicked on ${product.title} which costs $${product.price}`);
  }

  const products = [
    {
      imageSrc: "images/iphone.png",
      title: "Iphone15 pro",
      specifications: [
        "A17 pro chip with 16-core GPU",
        "3x or 5x telephoto camera",
        "Up to 29hours video package",
      ],
      stockCount: 10,
      price: 999,
    },
    {
      imageSrc: "images/airpods.png",
      title: "AirPods Pro 2",
      specifications: [
        "Noise Cancellation",
        "Dust, sweat, and water resistance",
        "Up to 6hours of listening",
      ],
      stockCount: 0,
      price: 249,
    },
    {
      imageSrc: "images/apple-watch.png",
      title: "Apple watch 9",
      specifications: [
        "45mm or 41mm case size",
        "Always-On Retina display",
        "Up to 18hours normal use",
      ],
      stockCount: 6,
      price: 385,
    },
  ];
  return (
    <div className= {styles.App}>
      <ProductList>
        {products.map((product) => (
          <ProductCard
            key={product.title}
            product={product}
            onPurchase={handlePurchase}
          />
        ))}
      </ProductList>
      <h2>Products which costs below $500</h2>
      {products
        .filter(({ price }) => price < 500)
        .map(({ title, price }) => (
          <Fragment key={title}>
            <hr className= {styles.ListDivider} />
            <p className= {styles.ListTitle}>
              {title} cost ${price}
            </p>
          </Fragment>
        ))}
    </div>
  );
}

export default App;
