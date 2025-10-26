import React, { useState, useEffect } from "react";
import axios from "axios";
import { format } from "date-fns";

const Stock = ({ user }) => {
  const [stockItems, setStockItems] = useState([]);
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    quantity: "",
    location: "",
    expiration: "",
  });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStockItems();
    fetchLocations();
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

  const fetchLocations = async () => {
    try {
      const response = await axios.get("/api/location");
      setLocations(response.data);
    } catch (error) {
      console.error("Error fetching locations:", error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      if (editingItem) {
        await axios.put(`/api/stock/${editingItem._id}`, formData);
      } else {
        await axios.post("/api/stock", formData);
      }

      setShowModal(false);
      setEditingItem(null);
      setFormData({ name: "", quantity: "", location: "", expiration: "" });
      fetchStockItems();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save item");
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      quantity: item.quantity.toString(),
      location: item.location,
      expiration: format(new Date(item.expiration), "yyyy-MM-dd"),
    });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      try {
        await axios.delete(`/api/stock/${id}`);
        fetchStockItems();
      } catch (error) {
        setError("Failed to delete item");
      }
    }
  };

  const openModal = () => {
    setEditingItem(null);
    setFormData({ name: "", quantity: "", location: "", expiration: "" });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({ name: "", quantity: "", location: "", expiration: "" });
  };

  const isExpiringSoon = (expirationDate) => {
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7);
    return (
      new Date(expirationDate) <= sevenDaysFromNow &&
      new Date(expirationDate) >= new Date()
    );
  };

  const isExpired = (expirationDate) => {
    return new Date(expirationDate) < new Date();
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "50px" }}>
        <div>Loading stock items...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Stock Management</h1>
        <button onClick={openModal} className="btn btn-primary">
          Add New Item
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {stockItems.length === 0 ? (
        <div className="card text-center">
          <h3>No items in your inventory</h3>
          <p style={{ color: "#666", marginBottom: "20px" }}>
            Start by adding some food items to track their expiration dates.
          </p>
          <button onClick={openModal} className="btn btn-primary">
            Add Your First Item
          </button>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Quantity</th>
                <th>Location</th>
                <th>Expiration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {stockItems.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>{item.location}</td>
                  <td>
                    <span
                      style={{
                        color: isExpired(item.expiration)
                          ? "#dc3545"
                          : isExpiringSoon(item.expiration)
                          ? "#ffc107"
                          : "#28a745",
                      }}
                    >
                      {format(new Date(item.expiration), "MMM dd, yyyy")}
                    </span>
                  </td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        onClick={() => handleEdit(item)}
                        className="btn btn-secondary"
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="btn btn-danger"
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">
                {editingItem ? "Edit Item" : "Add New Item"}
              </h3>
              <button className="modal-close" onClick={closeModal}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Item Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="quantity" className="form-label">
                    Quantity
                  </label>
                  <input
                    type="number"
                    id="quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    className="form-input"
                    min="0"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="location" className="form-label">
                    Location
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="expiration" className="form-label">
                  Expiration Date
                </label>
                <input
                  type="date"
                  id="expiration"
                  name="expiration"
                  value={formData.expiration}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="d-flex gap-2" style={{ marginTop: "20px" }}>
                <button type="submit" className="btn btn-primary">
                  {editingItem ? "Update Item" : "Add Item"}
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Stock;
