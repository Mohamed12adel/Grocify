import { Route, Routes } from "react-router-dom";
import "./App.css";
import { MainPage } from "./pages/MainPage/mainPage";
import { FruitsPage } from "./pages/FruitsPage/fruitsPage";
import { DairyPage } from "./pages/DairyPage/dairyPage";
import { SeafoodPage } from "./pages/SeafoodPage/seafoodPage";
import { AllProductsPage } from "./pages/AllProductsPage/allProductsPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route
        path="/fruits"
        element={
          <FruitsPage
            image={"./fruits-banner.jpg"}
            title={"Fruits & Veggies"}
          />
        }
      />
      <Route
        path="/dairy"
        element={
          <DairyPage image={"./dairy-banner.jpg"} title={"Dairy & Eggs"} />
        }
      />
      <Route
        path="/seafood"
        element={
          <SeafoodPage
            image={"./seafood-banner.jpg"}
            title={"Meat & SeaFood"}
          />
        }
      />
      <Route
        path="/allproducts"
        element={
          <AllProductsPage image={"./all-banner.jpg"} title={"All Products"} />
        }
      />
    </Routes>
  );
}

export default App;
