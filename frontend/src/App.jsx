import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";

import Dashboard from "./pages/Dashboard";
import Inventory from "./pages/Inventory";
import Analytics from "./pages/Analytics";
import Sensors from "./pages/Sensors";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          display: "flex",
          width: "100%",
          minHeight: "100vh",
          backgroundColor: "#f4f7fb",
        }}
      >
        {/* SIDEBAR */}
        <Sidebar />

        {/* MAIN AREA */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: "100vh",
            display: "flex",
            flexDirection: "column",
            backgroundColor: "#f4f7fb",
          }}
        >
          {/* NAVBAR */}
          <Navbar />

          {/* PAGE CONTENT */}
          <main
            style={{
              flex: 1,
              padding: "28px",
              overflowX: "auto",
            }}
          >
            <Routes>
              <Route
                path="/"
                element={<Navigate to="/dashboard" replace />}
              />

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/inventory"
                element={<Inventory />}
              />

              <Route
                path="/analytics"
                element={<Analytics />}
              />

              <Route
                path="/sensors"
                element={<Sensors />}
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;