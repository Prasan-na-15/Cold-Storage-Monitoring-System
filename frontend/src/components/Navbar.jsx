import {
  NotificationsNone,
  AccountCircle,
} from "@mui/icons-material";

function Navbar() {
  return (
    <header
      style={{
        height: "76px",
        background: "#ffffff",
        borderBottom: "1px solid #e2e8f0",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 30px",
        flexShrink: 0,
      }}
    >
      {/* LEFT SIDE */}

      <div>
        <h2
          style={{
            margin: 0,
            fontSize: "19px",
            fontWeight: "700",
            color: "#172033",
            letterSpacing: "-0.2px",
          }}
        >
          ColdWatch
        </h2>

        <p
          style={{
            margin: "3px 0 0",
            fontSize: "13px",
            color: "#64748b",
          }}
        >
          Smart Cold Storage Monitoring
        </p>
      </div>

      {/* RIGHT SIDE */}

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "18px",
        }}
      >
        {/* SYSTEM STATUS */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "8px 13px",
            borderRadius: "20px",
            background: "#f0fdf4",
            border: "1px solid #bbf7d0",
          }}
        >
          <span
            style={{
              width: "8px",
              height: "8px",
              borderRadius: "50%",
              background: "#22c55e",
              display: "block",
            }}
          />

          <span
            style={{
              fontSize: "12px",
              fontWeight: "600",
              color: "#15803d",
            }}
          >
            System Online
          </span>
        </div>

        {/* NOTIFICATION */}

        <div
          style={{
            width: "40px",
            height: "40px",
            borderRadius: "10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#f8fafc",
            border: "1px solid #e2e8f0",
            cursor: "pointer",
          }}
        >
          <NotificationsNone
            sx={{
              fontSize: 22,
              color: "#475569",
            }}
          />
        </div>

        {/* USER */}

        <AccountCircle
          sx={{
            fontSize: 38,
            color: "#2563eb",
            cursor: "pointer",
          }}
        />
      </div>
    </header>
  );
}

export default Navbar;