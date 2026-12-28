import { ExternalLink, CheckCircle2, Clock, AlertTriangle } from "lucide-react";

const scans = [
  {
    domain: "example.com",
    date: "28 Dec 2026",
    score: 92,
    issues: 8,
    status: "Completed"
  },
  {
    domain: "demo-site.com",
    date: "27 Dec 2026",
    score: 76,
    issues: 24,
    status: "Completed"
  },
  {
    domain: "mywebsite.in",
    date: "26 Dec 2026",
    score: 61,
    issues: 43,
    status: "Completed"
  },
  {
    domain: "sampleblog.com",
    date: "25 Dec 2026",
    score: 0,
    issues: 0,
    status: "Pending"
  }
];

function ScanHistory() {
  return (
    <div className="panel history-panel" id="scan-history">
      <div className="panel-header">
        <div>
          <h3>Recent Website Scans</h3>
          <p>Your latest website audit activity</p>
        </div>

        <button className="text-button">View all</button>
      </div>

      <div className="table-wrapper">
        <table className="scan-table">
          <thead>
            <tr>
              <th>Website</th>
              <th>Scan Date</th>
              <th>SEO Score</th>
              <th>Issues</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {scans.map((scan) => (
              <tr key={scan.domain}>
                <td>
                  <div className="website-cell">
                    <div className="website-icon">W</div>
                    <strong>{scan.domain}</strong>
                  </div>
                </td>

                <td>{scan.date}</td>

                <td>
                  <strong className={
                    scan.score >= 80
                      ? "score-good"
                      : scan.score >= 60
                      ? "score-medium"
                      : "score-low"
                  }>
                    {scan.status === "Pending" ? "—" : `${scan.score}/100`}
                  </strong>
                </td>

                <td>{scan.issues}</td>

                <td>
                  {scan.status === "Completed" ? (
                    <span className="status-badge completed">
                      <CheckCircle2 size={14} />
                      Completed
                    </span>
                  ) : (
                    <span className="status-badge pending">
                      <Clock size={14} />
                      Pending
                    </span>
                  )}
                </td>

                <td>
                  <button
                    className="table-action"
                    aria-label={`View ${scan.domain}`}
                    title="Report details will be added later"
                  >
                    <ExternalLink size={17} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ScanHistory;