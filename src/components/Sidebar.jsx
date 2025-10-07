import React from "react";
import { NavLink } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";

import Inventory2Icon from "@mui/icons-material/Inventory2";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import DescriptionIcon from "@mui/icons-material/Description";
import ComputerIcon from "@mui/icons-material/Computer";

import "../css/sidebar.css"; // Import Sidebar styles

const menuItems = [
    { to: "/dashbord", icon: <DashboardIcon style={{ fontSize: 24 }} />, label: "Dashboard" },
    { to: "/add-item", icon: <AddCircleOutlineIcon style={{ fontSize: 24 }} />, label: "Add Item" },
    { to: "/products", icon: <Inventory2Icon style={{ fontSize: 24 }} />, label: "Products" },
    { to: "/orders", icon: <ShoppingCartIcon style={{ fontSize: 24 }} />, label: "Orders" },
    { to: "/customers", icon: <PeopleIcon style={{ fontSize: 24 }} />, label: "Customers" },
    { to: "/reports", icon: <DescriptionIcon style={{ fontSize: 24 }} />, label: "Reports" },
    { to: "/settings", icon: <SettingsIcon style={{ fontSize: 24 }} />, label: "Settings" },

    // { to: "/demo1", icon: <ComputerIcon style={{ fontSize: 24 }} />, label: "Demo 1" },
    // { to: "/demo2", icon: <ComputerIcon style={{ fontSize: 24 }} />, label: "Demo 2" },
];

function Sidebar({ open }) {
    return (
        <aside className={`sidebar ${open ? "expanded" : ""}`}>
            <ul>
                {menuItems.map((item) => (
                    <li key={item.to}>
                        <NavLink
                            to={item.to}
                            end
                            className={({ isActive }) => (isActive ? "active" : "")}
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </aside>
    );
}

export default Sidebar;