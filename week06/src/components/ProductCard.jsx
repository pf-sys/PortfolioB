function ProductCard({ name, category, stock, availabilityStatus }) {
  return (
    <div className={`product-card ${category === 'beauty' ? 'beauty' : 'fragrance'}`}>

<<<<<<< HEAD
      <h3>{title}</h3>
=======
      <h3>{name}</h3>
>>>>>>> 78fd5a569d22374f912e4e0dc349494848879817

      <span className="stock">Stock: {stock}</span>

      {category === 'beauty'
        ? <span className="badge beauty">Beauty</span>
        : <span className="badge fragrances">Fragrances</span>
      }

      {availabilityStatus === 'Low Stock' && (
        <span className="badge lowstock">Low Stock</span>
      )}

    </div>
  );
}

export default ProductCard;
