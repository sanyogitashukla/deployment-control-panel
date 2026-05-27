import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [formData, setFormData] = useState({
    clientName: "",
    domain: "",
    image: "",
  });

  const [deploymentId, setDeploymentId] = useState(null);
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:5000/api/deploy",
      formData
    );

    setDeploymentId(res.data.deployment._id);
    setStatus("Pending");
  };
useEffect(() => {
    if (!deploymentId) return;

    const interval = setInterval(async () => {
      const res = await axios.get(
        `http://localhost:5000/api/status/${deploymentId}`
      );

      setStatus(res.data.deployment.status);

      if ( res.data.deployment.status === "completed" ||
      res.data.deployment.status === "failed") {
        clearInterval(interval);
      }
    }, 2000);
return () => clearInterval(interval);
  }, [deploymentId]);

  return (
  <div className="container">

    <h1 className="title">
      Deployment Control Panel
    </h1>

    <form onSubmit={handleSubmit}>

      <div className="input-group">
        <input
          type="text"
          name="clientName"
          placeholder="Client Name"
          className="input"
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <input
          type="text"
          name="domain"
          placeholder="Domain"
          className="input"
          onChange={handleChange}
        />
      </div>

      <div className="input-group">
        <input
          type="text"
          name="image"
          placeholder="Docker Image"
          className="input"
          onChange={handleChange}
        />
      </div>

      <button type="submit" className="button">
        Deploy
      </button>

    </form>

    {status && (
      <div className="status">
        Deployment Status: {status}
      </div>
    )}

  </div>
);
}
export default App;
