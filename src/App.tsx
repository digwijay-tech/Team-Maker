import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import QuickTeam from "./pages/QuickTeam";
import TeamsDisplay from "./pages/TeamsDisplay";

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/aboutus" element={<AboutUs />} />
        <Route path="/quickteam" element={<QuickTeam />} />
        <Route path="/teams" element={<TeamsDisplay/>}/>
      </Routes>
      <ToastContainer position="bottom-center" autoClose={3000} />
    </>
  );
};

export default App;
