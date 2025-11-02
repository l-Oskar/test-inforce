import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const location = useLocation();
  const isProductPage = location.pathname.startsWith("/product/");

  return (
    <>
      <header className="app-header">
        <h1>Product Shop</h1>
        {isProductPage && (
          <Link className="btn btn-primary" to={"/"}>
            Back
          </Link>
        )}
      </header>
      <main>{children}</main>
    </>
  );
};

export default Layout;
