import { storeProducts } from '../data/products';
import ProductList from '../components/ProductList';

const ShoesPage = () => {
  const shoes = storeProducts.filter(product => product.category === 'shoes');

  return (
    <div>
      <h1>Shoes</h1>
      <ProductList products={shoes} />
    </div>
  );
};

export default ShoesPage;