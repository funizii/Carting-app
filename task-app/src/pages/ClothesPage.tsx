import { storeProducts } from '../data/products';
import ProductList from '../components/ProductList';

const ClothesPage = () => {
  const clothes = storeProducts.filter(product => product.category === 'clothes');

  return (
    <div>
      <h1>Clothes</h1>
      <ProductList products={clothes} />
    </div>
  );
};

export default ClothesPage;