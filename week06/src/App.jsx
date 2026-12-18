import Header from './components/Header.jsx';
<<<<<<< HEAD
import ProductList from './components/ProductList.jsx';
import './App.css'; // Import the stylesheet
=======
import ProductCard from './components/ProductCard.jsx';
import './App.css'; // Import the stylesheet
// TODO Task 3: import ProductList here
>>>>>>> 78fd5a569d22374f912e4e0dc349494848879817
// TODO Task 4: import ProductStats here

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

  return (
    <div className="app">
<<<<<<< HEAD
      {/* Warm-up: Header */}
      <Header title="Product Directory" />

      {/* Task 3: main list (replaces the single test card from Task 1) */}
      <ProductList products={PRODUCTS} />

      {/* Task 4: render <ProductStats products={PRODUCTS} /> above the list. */}

=======
      {/* Warm-up: Header is already imported above.
          Once you complete Header.jsx, render it here: */}
      <Header title="Product Directory" />

      {/* Task 1: render a single <ProductCard /> with hardcoded props to test it. */}
      <ProductCard
        name ="Test Product"
        category="beauty"
        stock={5}
        availabilityStatus="Low Stock"
      />

      {/* Task 3: replace the single card with <ProductList products={PRODUCTS} /> */}

      {/* Task 4: render <ProductStats products={PRODUCTS} /> above the list. */}

>>>>>>> 78fd5a569d22374f912e4e0dc349494848879817
      {/* Task 5: add an <h2>Beauty Products</h2> heading and
          <ProductList products={beautyProducts} /> below the main list. */}
    </div>
  );
}

export default App;