import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QuickTeam from "./pages/QuickTeam";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/quickteam" element={<QuickTeam />} />
      </Routes>
      <ToastContainer position="bottom-center" autoClose={3000} />
    </>
  );
};

export default App;
