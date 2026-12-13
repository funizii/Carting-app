import {Outlet} from "react-router-dom";
import Navbar from "../components/Navbar";

const MainLayout = () => {
  return (
    <div>
      <header className="site-header">
        <Navbar />
      </header>
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;