import type { CartItem } from '../types/cart';
import { useAppDispatch } from '../app/hooks';
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../features/cart/cartSlice';

interface CartItemRowProps {
  item: CartItem;
}

const CartItemRow = ({ item }: CartItemRowProps) => {
  const dispatch = useAppDispatch();

  return (
    <div className="cart-row">
      <img src={item.image} alt={item.name} />
      <div className="cart-info">
        <h3>{item.name}</h3>
        <p>${item.price.toFixed(2)}</p>
        <p>Subtotal: ${(item.price * item.quantity).toFixed(2)}</p>
      </div>

      <div className="qty-controls">
        <button className="btn btn-outline" onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
        <span>{item.quantity}</span>
        <button className="btn btn-outline" onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
      </div>

      <button className="btn btn-danger" onClick={() => dispatch(removeFromCart(item.id))}>Remove</button>
    </div>
  );
};

export default CartItemRow;