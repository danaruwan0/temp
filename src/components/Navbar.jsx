import React from "react";
import MenuIcon from "@mui/icons-material/Menu";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import "../css/navbar.css"; // Import Navbar styles

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="menu-toggle" onClick={toggleSidebar}>
          <MenuIcon style={{ fontSize: 28, cursor: "pointer" }} />
        </div>
        <h1>Dashboard</h1>
      </div>
      <div className="nav-right">
        <NotificationsNoneIcon style={{ fontSize: 24, cursor: "pointer" }} />
        <AccountCircleIcon style={{ fontSize: 24, marginLeft: 15, cursor: "pointer" }} />
      </div>
    </nav>
  );
}

export default Navbar;