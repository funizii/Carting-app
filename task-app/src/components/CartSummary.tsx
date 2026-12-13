import { useAppDispatch, useAppSelector } from '../app/hooks';
import { selectTotalItems, selectTotalPrice } from '../features/cart/cartSelectors';
import { clearCart } from '../features/cart/cartSlice';

const CartSummary = () => {
  const dispatch = useAppDispatch();
  const totalItems = useAppSelector(selectTotalItems);
  const totalPrice = useAppSelector(selectTotalPrice);

  return (
    <div className="cart-summary">
      <h2>Order Summary</h2>
      <p>Items: {totalItems}</p>
      <p>Total: ${totalPrice.toFixed(2)}</p>
      <button className="btn btn-danger" onClick={() => dispatch(clearCart())}>Clear cart</button>
    </div>
  );
};

export default CartSummary;