import { useEffect, useState } from "react";

import {
  getSensorData,
  getStoredProducts,
} from "../services/api";

import {
  Thermostat,
  WaterDrop,
  DoorFront,
  Inventory2,
  WarningAmber,
  TrendingUp,
} from "@mui/icons-material";

import "../styles/Dashboard.css";


function Dashboard() {

  const [sensor, setSensor] = useState({
    temperature: "--",
    humidity: "--",
    doorStatus: "--",
  });

  const [products, setProducts] = useState([]);


  useEffect(() => {
    loadDashboard();
  }, []);


  const loadDashboard = async () => {

    try {

      const sensorData = await getSensorData();
      setSensor(sensorData);

      const inventory = await getStoredProducts();
      setProducts(inventory);

    } catch (err) {

      console.log(err);

    }

  };


  const highRisk = products.filter(
    (p) => p.riskLevel === "HIGH"
  ).length;


  const mediumRisk = products.filter(
    (p) => p.riskLevel === "MEDIUM"
  ).length;


  return (

    <div className="dashboard">

      {/* =====================================================
          PAGE HEADER
      ===================================================== */}

      <div className="dashboard-header">

        <div>

          <h1>
            Dashboard
          </h1>

          <p>
            Monitor your cold storage environment and inventory
          </p>

        </div>

        <div className="dashboard-live">

          <span className="live-dot"></span>

          Live Monitoring

        </div>

      </div>


      {/* =====================================================
          SENSOR / SUMMARY CARDS
      ===================================================== */}

      <div className="dashboard-cards">


        <DashboardCard
          title="Temperature"
          value={
            sensor.temperature !== null &&
            sensor.temperature !== undefined
              ? `${sensor.temperature} °C`
              : "N/A"
          }
          subtitle="Current storage temperature"
          icon={<Thermostat />}
          type="temperature"
        />


        <DashboardCard
          title="Humidity"
          value={
            sensor.humidity !== null &&
            sensor.humidity !== undefined
              ? `${sensor.humidity} %`
              : "N/A"
          }
          subtitle="Current humidity level"
          icon={<WaterDrop />}
          type="humidity"
        />


        <DashboardCard
          title="Door Status"
          value={sensor.doorStatus || "N/A"}
          subtitle="Cold storage access"
          icon={<DoorFront />}
          type="door"
        />


        <DashboardCard
          title="Inventory"
          value={`${products.length} / 12`}
          subtitle="Storage capacity"
          icon={<Inventory2 />}
          type="inventory"
        />


        <DashboardCard
          title="High Risk"
          value={highRisk}
          subtitle={
            highRisk === 0
              ? "No high-risk products"
              : "Products need attention"
          }
          icon={<WarningAmber />}
          type="risk"
        />

      </div>


      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="dashboard-grid">


        {/* =================================================
            STORAGE OVERVIEW
        ================================================= */}

        <div className="dashboard-panel">

          <div className="panel-header">

            <div>

              <h2>
                Storage Overview
              </h2>

              <p>
                Current inventory condition
              </p>

            </div>

            <TrendingUp className="panel-header-icon" />

          </div>


          <div className="overview-stats">

            <div className="overview-item">

              <span className="overview-label">
                Total Products
              </span>

              <strong>
                {products.length}
              </strong>

            </div>


            <div className="overview-item">

              <span className="overview-label">
                Available Capacity
              </span>

              <strong>
                {Math.max(0, 12 - products.length)}
              </strong>

            </div>


            <div className="overview-item">

              <span className="overview-label">
                Medium Risk
              </span>

              <strong className="medium-value">
                {mediumRisk}
              </strong>

            </div>


            <div className="overview-item">

              <span className="overview-label">
                High Risk
              </span>

              <strong className="high-value">
                {highRisk}
              </strong>

            </div>

          </div>

        </div>


        {/* =================================================
            ENVIRONMENT STATUS
        ================================================= */}

        <div className="dashboard-panel">

          <div className="panel-header">

            <div>

              <h2>
                Environment
              </h2>

              <p>
                Current sensor readings
              </p>

            </div>

            <span className="environment-status">
              ACTIVE
            </span>

          </div>


          <div className="environment-list">


            <EnvironmentRow
              icon={<Thermostat />}
              label="Temperature"
              value={
                sensor.temperature !== null &&
                sensor.temperature !== undefined
                  ? `${sensor.temperature} °C`
                  : "N/A"
              }
            />


            <EnvironmentRow
              icon={<WaterDrop />}
              label="Humidity"
              value={
                sensor.humidity !== null &&
                sensor.humidity !== undefined
                  ? `${sensor.humidity} %`
                  : "N/A"
              }
            />


            <EnvironmentRow
              icon={<DoorFront />}
              label="Door"
              value={sensor.doorStatus || "N/A"}
            />

          </div>

        </div>

      </div>


      {/* =====================================================
          RECENT INVENTORY
      ===================================================== */}

      <div className="dashboard-panel inventory-panel">

        <div className="panel-header">

          <div>

            <h2>
              Recent Inventory
            </h2>

            <p>
              Products currently stored in the facility
            </p>

          </div>

          <span className="inventory-count">
            {products.length} Items
          </span>

        </div>


        {products.length === 0 ? (

          <div className="empty-inventory">

            <Inventory2 />

            <h3>
              No Products Stored
            </h3>

            <p>
              Add products from the Inventory page to see them here.
            </p>

          </div>

        ) : (

          <div className="inventory-table-wrapper">

            <table className="dashboard-table">

              <thead>

                <tr>

                  <th>
                    Product
                  </th>

                  <th>
                    Quantity
                  </th>

                  <th>
                    Risk
                  </th>

                  <th>
                    Risk Level
                  </th>

                  <th>
                    Shelf Life
                  </th>

                  <th>
                    Status
                  </th>

                </tr>

              </thead>


              <tbody>

                {products.map((item) => (

                  <tr key={item.id}>

                    <td>

                      <div className="product-name">

                        <div className="product-icon">
                          <Inventory2 />
                        </div>

                        <span>
                          {item.productName}
                        </span>

                      </div>

                    </td>


                    <td>
                      {item.quantity} {item.unit}
                    </td>


                    <td>

                      <span
                        className={
                          item.spoilageRisk >= 70
                            ? "risk-badge high"
                            : item.spoilageRisk >= 30
                              ? "risk-badge medium"
                              : "risk-badge low"
                        }
                      >

                        {item.spoilageRisk != null
                          ? `${item.spoilageRisk}%`
                          : "N/A"}

                      </span>

                    </td>


                    <td>

                      <span
                        className={
                          item.riskLevel === "HIGH"
                            ? "risk-level high"
                            : item.riskLevel === "MEDIUM"
                              ? "risk-level medium"
                              : "risk-level low"
                        }
                      >

                        {item.riskLevel || "N/A"}

                      </span>

                    </td>


                    <td>

                      {item.remainingShelfLife != null
                        ? `${item.remainingShelfLife} Days`
                        : "N/A"}

                    </td>


                    <td>

                      <span className="stored-status">

                        <span className="stored-dot"></span>

                        {item.status}

                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>

  );

}


/* =========================================================
   DASHBOARD CARD
   ========================================================= */

function DashboardCard({
  title,
  value,
  subtitle,
  icon,
  type,
}) {

  return (

    <div className={`dashboard-card ${type}`}>

      <div className="card-top">

        <div className="card-icon">
          {icon}
        </div>

      </div>


      <div className="card-content">

        <span className="card-title">
          {title}
        </span>

        <strong className="card-value">
          {value}
        </strong>

        <span className="card-subtitle">
          {subtitle}
        </span>

      </div>

    </div>

  );

}


/* =========================================================
   ENVIRONMENT ROW
   ========================================================= */

function EnvironmentRow({
  icon,
  label,
  value,
}) {

  return (

    <div className="environment-row">

      <div className="environment-left">

        <div className="environment-icon">
          {icon}
        </div>

        <span>
          {label}
        </span>

      </div>


      <strong>
        {value}
      </strong>

    </div>

  );

}


export default Dashboard;