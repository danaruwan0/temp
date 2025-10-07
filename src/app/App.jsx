import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Dashboard from "../pages/Dashboard";
import AddItem from "../pages/AddItem";
import Reports from "../pages/Reports";
import Demo1 from "../pages/Demo1";
import Demo2 from "../pages/Demo2";

import Products from "../pages/products";
import Orders from "../pages/Orders";
import Customers from "../pages/Customers";
import Settings from "../pages/Settings";
import "./App.css"; // Main app styles

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>
      <div className="app">
        <Navbar toggleSidebar={toggleSidebar} />
        <Sidebar open={sidebarOpen} />

        <main className={`content ${sidebarOpen ? "sidebar-open" : ""}`}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashbord" replace />} />
            <Route path="/dashbord" element={<Dashboard />} />
            <Route path="/add-item" element={<AddItem />} />
            <Route path="/reports" element={<Reports />} />


            <Route path="/products" element={<Products />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/settings" element={<Settings />} />



            <Route path="/demo1" element={<Demo1 />} />
            <Route path="/demo2" element={<Demo2 />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;