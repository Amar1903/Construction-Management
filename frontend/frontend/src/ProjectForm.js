import { useState } from "react";
import axios from "axios";
import { TextField, Button, Box, Typography, Container, Paper } from "@mui/material";

function ProjectForm() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    start_date: "",
    end_date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://127.0.0.1:8000/api/save/", formData);
      console.log("Project saved:", response.data);
      alert("Project saved successfully!");
    } catch (error) {
      console.error("Error saving project:", error);
      alert("Failed to save project.");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper
        elevation={10}
        sx={{
          padding: 4,
          backgroundColor: "#1e1e2f",
          color: "white",
          borderRadius: 3,
          boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.3)",
        }}
      >
        <Typography variant="h5" gutterBottom sx={{ textAlign: "center", fontWeight: "bold", color: "#00adb5" }}>
          Create New Project
        </Typography>
        <Box component="form" onSubmit={handleSubmit} sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            name="name"
            label="Project Name"
            variant="outlined"
            fullWidth
            required
            onChange={handleChange}
            sx={{ input: { color: "white" }, label: { color: "gray" }, fieldset: { borderColor: "#00adb5" } }}
          />
          <TextField
            name="description"
            label="Project Description"
            variant="outlined"
            fullWidth
            multiline
            rows={4}
            required
            onChange={handleChange}
            sx={{ input: { color: "white" }, label: { color: "gray" }, fieldset: { borderColor: "#00adb5" } }}
          />
          <TextField
            name="start_date"
            type="date"
            fullWidth
            required
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            sx={{ input: { color: "white" }, fieldset: { borderColor: "#00adb5" } }}
          />
          <TextField
            name="end_date"
            type="date"
            fullWidth
            required
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            sx={{ input: { color: "white" }, fieldset: { borderColor: "#00adb5" } }}
          />
          <Button type="submit" variant="contained" sx={{ backgroundColor: "#00adb5", "&:hover": { backgroundColor: "#008c9e" } }}>
            Submit Project
          </Button>
        </Box>
      </Paper>
    </Container>
  );
}

export default ProjectForm;
