import ProductCard from './ProductCard.jsx';

function ProductList({ products }) {
  if (products.length === 0) {
    return <p className="empty-message">No products found. :c</p>;
  }

  return (
    <div className="product-list">
      {/* Exercise 3: map over the products prop and render a <ProductCard /> for each product.
          Every element in a list needs a unique key prop, so use product.id. */}
      {products.map(product => (
        <ProductCard
          key={product.id}
          title={product.title}
          category={product.category}
          stock={product.stock}
          availabilityStatus={product.availabilityStatus}
        />
      ))}
    </div>
  );
}

export default ProductList;
