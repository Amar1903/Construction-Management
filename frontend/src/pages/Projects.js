import React, { useEffect, useState } from "react";      
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Projects.css";
import "./PageStyles.css";
import ProjectForm from "./ProjectForm";
import Sidebar from "../components/Sidebar";


const Projects = () => {
  const { id } = useParams();  
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeTab, setActiveTab] = useState(null);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [expandProjectsMenu, setExpandProjectsMenu] = useState(false);
  const [materialsData, setMaterialsData] = useState([]);
  const [creditEntries, setCreditEntries] = useState([]); // Table for Credit Entries
  const [debitEntries, setDebitEntries] = useState([]); // Table for Debit Entries
  const totalCredit = creditEntries.reduce((sum, entry) => sum + parseFloat(entry.amount), 0);
  const totalDebit = debitEntries.reduce((sum, entry) => sum + parseFloat(entry.amount), 0);
  const lastClosingBalance = materialsData.length > 0 ? materialsData[materialsData.length - 1].closing_balance : 0;

  const [formData, setFormData] = useState({
    date: "",
    credit: totalCredit,
    credit_remarks: "",
    expenses: totalDebit,
    expenses_remarks: "",
    opening_balance: lastClosingBalance,
  });

  const closingBalance = Number(formData.opening_balance) + totalCredit - totalDebit;

  useEffect(() => {
    setFormData((prevForm) => ({
      ...prevForm,
      credit: totalCredit,
      expenses: totalDebit,
      opening_balance: lastClosingBalance,
    }));
  }, [totalCredit, totalDebit, lastClosingBalance]);

  useEffect(() => {
    if (materialsData.length > 0) {
      setFormData((prevForm) => ({
        ...prevForm,
        opening_balance: materialsData[materialsData.length - 1].closing_balance || 0,
      }));
    } else {
      setFormData((prevForm) => ({
        ...prevForm,
        opening_balance: 0,
      }));
    }
  }, [materialsData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
  };

  useEffect(() => {
    axios.get("http://127.0.0.1:8000/api/projects/")
      .then((response) => setProjects(response.data.projects))
      .catch(() => setError("Error loading project list."));
  }, []);

  const fetchMaterials = (projectId) => {
    axios.get(`http://127.0.0.1:8000/api/material-entry/${projectId}/`)
      .then((materialsResponse) => {
        const materials = materialsResponse.data || [];
        setMaterialsData(materials);
        localStorage.setItem(`materialsData_${projectId}`, JSON.stringify(materials));
      })
      .catch(() => console.error("Error fetching materials"));
  };
    const addCreditEntry = () => {
    if (formData.credit_remarks) {
      setCreditEntries([...creditEntries, { amount: formData.credit, remarks: formData.credit_remarks }]);
      setFormData({ ...formData, credit_remarks: "" });
    }
  };

  const addDebitEntry = () => {
    if (formData.expenses_remarks) {
      setDebitEntries([...debitEntries, { amount: formData.expenses, remarks: formData.expenses_remarks }]);
      setFormData({ ...formData, expenses_remarks: "" });
    }
  };

  useEffect(() => {
    if (id) {
      axios.get(`http://127.0.0.1:8000/api/projects/${id}/`)
        .then(response => {
          setSelectedProject(response.data);
          setExpandProjectsMenu(true);
          const storedMaterials = localStorage.getItem(`materialsData_${id}`);
          if (storedMaterials) {
            setMaterialsData(JSON.parse(storedMaterials));
            setActiveTab("project-materials");
          } else {
            fetchMaterials(id);
            setActiveTab("client");
          }
        })
        .catch(() => setSelectedProject(null));
    } else {
      setSelectedProject(null);
      setExpandProjectsMenu(false);
    }
  }, [id]);

  useEffect(() => {
    if (selectedProject) {
      fetchMaterials(selectedProject.id);
    }
  }, [selectedProject]);

  const handleMaterialsFormSubmit = async (event) => {
    event.preventDefault();
  
    const newEntry = {
      date: formData.date,
      credit: totalCredit, // Use totalCredit from state
      credit_remarks: formData.credit_remarks,
      expenses: totalDebit, // Use totalDebit from state
      expenses_remarks: formData.expenses_remarks,
      opening_balance: formData.opening_balance,
      closing_balance: closingBalance,
      project: selectedProject.id,
    };
  
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/material-entry/save/",
        newEntry
      );
      if (response.status === 201) {
        alert("Material entry saved successfully!");
        fetchMaterials(selectedProject.id); // Refresh materials data
        setFormData({
          date: "",
          credit: 0,
          credit_remarks: "",
          expenses: 0,
          expenses_remarks: "",
          opening_balance: lastClosingBalance,
        });
        setCreditEntries([]); // Clear credit entries
        setDebitEntries([]); // Clear debit entries
      }
    } catch (error) {
      console.error("Error saving material entry:", error);
      alert("Failed to save material entry. Please try again.");
    }
  };

  return (
    <div className="page-container">
      <Sidebar 
        selectedProjectId={selectedProject?.id} 
        selectedProjectName={selectedProject?.name}  
        setActiveTab={setActiveTab} 
        expandProjectsMenu={expandProjectsMenu} 
        onProjectsClick={() => navigate("/projects")}
      />
      
      <div className="page-content">
        
      {!selectedProject && !showForm && (
          <button onClick={() => setShowForm(true)} className="create-project-button">
            Create New Project
          </button>
        )}

        {showForm && <ProjectForm onCancel={() => setShowForm(false)} />}

        {/* ✅ Projects Table */}
        {!showForm && !selectedProject && (
          <div className="table-container">
            <table className="project-table">
              <thead>
                <tr>
                  <th>Project Name</th>
                  <th>Client Name</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {projects.length > 0 ? (
                  projects.map((project) => (
                    <tr key={project.id}>
                      <td>{project.name}</td>
                      <td>{project.client_name}</td>
                      <td>{project.location}</td>
                      <td>{project.status}</td>
                      <td>
                        <button className="view-button" onClick={() => navigate(`/projects/${project.id}`)}>
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5">{error || "No projects found."}</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ✅ Selected Project Details */}
        {selectedProject && (
          <>
            <h2>{selectedProject.name}</h2>
            <div className="table-containers">
              
              {/* ✅ Materials Table */}
              {activeTab === "project-materials" && materialsData.length > 0 && (
                <table className="project-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Opening Balance</th>
                      <th>Credit</th>
                      <th>Credit-Remarks</th>
                      <th>Expenses</th>
                      <th>Expenses-Remarks</th>
                      <th>Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody>
                    {materialsData.map((material, index) => (
                      <tr key={index}>
                        <td>{material.date}</td>
                        <td>{material.opening_balance}</td>
                        <td>{material.credit}</td>
                        <td>{material.credit_remarks}</td>
                        <td>{material.expenses}</td>
                        <td>{material.expenses_remarks}</td>
                        <td>{material.closing_balance}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}

              {/* ✅ Material Entry Form */}
              {activeTab === "activities-materials" && (
                <div className="forms-container">
                  <div className="projects-form">
                <form
                  onSubmit={(e) => handleMaterialsFormSubmit(e, { ...formData, closing_balance: closingBalance })}
                >
                  <div className="form-groups-container">
                    {/* Column 1 */}
                    <div className="forms-column">
                      <div className="form-groups">
                        <label>Date:</label>
                        <input type="date" name="date" value={formData.date} onChange={handleChange} required />
                      </div>
              
                      <div className="form-groups">
                        <label>Credit:</label>
                        <input type="number" name="credit" value={totalCredit} readOnly />
                      </div>
              
                      {/* Credit Amount Entry */}
                      <div className="form-groups">
                        <label>Amount Entry:</label>
                        <input type="number" name="credit" value={formData.credit} onChange={handleChange} />
                      </div>
              
                      <div className="form-groups">
                        <label>Remarks:</label>
                        <input type="text" name="credit_remarks" value={formData.credit_remarks} onChange={handleChange} />
                      </div>
              
                      <button type="button" onClick={addCreditEntry}>Add</button>
              
                      {creditEntries.length > 0 && (
                        <table className="entries-table">
                          <thead>
                            <tr>
                              <th>Amount</th>
                              <th>Remarks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {creditEntries.map((entry, index) => (
                              <tr key={index}>
                                <td>{entry.amount}</td>
                                <td>{entry.remarks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
              
                    {/* Column 2 */}
                    <div className="forms-column">
                    <div className="form-groups">
                        <label>Opening Balance:</label>
                        <input type="number" name="opening_balance" value={lastClosingBalance} readOnly />
                    </div>

                    
                      <div className="form-groups">
                        <label>Expenses/Debit:</label>
                        <input type="number" name="expenses" value={totalDebit} readOnly />
                      </div>
              
                      {/* Debit Amount Entry */}
                      <div className="form-groups">
                        <label>Amount Entry:</label>
                        <input type="number" name="expenses" value={formData.expenses} onChange={handleChange} />
                      </div>
              
                      <div className="form-groups">
                        <label>Remarks:</label>
                        <input type="text" name="expenses_remarks" value={formData.expenses_remarks} onChange={handleChange} />
                      </div>
              
                      <button type="button" onClick={addDebitEntry}>Add</button>
              
                      {debitEntries.length > 0 && (
                        <table className="entries-table">
                          <thead>
                            <tr>
                              <th>Amount</th>
                              <th>Remarks</th>
                            </tr>
                          </thead>
                          <tbody>
                            {debitEntries.map((entry, index) => (
                              <tr key={index}>
                                <td>{entry.amount}</td>
                                <td>{entry.remarks}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  </div>
              
              
                  <div className="form-groups">
                    <label>Closing Balance:</label>
                    <input type="number" name="closing_balance" value={closingBalance} readOnly />
                  </div>
              
                  {/* Submit Button */}
                  <button type="submit">Submit</button>
                </form>
              </div>  
              </div>            
              )}

            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Projects;