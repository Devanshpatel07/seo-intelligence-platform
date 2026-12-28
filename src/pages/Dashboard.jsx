import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

import {
  Globe,
  ScanSearch,
  Gauge,
  AlertTriangle,
  ArrowUpRight,
  ShieldCheck
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import StatCard from "../components/StatCard";
import SEOScoreChart from "../components/SEOScoreChart";
import ScanHistory from "../components/ScanHistory";

import { logoutUser } from "../services/authService";

function Dashboard() {
  const navigate = useNavigate();

  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  const [websiteUrl, setWebsiteUrl] = useState("");
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    logoutUser();
    document.body.classList.remove("sidebar-open");
    navigate("/login");
  };

  const handleScan = (event) => {
    event.preventDefault();
    setMessage("");

    const cleanedUrl = websiteUrl.trim();

    if (!cleanedUrl) {
      setMessage("Please enter a website URL.");
      return;
    }

    try {
      const parsedUrl = new URL(
        /^https?:\/\//i.test(cleanedUrl)
          ? cleanedUrl
          : `https://${cleanedUrl}`
      );

      if (!["http:", "https:"].includes(parsedUrl.protocol)) {
        setMessage("Please enter a valid HTTP or HTTPS website.");
        return;
      }

      setWebsiteUrl(parsedUrl.href);
      setMessage(
        "Website URL is valid. The actual website scanning API will be connected on Day 4."
      );
    } catch {
      setMessage("Please enter a valid website URL.");
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar onLogout={handleLogout} />

      <main className="main-content">
        <Header userName={storedUser.name} />

        <div className="dashboard-content" id="overview">

          <section className="welcome-section">
            <div>
              <span className="welcome-label">YOUR SEO WORKSPACE</span>
              <h2>Welcome back, {storedUser.name?.split(" ")[0] || "User"}!</h2>
              <p>Here is what's happening with your SEO performance.</p>
            </div>

            <div className="welcome-date">
              <ShieldCheck size={18} />
              SEO Monitoring Dashboard
            </div>
          </section>

          <section className="stats-grid">

            <StatCard
              title="Total Websites"
              value="12"
              change="+2"
              description="this month"
              icon={Globe}
              color="blue"
            />

            <StatCard
              title="Total Scans"
              value="48"
              change="+12"
              description="this month"
              icon={ScanSearch}
              color="purple"
            />

            <StatCard
              title="Average SEO Score"
              value="82/100"
              change="+8%"
              description="from last month"
              icon={Gauge}
              color="green"
            />

            <StatCard
              title="SEO Issues"
              value="126"
              change="12 critical"
              description="need attention"
              icon={AlertTriangle}
              color="orange"
            />

          </section>

          <section className="dashboard-grid">

            <SEOScoreChart />

            <div className="panel score-panel">
              <div className="panel-header">
                <div>
                  <h3>Overall SEO Health</h3>
                  <p>Average website performance</p>
                </div>
              </div>

              <div className="score-circle">
                <div className="score-circle-inner">
                  <strong>82</strong>
                  <span>out of 100</span>
                </div>
              </div>

              <div className="score-description">
                <span className="score-good">Good performance</span>
                <p>Your sample SEO score is above 80.</p>
              </div>

              <div className="score-legend">
                <div>
                  <span className="legend-dot green-dot"></span>
                  Good: 80–100
                </div>
                <div>
                  <span className="legend-dot yellow-dot"></span>
                  Average: 50–79
                </div>
                <div>
                  <span className="legend-dot red-dot"></span>
                  Poor: 0–49
                </div>
              </div>
            </div>

          </section>

          <section className="panel audit-panel" id="site-audit">
            <div className="audit-heading">
              <div className="audit-icon">
                <ScanSearch size={25} />
              </div>

              <div>
                <h3>Start a Website SEO Audit</h3>
                <p>Enter your website URL to prepare a new SEO analysis.</p>
              </div>
            </div>

            <form className="audit-form" onSubmit={handleScan}>
              <input
                type="text"
                placeholder="https://www.yourwebsite.com"
                value={websiteUrl}
                onChange={(event) => {
                  setWebsiteUrl(event.target.value);
                  setMessage("");
                }}
                aria-label="Website URL"
              />

              <button type="submit">
                <ScanSearch size={18} />
                Prepare Audit
                <ArrowUpRight size={17} />
              </button>
            </form>

            {message && (
              <p className="audit-message" role="status">
                {message}
              </p>
            )}

            <div className="audit-note">
              <ShieldCheck size={16} />
              Actual crawling and SEO analysis will be enabled in Day 4.
            </div>
          </section>

          <ScanHistory />

          <footer className="dashboard-footer">
            <span>© 2026 SEO Intelligence</span>
            <span>Built for smarter SEO decisions.</span>
          </footer>

        </div>
      </main>
    </div>
  );
}

export default Dashboard;