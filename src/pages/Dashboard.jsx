
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [backendStatus, setBackendStatus] = useState("Checking...");
  const [databaseStatus, setDatabaseStatus] = useState("Checking...");
  const [websiteUrl, setWebsiteUrl] = useState("");

  useEffect(() => {
    api.get("/health")
      .then((response) => {
        setBackendStatus(response.data.backend);
        setDatabaseStatus(response.data.database);
      })
      .catch((error) => {
        setBackendStatus("Disconnected");
        setDatabaseStatus("Unknown");
        console.error("Health check failed:", error);
      });
  }, []);

  const handleScan = (event) => {
    event.preventDefault();

    if (!websiteUrl.trim()) {
      alert("Please enter a website URL");
      return;
    }

    alert(`Website scan will be implemented next: ${websiteUrl}`);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>SEO Intelligence</h1>
      <p>Website SEO Audit Platform</p>

      <hr />

      <h2>System Status</h2>
      <p>Backend: {backendStatus}</p>
      <p>Database: {databaseStatus}</p>

      <hr />

      <h2>Website Audit</h2>

      <form onSubmit={handleScan}>
        <input
          type="url"
          placeholder="Enter your website URL"
          value={websiteUrl}
          onChange={(event) => setWebsiteUrl(event.target.value)}
          required
          style={{
            padding: "12px",
            width: "300px"
          }}
        />

        <button
          type="submit"
          style={{
            padding: "12px",
            marginLeft: "10px",
            cursor: "pointer"
          }}
        >
          Scan Website
        </button>
      </form>
    </div>
  );
}

export default Dashboard;
