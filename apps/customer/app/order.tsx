import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

const cartItems = [
  { id: "1", name: "Late slana karamela M", qty: 1, price: 575, emoji: "🍯" },
  { id: "2", name: "Mafin sa borovnicom", qty: 2, price: 350, emoji: "🧁" },
];

const pickupTimes = ["ASAP", "10:30", "11:00", "11:30", "12:00"];

const pastOrders = [
  { id: "#0421", date: "Today, 8:15 AM", items: "Late S, Mafin sa borovnicom", total: "RSD 700", status: "Ready", pts: 18 },
  { id: "#0420", date: "Yesterday, 9:00 AM", items: "Kapučino M x2", total: "RSD 900", status: "Completed", pts: 20 },
  { id: "#0418", date: "Mar 27, 7:45 AM", items: "V60 Hario, Brauni", total: "RSD 935", status: "Completed", pts: 23 },
];

export default function OrderScreen() {
  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);
  const ptsEarned = Math.floor(subtotal);

  return (
    <ScrollView style={styles.container}>
      {/* Current Cart */}
      <Text style={styles.sectionTitle}>Your Cart</Text>
      {cartItems.length > 0 ? (
        <View style={styles.cartCard}>
          {cartItems.map((item) => (
            <View key={item.id} style={styles.cartRow}>
              <Text style={styles.cartEmoji}>{item.emoji}</Text>
              <View style={styles.cartInfo}>
                <Text style={styles.cartName}>{item.name}</Text>
                <Text style={styles.cartQty}>x{item.qty}</Text>
              </View>
              <Text style={styles.cartPrice}>RSD {(item.price * item.qty).toLocaleString()}</Text>
            </View>
          ))}
          <View style={styles.cartDivider} />
          <View style={styles.cartTotalRow}>
            <Text style={styles.cartTotalLabel}>Total</Text>
            <Text style={styles.cartTotalValue}>RSD {subtotal.toLocaleString()}</Text>
          </View>
          <Text style={styles.ptsEarned}>You'll earn +{ptsEarned} pts with this order</Text>
        </View>
      ) : (
        <View style={styles.emptyCart}>
          <Text style={styles.emptyEmoji}>🛒</Text>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      )}

      {/* Pickup Time */}
      <Text style={styles.sectionTitle}>Pickup Time</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.timeRow}>
        {pickupTimes.map((time, i) => (
          <Pressable key={time} style={[styles.timeChip, i === 0 && styles.timeChipActive]}>
            <Text style={[styles.timeText, i === 0 && styles.timeTextActive]}>{time}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {/* Place Order Button */}
      <Pressable style={styles.orderButton}>
        <Text style={styles.orderButtonText}>Place Order — RSD {subtotal.toLocaleString()}</Text>
      </Pressable>
      <Text style={styles.skipLine}>Skip the line — your order will be ready when you arrive</Text>

      {/* Past Orders */}
      <Text style={[styles.sectionTitle, { marginTop: 30 }]}>Order History</Text>
      {pastOrders.map((order) => (
        <View key={order.id} style={styles.historyCard}>
          <View style={styles.historyHeader}>
            <Text style={styles.historyId}>{order.id}</Text>
            <View style={[styles.statusBadge, order.status === "Ready" ? styles.statusReady : styles.statusDone]}>
              <Text style={[styles.statusText, order.status === "Ready" ? styles.statusReadyText : styles.statusDoneText]}>
                {order.status}
              </Text>
            </View>
          </View>
          <Text style={styles.historyDate}>{order.date}</Text>
          <Text style={styles.historyItems}>{order.items}</Text>
          <View style={styles.historyFooter}>
            <Text style={styles.historyTotal}>{order.total}</Text>
            <Text style={styles.historyPts}>+{order.pts} pts earned</Text>
          </View>
        </View>
      ))}

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F4", padding: 20 },
  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#2C1810", marginBottom: 12 },

  cartCard: { backgroundColor: "#fff", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: "#E8E0D8", marginBottom: 20 },
  cartRow: { flexDirection: "row", alignItems: "center", paddingVertical: 10 },
  cartEmoji: { fontSize: 28, marginRight: 12 },
  cartInfo: { flex: 1 },
  cartName: { fontSize: 15, fontWeight: "600", color: "#2C1810" },
  cartQty: { fontSize: 13, color: "#8C7B6B" },
  cartPrice: { fontSize: 15, fontWeight: "bold", color: "#2C1810" },
  cartDivider: { height: 1, backgroundColor: "#E8E0D8", marginVertical: 10 },
  cartTotalRow: { flexDirection: "row", justifyContent: "space-between" },
  cartTotalLabel: { fontSize: 16, fontWeight: "700", color: "#2C1810" },
  cartTotalValue: { fontSize: 16, fontWeight: "700", color: "#2C1810" },
  ptsEarned: { fontSize: 12, color: "#D4A574", fontWeight: "600", marginTop: 8, textAlign: "center" },

  emptyCart: { alignItems: "center", padding: 30, backgroundColor: "#fff", borderRadius: 14, borderWidth: 1, borderColor: "#E8E0D8", marginBottom: 20 },
  emptyEmoji: { fontSize: 40 },
  emptyText: { fontSize: 14, color: "#8C7B6B", marginTop: 8 },

  timeRow: { marginBottom: 20 },
  timeChip: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E8E0D8",
    marginRight: 8,
  },
  timeChipActive: { backgroundColor: "#2C1810", borderColor: "#2C1810" },
  timeText: { fontSize: 14, fontWeight: "600", color: "#8C7B6B" },
  timeTextActive: { color: "#fff" },

  orderButton: {
    backgroundColor: "#D4A574",
    borderRadius: 14,
    padding: 18,
    alignItems: "center",
  },
  orderButtonText: { color: "#fff", fontSize: 17, fontWeight: "bold" },
  skipLine: { fontSize: 12, color: "#8C7B6B", textAlign: "center", marginTop: 8 },

  historyCard: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8E0D8",
    marginBottom: 10,
  },
  historyHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  historyId: { fontSize: 15, fontWeight: "bold", color: "#2C1810" },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  statusReady: { backgroundColor: "#FFF3E0" },
  statusDone: { backgroundColor: "#E8F5E9" },
  statusText: { fontSize: 12, fontWeight: "600" },
  statusReadyText: { color: "#E65100" },
  statusDoneText: { color: "#2E7D32" },
  historyDate: { fontSize: 12, color: "#8C7B6B", marginTop: 4 },
  historyItems: { fontSize: 14, color: "#5C4B3B", marginTop: 6 },
  historyFooter: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 10, paddingTop: 10, borderTopWidth: 1, borderTopColor: "#E8E0D8" },
  historyTotal: { fontSize: 15, fontWeight: "bold", color: "#2C1810" },
  historyPts: { fontSize: 12, color: "#D4A574", fontWeight: "600" },
});
