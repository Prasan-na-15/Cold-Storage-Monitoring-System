import { StyleSheet, Text, View, ScrollView, Pressable } from "react-native";

export default function InventoryScreen() {
  const products = [
    {
      name: "Chicken Breast",
      category: "Frozen Meat",
      quantity: 24,
      unit: "boxes",
      status: "Safe",
      color: "#16a34a",
      background: "#dcfce7",
    },
    {
      name: "Frozen Vegetables",
      category: "Vegetables",
      quantity: 18,
      unit: "boxes",
      status: "Safe",
      color: "#16a34a",
      background: "#dcfce7",
    },
    {
      name: "Ice Cream",
      category: "Frozen Dessert",
      quantity: 12,
      unit: "boxes",
      status: "Safe",
      color: "#16a34a",
      background: "#dcfce7",
    },
    {
      name: "Fish Fillets",
      category: "Frozen Seafood",
      quantity: 15,
      unit: "boxes",
      status: "Monitor",
      color: "#d97706",
      background: "#fef3c7",
    },
  ];

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>

        <Text style={styles.title}>
          Inventory
        </Text>

        <Text style={styles.subtitle}>
          Cold storage product management
        </Text>

      </View>


      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >

        {/* SUMMARY */}
        <View style={styles.summaryCard}>

          <View style={styles.summaryMain}>
            <Text style={styles.summaryNumber}>
              8
            </Text>

            <Text style={styles.summaryLabel}>
              Products Stored
            </Text>
          </View>


          <View style={styles.summaryDivider} />


          <View style={styles.summaryItem}>
            <Text style={styles.summarySmallNumber}>
              12
            </Text>

            <Text style={styles.summarySmallLabel}>
              Capacity
            </Text>
          </View>


          <View style={styles.summaryItem}>
            <Text style={styles.summarySmallNumber}>
              67%
            </Text>

            <Text style={styles.summarySmallLabel}>
              Used
            </Text>
          </View>

        </View>


        {/* CAPACITY */}
        <View style={styles.card}>

          <View style={styles.cardHeader}>

            <View>
              <Text style={styles.cardTitle}>
                Storage Capacity
              </Text>

              <Text style={styles.cardSubtitle}>
                Current storage utilization
              </Text>
            </View>

            <Text style={styles.capacityPercentage}>
              67%
            </Text>

          </View>


          <View style={styles.progressBackground}>
            <View style={styles.progress} />
          </View>

        </View>


        {/* PRODUCT LIST */}
        <Text style={styles.sectionTitle}>
          Stored Products
        </Text>


        {products.map((product, index) => (

          <View
            key={index}
            style={styles.productCard}
          >

            {/* PRODUCT ICON */}
            <View style={styles.productIcon}>
              <Text style={styles.productIconText}>
                {product.name.charAt(0)}
              </Text>
            </View>


            {/* PRODUCT INFORMATION */}
            <View style={styles.productInfo}>

              <Text style={styles.productName}>
                {product.name}
              </Text>

              <Text style={styles.productCategory}>
                {product.category}
              </Text>

              <Text style={styles.quantity}>
                {product.quantity} {product.unit}
              </Text>

            </View>


            {/* STATUS */}
            <View
              style={[
                styles.statusBadge,
                {
                  backgroundColor: product.background,
                },
              ]}
            >

              <Text
                style={[
                  styles.statusText,
                  {
                    color: product.color,
                  },
                ]}
              >
                {product.status}
              </Text>

            </View>

          </View>

        ))}


        {/* ADD PRODUCT */}
        <Pressable style={styles.addButton}>

          <Text style={styles.addIcon}>
            +
          </Text>

          <Text style={styles.addButtonText}>
            Add Product
          </Text>

        </Pressable>


        {/* INFO */}
        <View style={styles.infoCard}>

          <Text style={styles.infoTitle}>
            Inventory monitoring
          </Text>

          <Text style={styles.infoText}>
            Product quantities and storage conditions
            will eventually be synchronized with the
            ColdWatch backend and database.
          </Text>

        </View>

      </ScrollView>

    </View>
  );
}


const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },


  /* HEADER */

  header: {
    backgroundColor: "#0f172a",
    paddingTop: 55,
    paddingHorizontal: 24,
    paddingBottom: 25,
  },

  title: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 13,
    marginTop: 5,
  },


  /* CONTENT */

  content: {
    padding: 24,
    paddingBottom: 110,
  },


  /* SUMMARY */

  summaryCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    paddingVertical: 20,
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

  summaryMain: {
    flex: 1.3,
    alignItems: "center",
  },

  summaryNumber: {
    color: "#2563eb",
    fontSize: 30,
    fontWeight: "800",
  },

  summaryLabel: {
    color: "#64748b",
    fontSize: 10,
    marginTop: 3,
  },

  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: "#e2e8f0",
  },

  summaryItem: {
    flex: 1,
    alignItems: "center",
  },

  summarySmallNumber: {
    color: "#0f172a",
    fontSize: 20,
    fontWeight: "800",
  },

  summarySmallLabel: {
    color: "#64748b",
    fontSize: 10,
    marginTop: 3,
  },


  /* GENERAL CARD */

  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 18,
    marginTop: 13,

    shadowColor: "#0f172a",
    shadowOpacity: 0.05,
    shadowRadius: 7,
    shadowOffset: {
      width: 0,
      height: 3,
    },

    elevation: 2,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  cardTitle: {
    color: "#0f172a",
    fontSize: 15,
    fontWeight: "700",
  },

  cardSubtitle: {
    color: "#94a3b8",
    fontSize: 11,
    marginTop: 3,
  },

  capacityPercentage: {
    color: "#2563eb",
    fontSize: 20,
    fontWeight: "800",
  },

  progressBackground: {
    height: 9,
    backgroundColor: "#e2e8f0",
    borderRadius: 10,
    marginTop: 17,
    overflow: "hidden",
  },

  progress: {
    width: "67%",
    height: "100%",
    backgroundColor: "#2563eb",
    borderRadius: 10,
  },


  /* SECTION */

  sectionTitle: {
    color: "#0f172a",
    fontSize: 19,
    fontWeight: "800",
    marginTop: 26,
    marginBottom: 12,
  },


  /* PRODUCT */

  productCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 15,
    marginBottom: 10,

    flexDirection: "row",
    alignItems: "center",

    shadowColor: "#0f172a",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 1,
  },

  productIcon: {
    width: 47,
    height: 47,
    borderRadius: 14,
    backgroundColor: "#dbeafe",
    alignItems: "center",
    justifyContent: "center",
  },

  productIconText: {
    color: "#2563eb",
    fontSize: 20,
    fontWeight: "800",
  },

  productInfo: {
    flex: 1,
    marginLeft: 13,
  },

  productName: {
    color: "#0f172a",
    fontSize: 14,
    fontWeight: "700",
  },

  productCategory: {
    color: "#94a3b8",
    fontSize: 10,
    marginTop: 2,
  },

  quantity: {
    color: "#64748b",
    fontSize: 11,
    marginTop: 5,
    fontWeight: "600",
  },


  /* STATUS */

  statusBadge: {
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },

  statusText: {
    fontSize: 9,
    fontWeight: "800",
  },


  /* ADD */

  addButton: {
    height: 52,
    borderRadius: 15,
    backgroundColor: "#2563eb",
    marginTop: 8,

    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  addIcon: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "300",
    marginRight: 8,
  },

  addButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },


  /* INFO */

  infoCard: {
    backgroundColor: "#eff6ff",
    borderRadius: 15,
    padding: 16,
    marginTop: 15,
    borderWidth: 1,
    borderColor: "#dbeafe",
  },

  infoTitle: {
    color: "#1d4ed8",
    fontSize: 12,
    fontWeight: "800",
  },

  infoText: {
    color: "#64748b",
    fontSize: 11,
    lineHeight: 17,
    marginTop: 5,
  },

});