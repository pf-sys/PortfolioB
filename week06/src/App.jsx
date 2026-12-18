import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import ProductStats from './components/ProductStats.jsx';
import './App.css';

// Sample data taken from product API https://dummyjson.com/products — used in Tasks 1–5
const PRODUCTS = [
  { id: 1, title: 'Essence Mascara Lash Princess', category: 'beauty', stock: 5, availabilityStatus: 'In Stock' },
  { id: 2, title: 'Eyeshadow Palette with Mirror', category: 'beauty', stock: 34, availabilityStatus: 'In Stock' },
  { id: 3, title: 'Powder Canister', category: 'beauty', stock: 89, availabilityStatus: 'In Stock' },
  { id: 4, title: 'Red Lipstick', category: 'beauty', stock: 91, availabilityStatus: 'In Stock' },
  { id: 5, title: 'Calvin Klein CK One', category: 'fragrances', stock: 29, availabilityStatus: 'Low Stock' },
  { id: 6, title: 'Chanel Coco Noir Eau De', category: 'fragrances', stock: 58, availabilityStatus: 'Low Stock' },
];

function App() {
  // TODO Task 5: derive beautyProducts here using .filter()
  const beautyProducts = PRODUCTS.filter(product => product.category === 'beauty');

  return (
    <div className="app">
      {/* Warm-up: Header */}
      <Header title="Product Directory" />

      {/* Task 3: main list (replaces the single test card from Task 1) */}
      <ProductList products={PRODUCTS} />

      {/* Task 4: render <ProductStats products={PRODUCTS} /> above the list. */}
      <ProductStats products={PRODUCTS} />
      {/* Task 5: add an <h2>Beauty Products</h2> heading and
          <ProductList products={beautyProducts} /> below the main list. */}
      <h2>Beauty Products</h2>
      <ProductList products={beautyProducts} />
    </div>
  );
}

export default App;