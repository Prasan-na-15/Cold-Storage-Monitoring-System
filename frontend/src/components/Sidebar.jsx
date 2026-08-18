import {
  Dashboard,
  Inventory2,
  Analytics,
  Sensors,
} from "@mui/icons-material";

import { NavLink } from "react-router-dom";

import "../styles/Sidebar.css";

const menuItems = [
  {
    text: "Dashboard",
    icon: <Dashboard />,
    path: "/dashboard",
  },
  {
    text: "Inventory",
    icon: <Inventory2 />,
    path: "/inventory",
  },
  {
    text: "Analytics",
    icon: <Analytics />,
    path: "/analytics",
  },
  {
    text: "Sensors",
    icon: <Sensors />,
    path: "/sensors",
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">

      {/* BRAND */}
      <div className="sidebar-brand">

        {/* SRM LOGO */}
        <div className="srm-logo-container">
          <img
            src="/srm.png"
            alt="SRM Institute of Science and Technology"
            className="srm-logo"
          />
        </div>

        {/* COLDWATCH NAME */}
        <div className="brand-name">
          ColdWatch
        </div>

        {/* DESCRIPTION */}
        <div className="brand-description">
          Cold Storage Monitoring
        </div>

      </div>


      {/* NAVIGATION */}
      <nav className="sidebar-navigation">

        <div className="menu-label">
          MAIN MENU
        </div>

        <div className="menu-items">

          {menuItems.map((item) => (
            <NavLink
              key={item.text}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >

              <span className="sidebar-icon">
                {item.icon}
              </span>

              <span className="sidebar-text">
                {item.text}
              </span>

            </NavLink>
          ))}

        </div>

      </nav>


      {/* SYSTEM STATUS */}
      <div className="sidebar-footer">

        <div className="system-status">

          <div className="status-indicator"></div>

          <div className="status-info">

            <span className="status-title">
              Storage System
            </span>

            <span className="status-online">
              ● Online
            </span>

          </div>

        </div>

        <div className="version">
          ColdWatch • v1.0
        </div>

      </div>

    </aside>
  );
}

export default Sidebar;