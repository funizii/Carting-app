import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import ClothesPage from '../pages/ClothesPage';
import BagsPage from '../pages/BagsPage';
import ShoesPage from '../pages/ShoesPage';
import CartPage from '../pages/CartPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/clothes" replace /> },
      { path: 'clothes', element: <ClothesPage /> },
      { path: 'bags', element: <BagsPage /> },
      { path: 'shoes', element: <ShoesPage /> },
      { path: 'cart', element: <CartPage /> },
    ],
  },
]);