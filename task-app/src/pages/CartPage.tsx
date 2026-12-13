import { useAppSelector } from '../app/hooks';
import { selectCartItems } from '../features/cart/cartSelectors';
import CartItemRow from '../components/CartItemRow';
import CartSummary from '../components/CartSummary';

const CartPage = () => {
  const items = useAppSelector(selectCartItems);

  if (items.length === 0) {
    return (
      <div>
        <h1>Your Cart</h1>
        <p className="empty-cart">Your cart is empty.</p>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>
      {items.map(item => (
        <CartItemRow key={item.id} item={item} />
      ))}
      <CartSummary />
    </div>
  );
};

export default CartPage;