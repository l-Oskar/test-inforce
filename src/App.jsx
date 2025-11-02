import { Routes, Route } from "react-router-dom";
import ProductListPage from "./pages/ProductListPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import Layout from "./components/layout";

function App() {
  return (
    <>
      <Layout>
        <div className="App">
          <main className="app-main">
            <Routes>
              <Route path="/" element={<ProductListPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </main>
        </div>
      </Layout>
    </>
  );
}

export default App;
