import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { format, isAfter, isBefore, addDays } from "date-fns";

const Dashboard = ({ user }) => {
  const [stockItems, setStockItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStockItems();
  }, []);

  const fetchStockItems = async () => {
    try {
      const response = await axios.get("/api/stock");
      setStockItems(response.data);
    } catch (error) {
      setError("Failed to load stock items");
      console.error("Error fetching stock:", error);
    } finally {
      setLoading(false);
    }
  };

  const getExpiringItems = () => {
    const sevenDaysFromNow = addDays(new Date(), 7);
    return stockItems.filter((item) => {
      const expirationDate = new Date(item.expiration);
      return (
        isBefore(expirationDate, sevenDaysFromNow) &&
        isAfter(expirationDate, new Date())
      );
    });
  };

  const getExpiredItems = () => {
    return stockItems.filter((item) => {
      const expirationDate = new Date(item.expiration);
      return isBefore(expirationDate, new Date());
    });
  };

  const getTotalItems = () => {
    return stockItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getUniqueLocations = () => {
    const locations = new Set(stockItems.map((item) => item.location));
    return locations.size;
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "50px" }}>
        <div>Loading dashboard...</div>
      </div>
    );
  }

  const expiringItems = getExpiringItems();
  const expiredItems = getExpiredItems();
  const totalItems = getTotalItems();
  const uniqueLocations = getUniqueLocations();

  return (
    <div>
      <h1 style={{ marginBottom: "30px", color: "#333" }}>
        Welcome back, {user.email}!
      </h1>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h3>Total Items</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#007bff" }}>
            {totalItems}
          </p>
          <p>Items in your inventory</p>
        </div>

        <div className="dashboard-card">
          <h3>Locations</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#28a745" }}>
            {uniqueLocations}
          </p>
          <p>Storage locations</p>
        </div>

        <div className="dashboard-card">
          <h3>Expiring Soon</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#ffc107" }}>
            {expiringItems.length}
          </p>
          <p>Items expiring in 7 days</p>
        </div>

        <div className="dashboard-card">
          <h3>Expired Items</h3>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#dc3545" }}>
            {expiredItems.length}
          </p>
          <p>Items past expiration</p>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {expiringItems.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Items Expiring Soon</h3>
          </div>
          {expiringItems.map((item) => (
            <div key={item._id} className="stock-item expiring">
              <div className="stock-item-header">
                <span className="stock-item-name">{item.name}</span>
                <span className="stock-item-quantity">{item.quantity}</span>
              </div>
              <div className="stock-item-details">
                <span>Location: {item.location}</span>
                <span>
                  Expires: {format(new Date(item.expiration), "MMM dd, yyyy")}
                </span>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "15px" }}>
            <Link to="/stock" className="btn btn-primary">
              Manage Stock
            </Link>
          </div>
        </div>
      )}

      {expiredItems.length > 0 && (
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Expired Items</h3>
          </div>
          {expiredItems.map((item) => (
            <div key={item._id} className="stock-item expired">
              <div className="stock-item-header">
                <span className="stock-item-name">{item.name}</span>
                <span className="stock-item-quantity">{item.quantity}</span>
              </div>
              <div className="stock-item-details">
                <span>Location: {item.location}</span>
                <span>
                  Expired: {format(new Date(item.expiration), "MMM dd, yyyy")}
                </span>
              </div>
            </div>
          ))}
          <div style={{ marginTop: "15px" }}>
            <Link to="/stock" className="btn btn-danger">
              Remove Expired Items
            </Link>
          </div>
        </div>
      )}

      {stockItems.length === 0 && (
        <div className="card text-center">
          <h3>No items in your inventory</h3>
          <p style={{ color: "#666", marginBottom: "20px" }}>
            Start by adding some food items to track their expiration dates.
          </p>
          <Link to="/stock" className="btn btn-primary">
            Add Your First Item
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
