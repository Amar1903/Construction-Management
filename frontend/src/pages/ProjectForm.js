import React, { useState } from "react";
import axios from "axios";
import "./ProjectForm.css";

function ProjectForm({ onCancel }) {
  const [formData, setFormData] = useState({
    client_name: "",
    client_contact: "",
    name: "", // ✅ Changed from 'project_name' to 'name'
    location: "",
    status: "",
    estimation_date: "",
    estimation_amount: "",
    start_date: "", // ✅ Changed from 'starting_date' to 'start_date'
    end_date: "", // ✅ Changed from 'ending_date' to 'end_date'
    key_handover: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/save/",
        formData,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      
      console.log("Project saved:", response.data);
      alert("Project created successfully!");
      onCancel();  // Close form on success
    } catch (error) {
      console.error("Error saving project:", error.response ? error.response.data : error.message);
      alert("Failed to create project.");
    }
  };

  return (
    <div className="form-container">
      <form onSubmit={handleSubmit} className="project-form">
      <div className="form-grid">
      <div className="form-group">
          <label htmlFor="name">Project Name:</label>
          <input id="name" type="text" name="name" onChange={handleChange} required className="input-field" />
        </div>

        <div className="form-group">
          <label htmlFor="client_name">Client Name:</label>
          <input id="client_name" type="text" name="client_name" onChange={handleChange} required className="input-field" />
        </div>

        <div className="form-group">
          <label htmlFor="client_contact">Client Contact:</label>
          <input id="client_contact" type="text" name="client_contact" onChange={handleChange} required className="input-field" />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location:</label>
          <input
            id="location"
            type="text"
            name="location"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            name="status"
            onChange={handleChange}
            required
            className="input-field"
          >
            <option value="">Select Status</option>
            <option value="Completed">Completed</option>
            <option value="Yet to be Started">Yet to be Started</option>
            <option value="In-progress">In-Progress</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="estimation_date">Estimation Date:</label>
          <input
            id="estimation_date"
            type="date"
            name="estimation_date"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label htmlFor="estimation_amount">Estimation Amount:</label>
          <input
            id="estimation_amount"
            type="number"
            name="estimation_amount"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label htmlFor="start_date">Starting Date:</label>
          <input
            id="start_date"
            type="date"
            name="start_date"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label htmlFor="end_date">Ending Date:</label>
          <input
            id="end_date"
            type="date"
            name="end_date"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>

        <div className="form-group">
          <label htmlFor="key_handover">Key Handover:</label>
          <input
            id="key_handover"
            type="date"
            name="key_handover"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
      </div><br></br>
        {/* Full-width description field */}
        <div className="form-group full-width">
          <label htmlFor="description">Project Description:</label>
          <textarea
            id="description"
            name="description"
            onChange={handleChange}
            required
            className="input-field"
          />
        </div>
        <div className="button-container">
        <button type="submit" className="submit-button">Submit</button>
        <button type="button" className="cancel-button" onClick={onCancel}>Back</button>
      </div>
      </form>
    </div>
  );
}
export default ProjectForm;
