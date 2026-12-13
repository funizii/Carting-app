
import { NavLink } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { selectTotalItems } from '../features/cart/cartSelectors';

const Navbar = () => {
  const totalItems = useAppSelector(selectTotalItems);

  return (
    <nav className="navbar">
      <ul className="nav-links">
        <li>
          <NavLink to="/clothes">Clothes</NavLink>
        </li>
        <li>
          <NavLink to="/bags">Bags</NavLink>
        </li>
        <li>
          <NavLink to="/shoes">Shoes</NavLink>
        </li>
        <li>
          <NavLink to="/cart">
            Cart <span className="badge">{totalItems}</span>
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;