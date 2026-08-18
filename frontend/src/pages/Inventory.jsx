import { useEffect, useState } from "react";
import {
  getStoredProducts,
  dispatchProduct,
} from "../services/api";

import AddProductModal from "../components/AddProductModal";

import {
  Add,
  Inventory2,
  WarningAmber,
  CheckCircle,
} from "@mui/icons-material";

function Inventory() {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const response = await getStoredProducts();
      setProducts(response);
    } catch (err) {
      console.error("Failed to load inventory:", err);
    }
  };

  const handleDispatch = async (id) => {
    try {
      await dispatchProduct(id);
      await loadProducts();
    } catch (err) {
      console.error("Dispatch failed:", err);
    }
  };

  const highRisk = products.filter(
    (item) =>
      item.riskLevel === "HIGH" ||
      (item.spoilageRisk != null && item.spoilageRisk >= 70)
  ).length;

  const lowRisk = products.filter(
    (item) =>
      item.riskLevel === "LOW" ||
      (item.spoilageRisk != null && item.spoilageRisk < 30)
  ).length;

  const riskColor = (risk) => {
    if (risk == null) return "#94a3b8";
    if (risk >= 70) return "#ef4444";
    if (risk >= 30) return "#f59e0b";
    return "#22c55e";
  };

  return (
    <div
      style={{
        maxWidth: "1400px",
        margin: "0 auto",
      }}
    >
      {/* HEADER */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "28px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "28px",
              fontWeight: "750",
              color: "#172033",
            }}
          >
            Inventory
          </h1>

          <p
            style={{
              margin: "6px 0 0",
              color: "#64748b",
              fontSize: "14px",
            }}
          >
            Manage products currently stored in the cold storage facility.
          </p>
        </div>

        <button
          onClick={() => setOpen(true)}
          style={{
            border: "none",
            background: "#2563eb",
            color: "white",
            padding: "11px 18px",
            borderRadius: "9px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "14px",
            fontWeight: "600",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(37,99,235,0.20)",
          }}
        >
          <Add fontSize="small" />
          Add Product
        </button>
      </div>

      {/* SUMMARY CARDS */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "18px",
          marginBottom: "25px",
        }}
      >
        <SummaryCard
          title="Stored Products"
          value={`${products.length} / 12`}
          subtitle="Storage capacity"
          icon={<Inventory2 />}
          iconColor="#2563eb"
        />

        <SummaryCard
          title="Low Risk"
          value={lowRisk}
          subtitle="Products in safe condition"
          icon={<CheckCircle />}
          iconColor="#16a34a"
        />

        <SummaryCard
          title="High Risk"
          value={highRisk}
          subtitle="Requires attention"
          icon={<WarningAmber />}
          iconColor="#ef4444"
        />
      </div>

      {/* TABLE CARD */}

      <div
        style={{
          background: "#ffffff",
          border: "1px solid #e2e8f0",
          borderRadius: "14px",
          overflow: "hidden",
          boxShadow: "0 2px 8px rgba(15,23,42,0.04)",
        }}
      >
        {/* TABLE HEADER */}

        <div
          style={{
            padding: "20px 22px",
            borderBottom: "1px solid #e2e8f0",
          }}
        >
          <h2
            style={{
              margin: 0,
              fontSize: "17px",
              color: "#172033",
            }}
          >
            Stored Inventory
          </h2>

          <p
            style={{
              margin: "5px 0 0",
              fontSize: "13px",
              color: "#64748b",
            }}
          >
            AI-powered spoilage monitoring for stored products.
          </p>
        </div>

        {/* TABLE */}

        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              minWidth: "850px",
            }}
          >
            <thead>
              <tr
                style={{
                  background: "#f8fafc",
                  borderBottom: "1px solid #e2e8f0",
                }}
              >
                <th style={headerStyle}>#</th>
                <th style={headerStyle}>Product</th>
                <th style={headerStyle}>Quantity</th>
                <th style={headerStyle}>Status</th>
                <th style={headerStyle}>Spoilage Risk</th>
                <th style={headerStyle}>Risk Level</th>
                <th style={headerStyle}>Shelf Life</th>
                <th style={headerStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    style={{
                      padding: "55px 20px",
                      textAlign: "center",
                      color: "#64748b",
                    }}
                  >
                    No products currently stored.
                  </td>
                </tr>
              ) : (
                products.map((item, index) => (
                  <tr
                    key={item.id}
                    style={{
                      borderBottom: "1px solid #f1f5f9",
                    }}
                  >
                    {/* SERIAL NUMBER */}

                    <td style={cellStyle}>
                      <span
                        style={{
                          display: "inline-flex",
                          width: "30px",
                          height: "30px",
                          alignItems: "center",
                          justifyContent: "center",
                          borderRadius: "8px",
                          background: "#eff6ff",
                          color: "#2563eb",
                          fontWeight: "700",
                          fontSize: "13px",
                        }}
                      >
                        {index + 1}
                      </span>
                    </td>

                    {/* PRODUCT */}

                    <td style={cellStyle}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "9px",
                            background: "#eff6ff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "#2563eb",
                          }}
                        >
                          <Inventory2 fontSize="small" />
                        </div>

                        <strong
                          style={{
                            color: "#172033",
                            textTransform: "capitalize",
                          }}
                        >
                          {item.productName}
                        </strong>
                      </div>
                    </td>

                    {/* QUANTITY */}

                    <td style={cellStyle}>
                      <span style={{ color: "#334155" }}>
                        {item.quantity} {item.unit}
                      </span>
                    </td>

                    {/* STATUS */}

                    <td style={cellStyle}>
                      <span
                        style={{
                          background: "#ecfdf5",
                          color: "#15803d",
                          padding: "5px 10px",
                          borderRadius: "20px",
                          fontSize: "12px",
                          fontWeight: "700",
                        }}
                      >
                        {item.status}
                      </span>
                    </td>

                    {/* RISK */}

                    <td style={cellStyle}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        <div
                          style={{
                            width: "70px",
                            height: "6px",
                            borderRadius: "10px",
                            background: "#e2e8f0",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${
                                item.spoilageRisk != null
                                  ? Math.min(item.spoilageRisk, 100)
                                  : 0
                              }%`,
                              height: "100%",
                              background: riskColor(item.spoilageRisk),
                              borderRadius: "10px",
                            }}
                          />
                        </div>

                        <strong
                          style={{
                            color: riskColor(item.spoilageRisk),
                            fontSize: "13px",
                          }}
                        >
                          {item.spoilageRisk != null
                            ? `${item.spoilageRisk}%`
                            : "N/A"}
                        </strong>
                      </div>
                    </td>

                    {/* RISK LEVEL */}

                    <td style={cellStyle}>
                      <span
                        style={{
                          color:
                            item.riskLevel === "HIGH"
                              ? "#dc2626"
                              : item.riskLevel === "MEDIUM"
                              ? "#d97706"
                              : "#15803d",
                          fontWeight: "700",
                          fontSize: "13px",
                        }}
                      >
                        {item.riskLevel ?? "N/A"}
                      </span>
                    </td>

                    {/* SHELF LIFE */}

                    <td style={cellStyle}>
                      <span style={{ color: "#334155" }}>
                        {item.remainingShelfLife != null
                          ? `${item.remainingShelfLife} Days`
                          : "N/A"}
                      </span>
                    </td>

                    {/* ACTION */}

                    <td style={cellStyle}>
                      <button
                        onClick={() => handleDispatch(item.id)}
                        style={{
                          border: "1px solid #fecaca",
                          background: "#fff1f2",
                          color: "#dc2626",
                          padding: "7px 13px",
                          borderRadius: "7px",
                          fontSize: "12px",
                          fontWeight: "700",
                          cursor: "pointer",
                        }}
                      >
                        Dispatch
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ADD PRODUCT MODAL */}

      <AddProductModal
        open={open}
        onClose={() => setOpen(false)}
        refresh={loadProducts}
      />
    </div>
  );
}

/* ============================= */
/* SUMMARY CARD */
/* ============================= */

function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  iconColor,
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
            color: "#64748b",
            fontSize: "13px",
            fontWeight: "600",
          }}
        >
          {title}
        </p>

        <h2
          style={{
            margin: "7px 0 3px",
            fontSize: "25px",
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
          background: `${iconColor}15`,
          color: iconColor,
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

/* ============================= */
/* TABLE STYLES */
/* ============================= */

const headerStyle = {
  padding: "14px 16px",
  textAlign: "left",
  fontSize: "11px",
  textTransform: "uppercase",
  letterSpacing: "0.6px",
  color: "#64748b",
  fontWeight: "700",
};

const cellStyle = {
  padding: "15px 16px",
  fontSize: "13px",
  color: "#334155",
};

export default Inventory;