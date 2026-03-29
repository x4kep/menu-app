import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

export default function HomeScreen() {
  const points = 340;
  const streak = 3;
  const todayOffer = "Late slana karamela -30% do 16h";

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Good morning,</Text>
          <Text style={styles.name}>Sarah</Text>
        </View>
        <View style={styles.qrButton}>
          <Text style={styles.qrText}>QR</Text>
        </View>
      </View>

      {/* Points Card */}
      <View style={styles.pointsCard}>
        <Text style={styles.pointsLabel}>Your Points</Text>
        <Text style={styles.pointsValue}>{points}</Text>
        <View style={styles.tierBadge}>
          <Text style={styles.tierText}>Silver Tier</Text>
        </View>
        <Text style={styles.nextReward}>160 pts until free large coffee</Text>
      </View>

      {/* Streak Banner */}
      <View style={styles.streakBanner}>
        <Text style={styles.streakEmoji}>🔥</Text>
        <View style={styles.streakInfo}>
          <Text style={styles.streakTitle}>{streak}-Day Streak!</Text>
          <Text style={styles.streakSub}>Come back tomorrow for +25 bonus pts</Text>
        </View>
      </View>

      {/* Daily Spin */}
      <Pressable style={styles.spinCard}>
        <View style={styles.spinWheel}>
          <Text style={styles.spinWheelText}>🎡</Text>
        </View>
        <View style={styles.spinInfo}>
          <Text style={styles.spinTitle}>Daily Spin</Text>
          <Text style={styles.spinSub}>Tap to spin for a surprise reward!</Text>
        </View>
        <View style={styles.spinBadge}>
          <Text style={styles.spinBadgeText}>1 spin</Text>
        </View>
      </Pressable>

      {/* Today's Offer */}
      <View style={styles.offerCard}>
        <Text style={styles.offerLabel}>TODAY'S OFFER</Text>
        <Text style={styles.offerText}>{todayOffer}</Text>
        <Pressable style={styles.offerButton}>
          <Text style={styles.offerButtonText}>Claim Now</Text>
        </Pressable>
      </View>

      {/* Stamp Card Preview */}
      <View style={styles.stampCard}>
        <Text style={styles.stampTitle}>Stamp Card</Text>
        <Text style={styles.stampSub}>Buy 10, get 1 FREE</Text>
        <View style={styles.stamps}>
          {Array.from({ length: 10 }).map((_, i) => (
            <View
              key={i}
              style={[styles.stamp, i < 7 ? styles.stampFilled : styles.stampEmpty]}
            >
              <Text style={styles.stampText}>{i < 7 ? "☕" : `${i + 1}`}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.stampProgress}>3 more visits until free coffee!</Text>
      </View>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Pressable style={styles.actionCard}>
          <Text style={styles.actionEmoji}>📱</Text>
          <Text style={styles.actionLabel}>Pre-Order</Text>
          <Text style={styles.actionSub}>Skip the line</Text>
        </Pressable>
        <Pressable style={styles.actionCard}>
          <Text style={styles.actionEmoji}>🎟️</Text>
          <Text style={styles.actionLabel}>Refer Friend</Text>
          <Text style={styles.actionSub}>Both get rewarded</Text>
        </Pressable>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F4" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 16,
  },
  greeting: { fontSize: 14, color: "#8C7B6B" },
  name: { fontSize: 26, fontWeight: "bold", color: "#2C1810" },
  qrButton: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: "#2C1810",
    alignItems: "center",
    justifyContent: "center",
  },
  qrText: { color: "#fff", fontWeight: "bold", fontSize: 14 },

  pointsCard: {
    marginHorizontal: 20,
    backgroundColor: "#2C1810",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 16,
  },
  pointsLabel: { color: "#D4A574", fontSize: 13, letterSpacing: 1, textTransform: "uppercase" },
  pointsValue: { color: "#fff", fontSize: 56, fontWeight: "bold", marginVertical: 4 },
  tierBadge: { backgroundColor: "#D4A574", paddingHorizontal: 14, paddingVertical: 4, borderRadius: 12, marginTop: 4 },
  tierText: { color: "#2C1810", fontSize: 12, fontWeight: "700" },
  nextReward: { color: "#A89080", fontSize: 13, marginTop: 12 },

  streakBanner: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    backgroundColor: "#FFF3E0",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
  },
  streakEmoji: { fontSize: 32, marginRight: 12 },
  streakInfo: { flex: 1 },
  streakTitle: { fontSize: 16, fontWeight: "700", color: "#E65100" },
  streakSub: { fontSize: 13, color: "#BF360C", marginTop: 2 },

  spinCard: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E8E0D8",
  },
  spinWheel: { marginRight: 12 },
  spinWheelText: { fontSize: 36 },
  spinInfo: { flex: 1 },
  spinTitle: { fontSize: 16, fontWeight: "700", color: "#2C1810" },
  spinSub: { fontSize: 13, color: "#8C7B6B", marginTop: 2 },
  spinBadge: { backgroundColor: "#D4A574", paddingHorizontal: 12, paddingVertical: 6, borderRadius: 10 },
  spinBadgeText: { color: "#fff", fontWeight: "700", fontSize: 12 },

  offerCard: {
    marginHorizontal: 20,
    backgroundColor: "#D4A574",
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
  },
  offerLabel: { color: "#2C1810", fontSize: 11, letterSpacing: 1.5, fontWeight: "700" },
  offerText: { color: "#fff", fontSize: 20, fontWeight: "bold", marginTop: 6 },
  offerButton: {
    backgroundColor: "#2C1810",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    alignSelf: "flex-start",
    marginTop: 14,
  },
  offerButtonText: { color: "#fff", fontWeight: "700", fontSize: 14 },

  stampCard: {
    marginHorizontal: 20,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E8E0D8",
  },
  stampTitle: { fontSize: 18, fontWeight: "bold", color: "#2C1810" },
  stampSub: { fontSize: 13, color: "#8C7B6B", marginTop: 2, marginBottom: 16 },
  stamps: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  stamp: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  stampFilled: { backgroundColor: "#D4A574" },
  stampEmpty: { backgroundColor: "#F0EBE6", borderWidth: 2, borderColor: "#E0D6CC", borderStyle: "dashed" },
  stampText: { fontSize: 18 },
  stampProgress: { textAlign: "center", marginTop: 14, fontSize: 13, color: "#8C7B6B" },

  quickActions: {
    flexDirection: "row",
    gap: 12,
    marginHorizontal: 20,
    marginBottom: 16,
  },
  actionCard: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E8E0D8",
  },
  actionEmoji: { fontSize: 28, marginBottom: 8 },
  actionLabel: { fontSize: 14, fontWeight: "700", color: "#2C1810" },
  actionSub: { fontSize: 12, color: "#8C7B6B", marginTop: 2 },
});
