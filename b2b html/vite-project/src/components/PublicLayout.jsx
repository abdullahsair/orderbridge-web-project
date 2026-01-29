import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Toast from "./Toast";

export default function PublicLayout() {
  return (
    <div id="publicLayout">
      <Navbar />
      <main id="main" tabIndex="-1">
        <div className="content">
            <Outlet />
        </div>
      </main>
      <Footer />
      <Toast />
    </div>
  );
}
