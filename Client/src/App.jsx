import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";
import { MainPage } from "./pages/MainPage/mainPage";
import { FruitsPage } from "./pages/FruitsPage/fruitsPage";
import { DairyPage } from "./pages/DairyPage/dairyPage";
import { SeafoodPage } from "./pages/SeafoodPage/seafoodPage";
import { AllProductsPage } from "./pages/AllProductsPage/allProductsPage";
import { getAllCategories, getAllProducts } from "./data/fetchData";
import { CategoryContext, ProductContext } from "./context/Context";

function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    async function fetchData() {
      try {
        const [productsData, categoriesData] = await Promise.all([
          getAllProducts(),
          getAllCategories(),
        ]);

        setProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        console.log(err);
      }
    }

    fetchData();
  }, []);

  return (
    <CategoryContext.Provider value={categories}>
      <ProductContext.Provider value={products}>
        <Routes>
          <Route path="/" element={<MainPage />} />
          <Route
            path="/fruits"
            element={
              <FruitsPage
                image={"./fruits-banner.webp"}
                title={"Fruits & Veggies"}
              />
            }
          />
          <Route
            path="/dairy"
            element={
              <DairyPage image={"./dairy-banner.webp"} title={"Dairy & Eggs"} />
            }
          />
          <Route
            path="/seafood"
            element={
              <SeafoodPage
                image={"./seafood-banner.webp"}
                title={"Meat & SeaFood"}
              />
            }
          />
          <Route
            path="/allproducts"
            element={
              <AllProductsPage
                image={"./all-banner.jpg"}
                title={"All Products"}
              />
            }
          />
        </Routes>
      </ProductContext.Provider>
    </CategoryContext.Provider>
  );
}

export default App;
