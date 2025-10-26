import React, { useState, useEffect } from "react";
import axios from "axios";

const Locations = ({ user }) => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingLocation, setEditingLocation] = useState(null);
  const [formData, setFormData] = useState({ name: "" });
  const [error, setError] = useState("");

  useEffect(() => {
    fetchLocations();
  }, []);

  const fetchLocations = async () => {
    try {
      const response = await axios.get("/api/location");
      setLocations(response.data);
    } catch (error) {
      setError("Failed to load locations");
      console.error("Error fetching locations:", error);
    } finally {
      setLoading(false);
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
      if (editingLocation) {
        await axios.put(`/api/location/${editingLocation._id}`, formData);
      } else {
        await axios.post("/api/location", formData);
      }

      setShowModal(false);
      setEditingLocation(null);
      setFormData({ name: "" });
      fetchLocations();
    } catch (error) {
      setError(error.response?.data?.message || "Failed to save location");
    }
  };

  const handleEdit = (location) => {
    setEditingLocation(location);
    setFormData({ name: location.name });
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this location?")) {
      try {
        await axios.delete(`/api/location/${id}`);
        fetchLocations();
      } catch (error) {
        setError("Failed to delete location");
      }
    }
  };

  const openModal = () => {
    setEditingLocation(null);
    setFormData({ name: "" });
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingLocation(null);
    setFormData({ name: "" });
  };

  if (loading) {
    return (
      <div className="text-center" style={{ padding: "50px" }}>
        <div>Loading locations...</div>
      </div>
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1>Location Management</h1>
        <button onClick={openModal} className="btn btn-primary">
          Add New Location
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {locations.length === 0 ? (
        <div className="card text-center">
          <h3>No locations added</h3>
          <p style={{ color: "#666", marginBottom: "20px" }}>
            Create storage locations to organize your food items.
          </p>
          <button onClick={openModal} className="btn btn-primary">
            Add Your First Location
          </button>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Location Name</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {locations.map((location) => (
                <tr key={location._id}>
                  <td>{location.name}</td>
                  <td>{new Date(location.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="d-flex gap-2">
                      <button
                        onClick={() => handleEdit(location)}
                        className="btn btn-secondary"
                        style={{ padding: "5px 10px", fontSize: "12px" }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(location._id)}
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
                {editingLocation ? "Edit Location" : "Add New Location"}
              </h3>
              <button className="modal-close" onClick={closeModal}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Location Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g., Refrigerator, Freezer, Pantry"
                  required
                />
              </div>

              <div className="d-flex gap-2" style={{ marginTop: "20px" }}>
                <button type="submit" className="btn btn-primary">
                  {editingLocation ? "Update Location" : "Add Location"}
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

export default Locations;
