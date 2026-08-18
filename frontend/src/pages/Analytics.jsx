import { useEffect, useState } from "react";
import { getStoredProducts } from "../services/api";

import {
  Analytics as AnalyticsIcon,
  Inventory2,
  WarningAmber,
  CheckCircle,
  TrendingDown,
} from "@mui/icons-material";

function Analytics() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getStoredProducts();
      setProducts(data);
    } catch (error) {
      console.error("Failed to load analytics:", error);
    }
  };

  const totalProducts = products.length;

  const lowRisk = products.filter(
    (item) =>
      item.riskLevel === "LOW" ||
      (item.spoilageRisk != null && item.spoilageRisk < 30)
  ).length;

  const mediumRisk = products.filter(
    (item) =>
      item.riskLevel === "MEDIUM" ||
      (item.spoilageRisk != null &&
        item.spoilageRisk >= 30 &&
        item.spoilageRisk < 70)
  ).length;

  const highRisk = products.filter(
    (item) =>
      item.riskLevel === "HIGH" ||
      (item.spoilageRisk != null && item.spoilageRisk >= 70)
  ).length;

  const averageRisk =
    products.length > 0
      ? Math.round(
          products.reduce(
            (total, item) => total + (item.spoilageRisk || 0),
            0
          ) / products.length
        )
      : 0;

  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}

      <div style={{ marginBottom: "28px" }}>
        <h1
          style={{
            margin: 0,
            fontSize: "28px",
            fontWeight: "750",
            color: "#172033",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <AnalyticsIcon
            style={{
              color: "#2563eb",
              fontSize: "30px",
            }}
          />

          Analytics
        </h1>

        <p
          style={{
            margin: "6px 0 0",
            color: "#64748b",
            fontSize: "14px",
          }}
        >
          Overview of inventory health and AI-based spoilage analysis.
        </p>
      </div>

      {/* SUMMARY CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "18px",
          marginBottom: "25px",
        }}
      >
        <StatCard
          title="Total Products"
          value={totalProducts}
          subtitle="Currently stored"
          icon={<Inventory2 />}
          color="#2563eb"
        />

        <StatCard
          title="Low Risk"
          value={lowRisk}
          subtitle="Safe products"
          icon={<CheckCircle />}
          color="#16a34a"
        />

        <StatCard
          title="Medium Risk"
          value={mediumRisk}
          subtitle="Needs monitoring"
          icon={<TrendingDown />}
          color="#f59e0b"
        />

        <StatCard
          title="High Risk"
          value={highRisk}
          subtitle="Requires attention"
          icon={<WarningAmber />}
          color="#ef4444"
        />
      </div>

      {/* MAIN ANALYTICS GRID */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* RISK DISTRIBUTION */}

        <div style={cardStyle}>
          <div style={cardHeaderStyle}>
            <div>
              <h2 style={cardTitleStyle}>Risk Distribution</h2>

              <p style={cardSubtitleStyle}>
                Current AI risk classification
              </p>
            </div>

            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "#eff6ff",
                color: "#2563eb",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AnalyticsIcon fontSize="small" />
            </div>
          </div>

          <div style={{ marginTop: "28px" }}>
            <RiskBar
              label="Low Risk"
              value={lowRisk}
              total={totalProducts}
              color="#22c55e"
            />

            <RiskBar
              label="Medium Risk"
              value={mediumRisk}
              total={totalProducts}
              color="#f59e0b"
            />

            <RiskBar
              label="High Risk"
              value={highRisk}
              total={totalProducts}
              color="#ef4444"
            />
          </div>
        </div>

        {/* OVERALL HEALTH */}

        <div style={cardStyle}>
          <div style={cardHeaderStyle}>
            <div>
              <h2 style={cardTitleStyle}>Storage Health</h2>

              <p style={cardSubtitleStyle}>
                Overall inventory condition
              </p>
            </div>

            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "10px",
                background: "#ecfdf5",
                color: "#16a34a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle fontSize="small" />
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "30px",
              marginTop: "28px",
            }}
          >
            {/* SCORE */}

            <div
              style={{
                width: "130px",
                height: "130px",
                borderRadius: "50%",
                background:
                  averageRisk < 30
                    ? "conic-gradient(#22c55e 0deg, #22c55e 300deg, #e2e8f0 300deg)"
                    : averageRisk < 70
                    ? "conic-gradient(#f59e0b 0deg, #f59e0b 220deg, #e2e8f0 220deg)"
                    : "conic-gradient(#ef4444 0deg, #ef4444 130deg, #e2e8f0 130deg)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: "98px",
                  height: "98px",
                  borderRadius: "50%",
                  background: "white",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <strong
                  style={{
                    fontSize: "26px",
                    color: "#172033",
                  }}
                >
                  {averageRisk}%
                </strong>

                <span
                  style={{
                    fontSize: "11px",
                    color: "#64748b",
                  }}
                >
                  Avg. Risk
                </span>
              </div>
            </div>

            {/* DESCRIPTION */}

            <div>
              <h3
                style={{
                  margin: "0 0 8px",
                  fontSize: "18px",
                  color: "#172033",
                }}
              >
                {averageRisk < 30
                  ? "Healthy Storage"
                  : averageRisk < 70
                  ? "Needs Monitoring"
                  : "Attention Required"}
              </h3>

              <p
                style={{
                  margin: 0,
                  color: "#64748b",
                  fontSize: "13px",
                  lineHeight: "1.6",
                }}
              >
                Based on the AI spoilage risk values of all currently
                stored products.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* PRODUCT ANALYSIS TABLE */}

      <div style={cardStyle}>
        <div style={cardHeaderStyle}>
          <div>
            <h2 style={cardTitleStyle}>Product Analysis</h2>

            <p style={cardSubtitleStyle}>
              AI prediction details for stored inventory
            </p>
          </div>
        </div>

        <div style={{ overflowX: "auto", marginTop: "18px" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "700px",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f8fafc",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                <th style={headerStyle}>Product</th>
                <th style={headerStyle}>Risk</th>
                <th style={headerStyle}>Risk Level</th>
                <th style={headerStyle}>Shelf Life</th>
                <th style={headerStyle}>Recommendation</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    style={{
                      padding: "45px",
                      textAlign: "center",
                      color: "#64748b",
                    }}
                  >
                    No inventory data available.
                  </td>
                </tr>
              ) : (
                products.map((item) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    <td style={cellStyle}>
                      <strong
                        style={{
                          color: "#172033",
                          textTransform: "capitalize",
                        }}
                      >
                        {item.productName}
                      </strong>
                    </td>

                    <td style={cellStyle}>
                      <strong
                        style={{
                          color: getRiskColor(item.spoilageRisk),
                        }}
                      >
                        {item.spoilageRisk != null
                          ? `${item.spoilageRisk}%`
                          : "N/A"}
                      </strong>
                    </td>

                    <td style={cellStyle}>
                      <span
                        style={{
                          padding: "5px 10px",
                          borderRadius: "20px",
                          background:
                            item.riskLevel === "HIGH"
                              ? "#fef2f2"
                              : item.riskLevel === "MEDIUM"
                              ? "#fffbeb"
                              : "#ecfdf5",
                          color:
                            item.riskLevel === "HIGH"
                              ? "#dc2626"
                              : item.riskLevel === "MEDIUM"
                              ? "#d97706"
                              : "#15803d",
                          fontSize: "12px",
                          fontWeight: "700",
                        }}
                      >
                        {item.riskLevel ?? "N/A"}
                      </span>
                    </td>

                    <td style={cellStyle}>
                      {item.remainingShelfLife != null
                        ? `${item.remainingShelfLife} Days`
                        : "N/A"}
                    </td>

                    <td
                      style={{
                        ...cellStyle,
                        color: "#64748b",
                        maxWidth: "300px",
                      }}
                    >
                      {item.recommendation ?? "No recommendation available"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================================= */
/* STAT CARD */
/* ================================= */

function StatCard({
  title,
  value,
  subtitle,
  icon,
  color,
}) {
  return (
    <div
      style={{
        background: "#ffffff",
        border: "1px solid #e2e8f0",
        borderRadius: "14px",
        padding: "20px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            fontSize: "13px",
            fontWeight: "600",
            color: "#64748b",
          }}
        >
          {title}
        </p>

        <h2
          style={{
            margin: "7px 0 3px",
            fontSize: "26px",
            color: "#172033",
          }}
        >
          {value}
        </h2>

        <span
          style={{
            fontSize: "12px",
            color: "#94a3b8",
          }}
        >
          {subtitle}
        </span>
      </div>

      <div
        style={{
          width: "48px",
          height: "48px",
          borderRadius: "12px",
          background: `${color}15`,
          color: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
    </div>
  );
}

/* ================================= */
/* RISK BAR */
/* ================================= */

function RiskBar({
  label,
  value,
  total,
  color,
}) {
  const percentage =
    total > 0 ? Math.round((value / total) * 100) : 0;

  return (
    <div style={{ marginBottom: "22px" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "8px",
        }}
      >
        <span
          style={{
            fontSize: "13px",
            fontWeight: "600",
            color: "#334155",
          }}
        >
          {label}
        </span>

        <span
          style={{
            fontSize: "12px",
            fontWeight: "700",
            color: "#64748b",
          }}
        >
          {value} ({percentage}%)
        </span>
      </div>

      <div
        style={{
          height: "9px",
          background: "#e2e8f0",
          borderRadius: "10px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: "100%",
            background: color,
            borderRadius: "10px",
            transition: "width 0.4s ease",
          }}
        />
      </div>
    </div>
  );
}

/* ================================= */
/* HELPERS */
/* ================================= */

const cardStyle = {
  background: "#ffffff",
  border: "1px solid #e2e8f0",
  borderRadius: "14px",
  padding: "22px",
  boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
};

const cardHeaderStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const cardTitleStyle = {
  margin: 0,
  fontSize: "17px",
  color: "#172033",
};

const cardSubtitleStyle = {
  margin: "5px 0 0",
  fontSize: "13px",
  color: "#64748b",
};

const headerStyle = {
  padding: "13px 15px",
  textAlign: "left",
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
  color: "#64748b",
  fontWeight: "700",
};

const cellStyle = {
  padding: "15px",
  fontSize: "13px",
  color: "#334155",
};

function getRiskColor(risk) {
  if (risk == null) return "#94a3b8";
  if (risk >= 70) return "#ef4444";
  if (risk >= 30) return "#f59e0b";
  return "#16a34a";
}

export default Analytics;