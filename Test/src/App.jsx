import { Routes, Route } from "react-router-dom";
import Home from "./assets/Page/Home/Home";
import About from "./assets/Page/About/about";
import Register from "./assets/Page/Register/Register";
import Mainlayout from "./assets/Page/layout/MainLayout";
import Inva from "./assets/Page/Inva/inva";
import MainlayoutLogin from "./assets/Page/layout/MainLayoutLogin";
import Login from "./assets/Page/Register/login";
import Role from "./assets/Page/Role/Role"
import ProductPage from "./assets/Page/Product/ProductPage";
import  Category from "./assets/Page/Product/Category";

function App() {
  return (
    <Routes>

      {/* Main Layout */}
      <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="/register" element={<Register/>} />
        <Route path="/Role" element={<Role/>} />
        <Route path="/Category" element={<Category/>} />
        <Route path="/ProductPage" element={<ProductPage/>} />
        
        {/* <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} /> */}
      </Route>

      {/* Auth Layout */}
      <Route path="/" element={<Login />}>
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />

      </Route>

      {/* 404 */}
      <Route path="*" element={<Inva/>} />

    </Routes>
  );
}

export default App;