import { storeProducts } from '../data/products';
import ProductList from '../components/ProductList';

const BagsPage = () => {
  const bags = storeProducts.filter(product => product.category === 'bags');

  return (
    <div>
      <h1>Bags</h1>
      <ProductList products={bags} />
    </div>
  );
};

export default BagsPage;