import React from "react";
import "../pages_css/dashboard.css";
import {
  TrendingUp,
  ShoppingCart,
  People,
  AttachMoney,
  PhoneIphone,
  Inventory,
  LocalShipping,
  Star
} from "@mui/icons-material";

export default function Dashboard() {
  // Sample data (now in LKR)
  const stats = [
    { 
      title: "Total Revenue", 
      value: "Rs. 7,890,000", 
      change: "+12.5%", 
      positive: true,
      icon: <AttachMoney className="stat-icon" />
    },
    { 
      title: "Products Sold", 
      value: "1,248", 
      change: "+8.2%", 
      positive: true,
      icon: <PhoneIphone className="stat-icon" />
    },
    { 
      title: "New Customers", 
      value: "324", 
      change: "+5.7%", 
      positive: true,
      icon: <People className="stat-icon" />
    },
    { 
      title: "Pending Orders", 
      value: "28", 
      change: "-2.1%", 
      positive: false,
      icon: <ShoppingCart className="stat-icon" />
    }
  ];

  // Popular products (localized)
  const popularProducts = [
    { name: "Samsung Galaxy A55", sales: 234, revenue: "Rs. 2,450,000", rating: 4.8 },
    { name: "OPPO Reno 12", sales: 189, revenue: "Rs. 1,980,000", rating: 4.6 },
    { name: "Xiaomi Redmi Note 13 Pro", sales: 156, revenue: "Rs. 1,560,000", rating: 4.7 },
    { name: "Apple iPhone 15 Pro", sales: 142, revenue: "Rs. 4,250,000", rating: 4.9 }
  ];

  // Sri Lankan names for recent activities
  const recentActivities = [
    { action: "New order placed", customer: "Fathima Husna", time: "2 min ago", type: "order" },
    { action: "Payment received", customer: "Kasun Perera", time: "10 min ago", type: "payment" },
    { action: "Product restocked", customer: "System", time: "1 hour ago", type: "stock" },
    { action: "Customer review", customer: "Nadeesha Fernando", time: "2 hours ago", type: "review" }
  ];

  return (
    <div className="dashboard-page">
      {/* Header Section */}
      <div className="dashboard-header">
        <div className="header-left">
          <h1>NextGen Mobile Shop Dashboard</h1>
          <p>Welcome back! Here's your store performance in Sri Lanka.</p>
        </div>
        <div className="header-right">
          <button className="btn-primary">
            <TrendingUp style={{ fontSize: 18, marginRight: 8 }} />
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid Section */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-header">
              <div className="stat-info">
                <h3>{stat.title}</h3>
                <div className="stat-value">{stat.value}</div>
              </div>
              <div className={`stat-icon-container ${stat.positive ? 'positive' : 'negative'}`}>
                {stat.icon}
              </div>
            </div>
            <div className={`stat-change ${stat.positive ? 'positive' : 'negative'}`}>
              {stat.change} from last month
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="dashboard-content">
        {/* Popular Products */}
        <div className="content-card">
          <div className="card-header">
            <h3>Popular Products in Sri Lanka</h3>
            <button className="btn-text">View All</button>
          </div>
          <div className="products-list">
            {popularProducts.map((product, index) => (
              <div key={index} className="product-item">
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <div className="product-stats">
                    <span>{product.sales} sold</span>
                    <span>{product.revenue}</span>
                  </div>
                </div>
                <div className="product-rating">
                  <Star style={{ fontSize: 16, color: "#ffc107" }} />
                  <span>{product.rating}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activities */}
        <div className="content-card">
          <div className="card-header">
            <h3>Recent Activities</h3>
            <button className="btn-text">See All</button>
          </div>
          <div className="activities-list">
            {recentActivities.map((activity, index) => (
              <div key={index} className="activity-item">
                <div className="activity-icon">
                  {activity.type === 'order' && <ShoppingCart />}
                  {activity.type === 'payment' && <AttachMoney />}
                  {activity.type === 'stock' && <Inventory />}
                  {activity.type === 'review' && <Star />}
                </div>
                <div className="activity-details">
                  <p className="activity-action">{activity.action}</p>
                  <p className="activity-meta">{activity.customer} • {activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="content-card">
          <div className="card-header">
            <h3>Store Overview</h3>
          </div>
          <div className="quick-stats">
            <div className="quick-stat">
              <LocalShipping className="quick-stat-icon" />
              <div>
                <div className="quick-stat-value">97%</div>
                <div className="quick-stat-label">Orders Delivered</div>
              </div>
            </div>
            <div className="quick-stat">
              <Inventory className="quick-stat-icon" />
              <div>
                <div className="quick-stat-value">42</div>
                <div className="quick-stat-label">Low Stock Items</div>
              </div>
            </div>
            <div className="quick-stat">
              <People className="quick-stat-icon" />
              <div>
                <div className="quick-stat-value">1,245</div>
                <div className="quick-stat-label">Total Customers</div>
              </div>
            </div>
          </div>
        </div>

        {/* Sales Chart */}
        <div className="content-card chart-card">
          <div className="card-header">
            <h3>Sales Overview (LKR)</h3>
            <select className="period-selector">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
              <option>Last 3 months</option>
            </select>
          </div>
          <div className="chart-placeholder">
            <div className="chart-bars">
              {[65, 80, 70, 90, 75, 85, 95].map((height, index) => (
                <div 
                  key={index} 
                  className="chart-bar" 
                  style={{ height: `${height}%` }}
                ></div>
              ))}
            </div>
            <div className="chart-labels">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
