import { useState } from "react";
import { StatusBar } from "expo-status-bar";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
} from "react-native";

import InventoryScreen from "./screens/InventoryScreen";


export default function App() {

  const [activeTab, setActiveTab] = useState("Home");

  const [temperature, setTemperature] = useState(4.2);
  const [humidity, setHumidity] = useState(72);
  const [doorOpen, setDoorOpen] = useState(false);
  const [lastUpdated, setLastUpdated] = useState("Just now");


  /* -------------------------------- */
  /* REFRESH SENSOR DATA              */
  /* -------------------------------- */

  const refreshData = () => {

    const newTemperature = Number(
      (3.8 + Math.random() * 1.5).toFixed(1)
    );

    const newHumidity = Math.round(
      68 + Math.random() * 10
    );

    setTemperature(newTemperature);
    setHumidity(newHumidity);
    setLastUpdated("Just now");
  };


  /* -------------------------------- */
  /* SENSOR CONDITIONS                */
  /* -------------------------------- */

  const temperatureNormal =
    temperature >= 2 && temperature <= 6;

  const humidityNormal =
    humidity >= 60 && humidity <= 80;

  const storageNormal =
    temperatureNormal &&
    humidityNormal &&
    !doorOpen;


  const spoilageRisk = storageNormal
    ? 18
    : doorOpen
      ? 48
      : 35;


  /* -------------------------------- */
  /* HOME SCREEN                      */
  /* -------------------------------- */

  const HomeScreen = () => {

    return (

      <View style={styles.container}>

        <StatusBar style="light" />


        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >

          {/* HEADER */}

          <View style={styles.header}>

            <View style={styles.headerTop}>

              <View>

                <Text style={styles.logo}>
                  ColdWatch
                </Text>

                <Text style={styles.subtitle}>
                  Cold Storage Monitoring
                </Text>

              </View>


              <Pressable
                style={styles.refreshButton}
                onPress={refreshData}
              >

                <Text style={styles.refreshIcon}>
                  ↻
                </Text>

              </Pressable>

            </View>


            {/* SYSTEM STATUS */}

            <View
              style={[
                styles.statusBadge,
                storageNormal
                  ? styles.statusGood
                  : styles.statusWarning,
              ]}
            >

              <View
                style={[
                  styles.statusDot,
                  storageNormal
                    ? styles.dotGood
                    : styles.dotWarning,
                ]}
              />

              <Text
                style={[
                  styles.statusText,
                  storageNormal
                    ? styles.statusTextGood
                    : styles.statusTextWarning,
                ]}
              >
                {storageNormal
                  ? "SYSTEM NORMAL"
                  : "ATTENTION REQUIRED"}
              </Text>

            </View>

          </View>


          {/* MAIN CONTENT */}

          <View style={styles.mainContent}>

            {/* TITLE */}

            <View style={styles.titleSection}>

              <View>

                <Text style={styles.pageTitle}>
                  Storage Overview
                </Text>

                <Text style={styles.pageSubtitle}>
                  Live environmental conditions
                </Text>

              </View>


              <View style={styles.liveIndicator}>

                <View style={styles.liveDot} />

                <Text style={styles.liveText}>
                  LIVE
                </Text>

              </View>

            </View>


            {/* SENSOR CARDS */}

            <View style={styles.sensorRow}>

              {/* TEMPERATURE */}

              <View style={styles.sensorCard}>

                <View style={styles.sensorHeader}>

                  <Text style={styles.sensorIcon}>
                    °C
                  </Text>

                  <View
                    style={[
                      styles.smallStatus,
                      temperatureNormal
                        ? styles.smallStatusGood
                        : styles.smallStatusWarning,
                    ]}
                  >

                    <Text
                      style={[
                        styles.smallStatusText,
                        temperatureNormal
                          ? styles.smallStatusTextGood
                          : styles.smallStatusTextWarning,
                      ]}
                    >
                      {temperatureNormal
                        ? "OK"
                        : "HIGH"}
                    </Text>

                  </View>

                </View>


                <Text style={styles.sensorLabel}>
                  TEMPERATURE
                </Text>


                <Text style={styles.sensorValue}>
                  {temperature.toFixed(1)}°
                </Text>


                <Text style={styles.sensorUnit}>
                  Celsius
                </Text>

              </View>


              {/* HUMIDITY */}

              <View style={styles.sensorCard}>

                <View style={styles.sensorHeader}>

                  <Text style={styles.sensorIcon}>
                    %
                  </Text>


                  <View
                    style={[
                      styles.smallStatus,
                      humidityNormal
                        ? styles.smallStatusGood
                        : styles.smallStatusWarning,
                    ]}
                  >

                    <Text
                      style={[
                        styles.smallStatusText,
                        humidityNormal
                          ? styles.smallStatusTextGood
                          : styles.smallStatusTextWarning,
                      ]}
                    >
                      {humidityNormal
                        ? "OK"
                        : "CHECK"}
                    </Text>

                  </View>

                </View>


                <Text style={styles.sensorLabel}>
                  HUMIDITY
                </Text>


                <Text style={styles.sensorValue}>
                  {humidity}%
                </Text>


                <Text style={styles.sensorUnit}>
                  Relative humidity
                </Text>

              </View>

            </View>


            {/* DOOR STATUS */}

            <View style={styles.largeCard}>

              <View style={styles.cardLeft}>

                <Text style={styles.cardLabel}>
                  STORAGE DOOR
                </Text>


                <Text
                  style={[
                    styles.doorValue,
                    doorOpen
                      ? styles.warningText
                      : styles.goodText,
                  ]}
                >
                  {doorOpen
                    ? "OPEN"
                    : "CLOSED"}
                </Text>


                <Text style={styles.cardDescription}>
                  {doorOpen
                    ? "Door is currently open"
                    : "Door is securely closed"}
                </Text>

              </View>


              <Pressable
                style={[
                  styles.doorCircle,
                  doorOpen
                    ? styles.doorCircleWarning
                    : styles.doorCircleGood,
                ]}
                onPress={() => {

                  setDoorOpen(!doorOpen);
                  setLastUpdated("Just now");

                }}
              >

                <Text
                  style={[
                    styles.doorIcon,
                    doorOpen
                      ? styles.warningText
                      : styles.goodText,
                  ]}
                >
                  {doorOpen
                    ? "!"
                    : "✓"}
                </Text>

              </Pressable>

            </View>


            {/* SPOILAGE RISK */}

            <View style={styles.largeCard}>

              <View style={styles.riskHeader}>

                <View>

                  <Text style={styles.cardLabel}>
                    SPOILAGE RISK
                  </Text>


                  <Text
                    style={[
                      styles.riskValue,
                      spoilageRisk < 30
                        ? styles.goodText
                        : styles.warningText,
                    ]}
                  >
                    {spoilageRisk}%
                  </Text>

                </View>


                <View
                  style={[
                    styles.riskBadge,
                    spoilageRisk < 30
                      ? styles.riskGood
                      : styles.riskWarning,
                  ]}
                >

                  <Text
                    style={[
                      styles.riskBadgeText,
                      spoilageRisk < 30
                        ? styles.riskBadgeTextGood
                        : styles.riskBadgeTextWarning,
                    ]}
                  >
                    {spoilageRisk < 30
                      ? "LOW"
                      : "MODERATE"}
                  </Text>

                </View>

              </View>


              <View style={styles.progressBackground}>

                <View
                  style={[
                    styles.progress,
                    {
                      width: `${spoilageRisk}%`,
                      backgroundColor:
                        spoilageRisk < 30
                          ? "#22c55e"
                          : "#f59e0b",
                    },
                  ]}
                />

              </View>


              <Text style={styles.cardDescription}>
                {spoilageRisk < 30
                  ? "Current storage conditions are stable"
                  : "Check storage conditions"}
              </Text>

            </View>


            {/* LAST UPDATED */}

            <View style={styles.updatedRow}>

              <Text style={styles.updatedLabel}>
                Last updated
              </Text>


              <Text style={styles.updatedValue}>
                {lastUpdated}
              </Text>

            </View>


            {/* ACTIVITY */}

            <Text style={styles.sectionTitle}>
              System Activity
            </Text>


            <View style={styles.activityCard}>

              <View
                style={[
                  styles.activityIcon,
                  storageNormal
                    ? styles.activityGood
                    : styles.activityWarning,
                ]}
              >

                <Text
                  style={[
                    styles.activityCheck,
                    storageNormal
                      ? styles.goodText
                      : styles.warningText,
                  ]}
                >
                  {storageNormal
                    ? "✓"
                    : "!"}
                </Text>

              </View>


              <View style={styles.activityContent}>

                <Text style={styles.activityTitle}>
                  {storageNormal
                    ? "Storage conditions normal"
                    : "Storage needs attention"}
                </Text>


                <Text style={styles.activityText}>
                  {storageNormal
                    ? "Temperature, humidity and door status are within safe conditions."
                    : "One or more monitored conditions require attention."}
                </Text>

              </View>

            </View>


            {/* INVENTORY SUMMARY */}

            <Text style={styles.sectionTitle}>
              Inventory Summary
            </Text>


            <View style={styles.inventoryCard}>

              <View style={styles.inventoryItem}>

                <Text style={styles.inventoryNumber}>
                  8
                </Text>

                <Text style={styles.inventoryLabel}>
                  Products
                </Text>

              </View>


              <View style={styles.divider} />


              <View style={styles.inventoryItem}>

                <Text style={styles.inventoryNumber}>
                  12
                </Text>

                <Text style={styles.inventoryLabel}>
                  Capacity
                </Text>

              </View>


              <View style={styles.divider} />


              <View style={styles.inventoryItem}>

                <Text style={styles.inventoryNumber}>
                  67%
                </Text>

                <Text style={styles.inventoryLabel}>
                  Utilized
                </Text>

              </View>

            </View>

          </View>

        </ScrollView>

      </View>
    );
  };


  /* -------------------------------- */
  /* ANALYTICS SCREEN                 */
  /* -------------------------------- */

  const AnalyticsScreen = () => {

    return (

      <View style={styles.pageContainer}>

        <StatusBar style="light" />

        <View style={styles.pageHeader}>

          <Text style={styles.pageHeaderTitle}>
            Analytics
          </Text>

          <Text style={styles.pageHeaderSubtitle}>
            Storage performance and trends
          </Text>

        </View>


        <ScrollView
          contentContainerStyle={styles.pageContent}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.analyticsHero}>

            <Text style={styles.analyticsHeroLabel}>
              TODAY'S CONDITIONS
            </Text>

            <Text style={styles.analyticsHeroValue}>
              Stable
            </Text>

            <Text style={styles.analyticsHeroDescription}>
              Environmental conditions have remained
              within the configured safe range.
            </Text>

          </View>


          <Text style={styles.sectionTitle}>
            Today's Average
          </Text>


          <View style={styles.analyticsRow}>

            <View style={styles.analyticsCard}>

              <Text style={styles.analyticsLabel}>
                TEMPERATURE
              </Text>

              <Text style={styles.analyticsValue}>
                4.2°C
              </Text>

              <Text style={styles.analyticsSubtext}>
                Target: 2–6°C
              </Text>

            </View>


            <View style={styles.analyticsCard}>

              <Text style={styles.analyticsLabel}>
                HUMIDITY
              </Text>

              <Text style={styles.analyticsValue}>
                72%
              </Text>

              <Text style={styles.analyticsSubtext}>
                Target: 60–80%
              </Text>

            </View>

          </View>


          <Text style={styles.sectionTitle}>
            Monitoring Statistics
          </Text>


          <View style={styles.statCard}>

            <View style={styles.statRow}>

              <Text style={styles.statLabel}>
                Normal readings
              </Text>

              <Text style={styles.statValue}>
                96%
              </Text>

            </View>


            <View style={styles.statRow}>

              <Text style={styles.statLabel}>
                Door closed time
              </Text>

              <Text style={styles.statValue}>
                98%
              </Text>

            </View>


            <View style={styles.statRow}>

              <Text style={styles.statLabel}>
                Alerts triggered
              </Text>

              <Text style={styles.statValue}>
                2
              </Text>

            </View>

          </View>


          <View style={styles.comingSoonCard}>

            <Text style={styles.comingSoonTitle}>
              Historical Charts
            </Text>

            <Text style={styles.comingSoonText}>
              Temperature and humidity history graphs
              will be connected to the backend once
              real sensor data is available.
            </Text>

          </View>

        </ScrollView>

      </View>
    );
  };


  /* -------------------------------- */
  /* ALERTS SCREEN                    */
  /* -------------------------------- */

  const AlertsScreen = () => {

    return (

      <View style={styles.pageContainer}>

        <StatusBar style="light" />


        <View style={styles.pageHeader}>

          <Text style={styles.pageHeaderTitle}>
            Alerts
          </Text>

          <Text style={styles.pageHeaderSubtitle}>
            Storage warnings and events
          </Text>

        </View>


        <ScrollView
          contentContainerStyle={styles.pageContent}
          showsVerticalScrollIndicator={false}
        >

          <View style={styles.alertSummary}>

            <Text style={styles.alertNumber}>
              0
            </Text>

            <View>

              <Text style={styles.alertTitle}>
                Active Alerts
              </Text>

              <Text style={styles.alertSubtitle}>
                Everything is currently under control
              </Text>

            </View>

          </View>


          <Text style={styles.sectionTitle}>
            Recent Events
          </Text>


          <View style={styles.alertCard}>

            <View style={styles.alertIconGood}>
              <Text style={styles.alertIconTextGood}>
                ✓
              </Text>
            </View>


            <View style={styles.alertContent}>

              <Text style={styles.alertCardTitle}>
                Storage conditions normal
              </Text>

              <Text style={styles.alertCardText}>
                Temperature and humidity are within
                the configured safe range.
              </Text>

              <Text style={styles.alertTime}>
                Just now
              </Text>

            </View>

          </View>


          <View style={styles.alertCard}>

            <View style={styles.alertIconGood}>
              <Text style={styles.alertIconTextGood}>
                ✓
              </Text>
            </View>


            <View style={styles.alertContent}>

              <Text style={styles.alertCardTitle}>
                Door securely closed
              </Text>

              <Text style={styles.alertCardText}>
                Storage door is currently closed.
              </Text>

              <Text style={styles.alertTime}>
                Just now
              </Text>

            </View>

          </View>


          <View style={styles.comingSoonCard}>

            <Text style={styles.comingSoonTitle}>
              Smart Alerts
            </Text>

            <Text style={styles.comingSoonText}>
              Real alerts will be generated automatically
              when the ESP32 reports unsafe temperature,
              humidity or door conditions.
            </Text>

          </View>

        </ScrollView>

      </View>
    );
  };


  /* -------------------------------- */
  /* SELECT CURRENT SCREEN             */
  /* -------------------------------- */

  let currentScreen;


  if (activeTab === "Home") {

    currentScreen = <HomeScreen />;

  } else if (activeTab === "Inventory") {

    currentScreen = <InventoryScreen />;

  } else if (activeTab === "Analytics") {

    currentScreen = <AnalyticsScreen />;

  } else if (activeTab === "Alerts") {

    currentScreen = <AlertsScreen />;

  }


  /* -------------------------------- */
  /* MAIN APPLICATION                 */
  /* -------------------------------- */

  return (

    <View style={styles.app}>

      {currentScreen}


      {/* BOTTOM NAVIGATION */}

      <View style={styles.bottomNav}>

        {/* HOME */}

        <Pressable
          style={styles.navItem}
          onPress={() => setActiveTab("Home")}
        >

          <Text
            style={
              activeTab === "Home"
                ? styles.navIconActive
                : styles.navIcon
            }
          >
            ●
          </Text>


          <Text
            style={
              activeTab === "Home"
                ? styles.navActive
                : styles.navText
            }
          >
            Home
          </Text>

        </Pressable>


        {/* INVENTORY */}

        <Pressable
          style={styles.navItem}
          onPress={() => setActiveTab("Inventory")}
        >

          <Text
            style={
              activeTab === "Inventory"
                ? styles.navIconActive
                : styles.navIcon
            }
          >
            ▣
          </Text>


          <Text
            style={
              activeTab === "Inventory"
                ? styles.navActive
                : styles.navText
            }
          >
            Inventory
          </Text>

        </Pressable>


        {/* ANALYTICS */}

        <Pressable
          style={styles.navItem}
          onPress={() => setActiveTab("Analytics")}
        >

          <Text
            style={
              activeTab === "Analytics"
                ? styles.navIconActive
                : styles.navIcon
            }
          >
            ◇
          </Text>


          <Text
            style={
              activeTab === "Analytics"
                ? styles.navActive
                : styles.navText
            }
          >
            Analytics
          </Text>

        </Pressable>


        {/* ALERTS */}

        <Pressable
          style={styles.navItem}
          onPress={() => setActiveTab("Alerts")}
        >

          <Text
            style={
              activeTab === "Alerts"
                ? styles.navIconActive
                : styles.navIcon
            }
          >
            !
          </Text>


          <Text
            style={
              activeTab === "Alerts"
                ? styles.navActive
                : styles.navText
            }
          >
            Alerts
          </Text>

        </Pressable>

      </View>

    </View>
  );
}


/* ================================= */
/* STYLES                            */
/* ================================= */

const styles = StyleSheet.create({

  app: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  content: {
    paddingBottom: 105,
  },


  /* HEADER */

  header: {
    backgroundColor: "#0f172a",
    paddingTop: 55,
    paddingHorizontal: 24,
    paddingBottom: 24,
  },

  headerTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  logo: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
    marginTop: 4,
  },

  refreshButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1e293b",
    alignItems: "center",
    justifyContent: "center",
  },

  refreshIcon: {
    color: "#ffffff",
    fontSize: 25,
  },


  /* STATUS */

  statusBadge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    marginTop: 18,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
  },

  statusGood: {
    backgroundColor: "#052e16",
  },

  statusWarning: {
    backgroundColor: "#451a03",
  },

  statusDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 7,
  },

  dotGood: {
    backgroundColor: "#22c55e",
  },

  dotWarning: {
    backgroundColor: "#f59e0b",
  },

  statusText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
  },

  statusTextGood: {
    color: "#86efac",
  },

  statusTextWarning: {
    color: "#fcd34d",
  },


  /* HOME */

  mainContent: {
    paddingHorizontal: 24,
  },

  titleSection: {
    paddingTop: 25,
    paddingBottom: 17,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  pageTitle: {
    color: "#0f172a",
    fontSize: 23,
    fontWeight: "800",
  },

  pageSubtitle: {
    color: "#64748b",
    fontSize: 13,
    marginTop: 5,
  },

  liveIndicator: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dcfce7",
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: "#22c55e",
    marginRight: 5,
  },

  liveText: {
    color: "#15803d",
    fontSize: 9,
    fontWeight: "800",
  },


  /* SENSOR */

  sensorRow: {
    flexDirection: "row",
    gap: 12,
  },

  sensorCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 17,

    shadowColor: "#0f172a",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  sensorHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  sensorIcon: {
    color: "#2563eb",
    fontSize: 16,
    fontWeight: "800",
  },

  sensorLabel: {
    color: "#64748b",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
    marginTop: 13,
  },

  sensorValue: {
    color: "#0f172a",
    fontSize: 29,
    fontWeight: "800",
    marginTop: 5,
  },

  sensorUnit: {
    color: "#94a3b8",
    fontSize: 10,
    marginTop: 2,
  },

  smallStatus: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 10,
  },

  smallStatusGood: {
    backgroundColor: "#dcfce7",
  },

  smallStatusWarning: {
    backgroundColor: "#fef3c7",
  },

  smallStatusText: {
    fontSize: 8,
    fontWeight: "800",
  },

  smallStatusTextGood: {
    color: "#15803d",
  },

  smallStatusTextWarning: {
    color: "#b45309",
  },


  /* CARDS */

  largeCard: {
    marginTop: 12,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 19,

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  cardLeft: {
    paddingRight: 55,
  },

  cardLabel: {
    color: "#64748b",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.8,
  },

  cardDescription: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 7,
  },

  goodText: {
    color: "#16a34a",
  },

  warningText: {
    color: "#d97706",
  },


  /* DOOR */

  doorValue: {
    fontSize: 23,
    fontWeight: "800",
    marginTop: 5,
  },

  doorCircle: {
    position: "absolute",
    right: 20,
    top: 22,
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
  },

  doorCircleGood: {
    backgroundColor: "#dcfce7",
  },

  doorCircleWarning: {
    backgroundColor: "#fef3c7",
  },

  doorIcon: {
    fontSize: 22,
    fontWeight: "800",
  },


  /* RISK */

  riskHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  riskValue: {
    fontSize: 34,
    fontWeight: "800",
    marginTop: 3,
  },

  riskBadge: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
  },

  riskGood: {
    backgroundColor: "#dcfce7",
  },

  riskWarning: {
    backgroundColor: "#fef3c7",
  },

  riskBadgeText: {
    fontSize: 10,
    fontWeight: "800",
  },

  riskBadgeTextGood: {
    color: "#15803d",
  },

  riskBadgeTextWarning: {
    color: "#b45309",
  },

  progressBackground: {
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 10,
    marginTop: 15,
    overflow: "hidden",
  },

  progress: {
    height: "100%",
    borderRadius: 10,
  },


  /* UPDATED */

  updatedRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 14,
    paddingHorizontal: 3,
  },

  updatedLabel: {
    color: "#94a3b8",
    fontSize: 11,
  },

  updatedValue: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: "600",
  },


  /* SECTION */

  sectionTitle: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "800",
    marginTop: 25,
    marginBottom: 11,
  },


  /* ACTIVITY */

  activityCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  activityIcon: {
    width: 39,
    height: 39,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },

  activityGood: {
    backgroundColor: "#dcfce7",
  },

  activityWarning: {
    backgroundColor: "#fef3c7",
  },

  activityCheck: {
    fontSize: 19,
    fontWeight: "800",
  },

  activityContent: {
    flex: 1,
    marginLeft: 12,
  },

  activityTitle: {
    color: "#0f172a",
    fontSize: 13,
    fontWeight: "700",
  },

  activityText: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 3,
    lineHeight: 16,
  },


  /* INVENTORY SUMMARY */

  inventoryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingVertical: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  inventoryItem: {
    alignItems: "center",
    flex: 1,
  },

  inventoryNumber: {
    color: "#2563eb",
    fontSize: 24,
    fontWeight: "800",
  },

  inventoryLabel: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 3,
  },

  divider: {
    width: 1,
    height: 35,
    backgroundColor: "#e2e8f0",
  },


  /* OTHER PAGES */

  pageContainer: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },

  pageHeader: {
    backgroundColor: "#0f172a",
    paddingTop: 55,
    paddingHorizontal: 24,
    paddingBottom: 25,
  },

  pageHeaderTitle: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
  },

  pageHeaderSubtitle: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 5,
  },

  pageContent: {
    padding: 24,
    paddingBottom: 110,
  },


  /* ANALYTICS */

  analyticsHero: {
    backgroundColor: "#ffffff",
    borderRadius: 17,
    padding: 20,

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  analyticsHeroLabel: {
    color: "#64748b",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.8,
  },

  analyticsHeroValue: {
    color: "#16a34a",
    fontSize: 28,
    fontWeight: "800",
    marginTop: 7,
  },

  analyticsHeroDescription: {
    color: "#64748b",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 5,
  },

  analyticsRow: {
    flexDirection: "row",
    gap: 12,
  },

  analyticsCard: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 17,

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  analyticsLabel: {
    color: "#64748b",
    fontSize: 9,
    fontWeight: "800",
  },

  analyticsValue: {
    color: "#0f172a",
    fontSize: 25,
    fontWeight: "800",
    marginTop: 8,
  },

  analyticsSubtext: {
    color: "#94a3b8",
    fontSize: 10,
    marginTop: 4,
  },

  statCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
  },

  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 9,
  },

  statLabel: {
    color: "#64748b",
    fontSize: 12,
  },

  statValue: {
    color: "#0f172a",
    fontSize: 12,
    fontWeight: "800",
  },

  comingSoonCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 16,
    padding: 17,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },

  comingSoonTitle: {
    color: "#1d4ed8",
    fontSize: 13,
    fontWeight: "800",
  },

  comingSoonText: {
    color: "#64748b",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },


  /* ALERTS */

  alertSummary: {
    backgroundColor: "#dcfce7",
    borderRadius: 17,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  alertNumber: {
    color: "#15803d",
    fontSize: 34,
    fontWeight: "800",
    marginRight: 15,
  },

  alertTitle: {
    color: "#166534",
    fontSize: 16,
    fontWeight: "800",
  },

  alertSubtitle: {
    color: "#4d7c0f",
    fontSize: 11,
    marginTop: 3,
  },

  alertCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    flexDirection: "row",
    marginBottom: 10,

    shadowColor: "#0f172a",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 1,
  },

  alertIconGood: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#dcfce7",
    alignItems: "center",
    justifyContent: "center",
  },

  alertIconTextGood: {
    color: "#16a34a",
    fontSize: 19,
    fontWeight: "800",
  },

  alertContent: {
    flex: 1,
    marginLeft: 12,
  },

  alertCardTitle: {
    color: "#0f172a",
    fontSize: 13,
    fontWeight: "700",
  },

  alertCardText: {
    color: "#64748b",
    fontSize: 11,
    lineHeight: 16,
    marginTop: 3,
  },

  alertTime: {
    color: "#94a3b8",
    fontSize: 10,
    marginTop: 6,
  },


  /* BOTTOM NAV */

  bottomNav: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,

    height: 72,

    backgroundColor: "#ffffff",

    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",

    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",

    elevation: 10,
  },

  navItem: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 65,
  },

  navIcon: {
    color: "#94a3b8",
    fontSize: 19,
  },

  navIconActive: {
    color: "#2563eb",
    fontSize: 19,
  },

  navActive: {
    color: "#2563eb",
    fontSize: 10,
    fontWeight: "700",
    marginTop: 3,
  },

  navText: {
    color: "#64748b",
    fontSize: 10,
    marginTop: 3,
  },

});