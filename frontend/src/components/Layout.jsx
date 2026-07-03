import { useState } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <Navbar />
      <Sidebar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className={`main ${menuOpen ? "shift" : ""}`}>
        <Outlet />
      </div>

      <Footer />
    </>
  );
}

export default Layout;
