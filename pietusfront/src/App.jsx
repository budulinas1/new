import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";
import { Home } from "./pages/Home";
import { RegisterPage } from "./pages/RegisterPage";
import { LoginPage } from "./pages/LoginPage";
import { AdminLayout } from "./layouts/AdminLayout";
import { CategoryPanel } from "./components/CategoryPanel";
import { DishPanel } from "./components/DishPanel";
import { AllDishes } from "./components/AllDishes";
import { Cart } from "./components/Cart";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admindashboard" element={<AdminLayout />}>
          <Route index element={<p>welcome to admin panel</p>} />
          <Route path="users" element={<p>Will be users information</p>} />
          <Route path="dishes" element={<DishPanel />} />
          <Route path="categories" element={<CategoryPanel />} />
        </Route>
        <Route path="/alldishes" element={<AllDishes />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
