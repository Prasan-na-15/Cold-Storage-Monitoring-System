import { useEffect, useState } from "react";
import { getSensorData } from "../services/api";

import {
  Thermostat,
  WaterDrop,
  DoorFront,
  Refresh,
} from "@mui/icons-material";

import {
  Button,
  Card,
  CardContent,
  Chip,
  CircularProgress,
} from "@mui/material";

function Sensors() {

  const [sensor, setSensor] = useState({
    temperature: null,
    humidity: null,
    doorStatus: null,
  });

  const [loading, setLoading] = useState(false);

  // ==========================================
  // LOAD SENSOR DATA
  // ==========================================

  const loadSensorData = async () => {

    try {

      setLoading(true);

      const data = await getSensorData();

      setSensor(data);

    } catch (error) {

      console.log("Sensor error:", error);

    } finally {

      setLoading(false);

    }

  };


  // ==========================================
  // AUTOMATIC REFRESH EVERY 5 SECONDS
  // ==========================================

  useEffect(() => {

    // Load immediately when page opens
    loadSensorData();

    // Update every 5 seconds
    const interval = setInterval(() => {
      loadSensorData();
    }, 5000);

    // Stop interval when leaving page
    return () => {
      clearInterval(interval);
    };

  }, []);


  // ==========================================
  // DOOR STATUS COLOR
  // ==========================================

  const getDoorColor = () => {

    if (sensor.doorStatus === "CLOSED") {
      return "success";
    }

    if (sensor.doorStatus === "OPEN") {
      return "error";
    }

    return "default";

  };


  return (

    <div>

      {/* =====================================
          PAGE HEADER
      ====================================== */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "25px",
        }}
      >

        <div>

          <h1
            style={{
              margin: 0,
              color: "#0f172a",
              fontSize: "30px",
            }}
          >
            Sensor Monitoring
          </h1>

          <p
            style={{
              marginTop: "6px",
              color: "#64748b",
            }}
          >
            Monitor the current cold storage environment
          </p>

        </div>


        {/* MANUAL REFRESH */}

        <Button
          variant="contained"
          startIcon={<Refresh />}
          onClick={loadSensorData}
          disabled={loading}
          sx={{
            background: "#2563eb",
            borderRadius: "10px",
            textTransform: "none",
            fontWeight: 600,
            padding: "10px 18px",
            "&:hover": {
              background: "#1d4ed8",
            },
          }}
        >
          Refresh Sensors
        </Button>

      </div>


      {/* =====================================
          SENSOR CARDS
      ====================================== */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >

        {/* TEMPERATURE */}

        <SensorCard
          title="Temperature"
          value={
            sensor.temperature !== null &&
            sensor.temperature !== undefined
              ? `${sensor.temperature} °C`
              : "--"
          }
          description="Current storage temperature"
          icon={<Thermostat />}
          iconColor="#ef4444"
        />


        {/* HUMIDITY */}

        <SensorCard
          title="Humidity"
          value={
            sensor.humidity !== null &&
            sensor.humidity !== undefined
              ? `${sensor.humidity} %`
              : "--"
          }
          description="Current relative humidity"
          icon={<WaterDrop />}
          iconColor="#2563eb"
        />


        {/* DOOR */}

        <SensorCard
          title="Door Status"
          value={
            sensor.doorStatus || "--"
          }
          description="Cold storage door condition"
          icon={<DoorFront />}
          iconColor="#10b981"
          chip={
            <Chip
              label={sensor.doorStatus || "UNKNOWN"}
              color={getDoorColor()}
              size="small"
            />
          }
        />

      </div>


      {/* =====================================
          STORAGE ENVIRONMENT STATUS
      ====================================== */}

      <Card
        sx={{
          marginTop: "25px",
          borderRadius: "16px",
          boxShadow:
            "0 4px 15px rgba(15,23,42,0.06)",
        }}
      >

        <CardContent>

          <h2
            style={{
              marginTop: 0,
              color: "#0f172a",
            }}
          >
            Storage Environment
          </h2>

          <p
            style={{
              color: "#64748b",
              marginBottom: "20px",
            }}
          >
            Latest sensor readings received by the system.
          </p>


          {/* CONNECTION STATUS */}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >

            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "50%",
                background: loading
                  ? "#f59e0b"
                  : "#22c55e",
              }}
            />

            <span
              style={{
                color: "#475569",
                fontWeight: 500,
              }}
            >
              {loading
                ? "Updating sensor data..."
                : "Sensor system connected"}
            </span>

            {loading && (
              <CircularProgress size={16} />
            )}

          </div>


          {/* AUTO REFRESH INFORMATION */}

          <div
            style={{
              marginTop: "18px",
              padding: "12px 15px",
              background: "#f8fafc",
              borderRadius: "10px",
              color: "#64748b",
              fontSize: "13px",
            }}
          >
            🔄 Sensor data automatically refreshes every 5 seconds.
          </div>

        </CardContent>

      </Card>

    </div>

  );
}


// ==========================================
// SENSOR CARD COMPONENT
// ==========================================

function SensorCard({
  title,
  value,
  description,
  icon,
  iconColor,
  chip,
}) {

  return (

    <Card
      sx={{
        borderRadius: "16px",
        boxShadow:
          "0 4px 15px rgba(15,23,42,0.06)",
        transition: "0.2s",

        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow:
            "0 8px 25px rgba(15,23,42,0.10)",
        },
      }}
    >

      <CardContent>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >

          <div>

            <p
              style={{
                margin: 0,
                color: "#64748b",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {title}
            </p>


            <h2
              style={{
                margin: "10px 0 5px",
                color: "#0f172a",
                fontSize: "28px",
              }}
            >
              {value}
            </h2>


            <p
              style={{
                margin: 0,
                color: "#94a3b8",
                fontSize: "13px",
              }}
            >
              {description}
            </p>

          </div>


          {/* ICON */}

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


        {/* DOOR STATUS CHIP */}

        {chip && (

          <div
            style={{
              marginTop: "15px",
            }}
          >
            {chip}
          </div>

        )}

      </CardContent>

    </Card>

  );

}

export default Sensors;