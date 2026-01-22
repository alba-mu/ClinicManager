import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import Login from "./pages/Login";
import UserInfo from "./pages/protected/UserInfo";
import ProtectedRoute from "./components/ProtectedRoute";
import Menu from "./components/Menu";
import Footer from "./layout/Footer";
import Header from "./layout/Header";

export default function App() {
  return (
    <>
      <Header />
      <Menu />

      <main className="container d-flex flex-column flex-grow-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<AboutUs />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/user" element={<UserInfo />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </>
  );
}