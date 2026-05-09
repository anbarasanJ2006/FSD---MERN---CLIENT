import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="app-container">
      <div className="app-wrapper">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};
export default App
