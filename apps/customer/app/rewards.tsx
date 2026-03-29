import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

const rewards = [
  { name: "Free Espresso", pts: 100, emoji: "☕", tier: "Bronze", unlocked: true },
  { name: "Free Large Coffee", pts: 250, emoji: "🥤", tier: "Silver", unlocked: true },
  { name: "Free Drink + Pastry", pts: 500, emoji: "🎂", tier: "Gold", unlocked: false },
  { name: "Branded Mug + Month Discounts", pts: 1000, emoji: "🏆", tier: "VIP", unlocked: false },
];

const spinPrizes = [
  { label: "Free Coffee", emoji: "☕", color: "#D4A574" },
  { label: "-20% Off", emoji: "🏷️", color: "#E65100" },
  { label: "Free Mug", emoji: "🍵", color: "#2E7D32" },
  { label: "+50 Pts", emoji: "✨", color: "#1565C0" },
  { label: "Spin Again", emoji: "🔄", color: "#6A1B9A" },
  { label: "-10% Off", emoji: "💰", color: "#C62828" },
];

const history = [
  { action: "Earned from order #0421", pts: "+14", date: "Today" },
  { action: "Daily streak bonus (Day 3)", pts: "+25", date: "Today" },
  { action: "Redeemed Free Espresso", pts: "-100", date: "Yesterday" },
  { action: "Spin wheel — +50 pts", pts: "+50", date: "Yesterday" },
  { action: "Earned from order #0418", pts: "+18", date: "Mar 27" },
  { action: "Referral bonus", pts: "+100", date: "Mar 25" },
];

export default function RewardsScreen() {
  const points = 340;

  return (
    <ScrollView style={styles.container}>
      {/* Points Summary */}
      <View style={styles.pointsBanner}>
        <Text style={styles.bannerPts}>{points} pts</Text>
        <Text style={styles.bannerTier}>Silver Tier</Text>
      </View>

      {/* Stamp Card */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Stamp Card</Text>
        <Text style={styles.cardSub}>Buy 10, get 1 FREE</Text>
        <View style={styles.stamps}>
          {Array.from({ length: 10 }).map((_, i) => (
            <View key={i} style={[styles.stamp, i < 7 ? styles.stampFilled : styles.stampEmpty]}>
              <Text style={styles.stampText}>{i < 7 ? "☕" : `${i + 1}`}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Daily Spin Wheel */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Daily Spin</Text>
        <Text style={styles.cardSub}>Spin once a day for a surprise reward</Text>
        <View style={styles.spinGrid}>
          {spinPrizes.map((p) => (
            <View key={p.label} style={[styles.spinSlice, { backgroundColor: p.color + "15" }]}>
              <Text style={styles.spinEmoji}>{p.emoji}</Text>
              <Text style={[styles.spinLabel, { color: p.color }]}>{p.label}</Text>
            </View>
          ))}
        </View>
        <Pressable style={styles.spinButton}>
          <Text style={styles.spinButtonText}>Spin Now!</Text>
        </Pressable>
        <Text style={styles.spinNote}>1 spin available · Resets at midnight</Text>
      </View>

      {/* Reward Tiers */}
      <Text style={styles.sectionTitle}>Rewards Catalogue</Text>
      {rewards.map((r) => (
        <View key={r.name} style={styles.rewardCard}>
          <Text style={styles.rewardEmoji}>{r.emoji}</Text>
          <View style={styles.rewardInfo}>
            <Text style={styles.rewardName}>{r.name}</Text>
            <Text style={styles.rewardTier}>{r.tier} · {r.pts} pts</Text>
            {r.unlocked && (
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${Math.min((points / r.pts) * 100, 100)}%` }]} />
              </View>
            )}
          </View>
          <Pressable style={[styles.redeemBtn, !r.unlocked && styles.redeemBtnLocked, points >= r.pts && styles.redeemBtnReady]}>
            <Text style={[styles.redeemText, points >= r.pts && styles.redeemTextReady]}>
              {points >= r.pts ? "Redeem" : r.unlocked ? `${r.pts - points} to go` : "Locked"}
            </Text>
          </Pressable>
        </View>
      ))}

      {/* Points History */}
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Points History</Text>
      <View style={styles.card}>
        {history.map((h, i) => (
          <View key={i} style={[styles.historyRow, i < history.length - 1 && styles.historyBorder]}>
            <View style={styles.historyLeft}>
              <Text style={styles.historyAction}>{h.action}</Text>
              <Text style={styles.historyDate}>{h.date}</Text>
            </View>
            <Text style={[styles.historyPts, h.pts.startsWith("+") ? styles.ptsPlus : styles.ptsMinus]}>
              {h.pts}
            </Text>
          </View>
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F4", padding: 20 },

  pointsBanner: {
    backgroundColor: "#2C1810",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    marginBottom: 20,
  },
  bannerPts: { color: "#fff", fontSize: 40, fontWeight: "bold" },
  bannerTier: { color: "#D4A574", fontSize: 14, fontWeight: "600", marginTop: 4 },

  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 20,
    borderWidth: 1,
    borderColor: "#E8E0D8",
    marginBottom: 16,
  },
  cardTitle: { fontSize: 18, fontWeight: "bold", color: "#2C1810" },
  cardSub: { fontSize: 13, color: "#8C7B6B", marginTop: 2, marginBottom: 16 },

  stamps: { flexDirection: "row", flexWrap: "wrap", gap: 8, justifyContent: "center" },
  stamp: { width: 50, height: 50, borderRadius: 25, alignItems: "center", justifyContent: "center" },
  stampFilled: { backgroundColor: "#D4A574" },
  stampEmpty: { backgroundColor: "#F0EBE6", borderWidth: 2, borderColor: "#E0D6CC", borderStyle: "dashed" },
  stampText: { fontSize: 18 },

  spinGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 16 },
  spinSlice: { width: "30%", borderRadius: 12, padding: 12, alignItems: "center", flexGrow: 1 },
  spinEmoji: { fontSize: 24, marginBottom: 4 },
  spinLabel: { fontSize: 11, fontWeight: "700" },
  spinButton: { backgroundColor: "#D4A574", borderRadius: 12, padding: 16, alignItems: "center" },
  spinButtonText: { color: "#fff", fontSize: 17, fontWeight: "bold" },
  spinNote: { textAlign: "center", fontSize: 12, color: "#8C7B6B", marginTop: 8 },

  sectionTitle: { fontSize: 20, fontWeight: "bold", color: "#2C1810", marginBottom: 12 },

  rewardCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: "#E8E0D8",
    marginBottom: 10,
  },
  rewardEmoji: { fontSize: 32, marginRight: 12 },
  rewardInfo: { flex: 1 },
  rewardName: { fontSize: 15, fontWeight: "700", color: "#2C1810" },
  rewardTier: { fontSize: 12, color: "#8C7B6B", marginTop: 2 },
  progressBar: { height: 4, backgroundColor: "#F0EBE6", borderRadius: 2, marginTop: 6 },
  progressFill: { height: 4, backgroundColor: "#D4A574", borderRadius: 2 },
  redeemBtn: { backgroundColor: "#F0EBE6", paddingHorizontal: 14, paddingVertical: 8, borderRadius: 10 },
  redeemBtnLocked: { backgroundColor: "#F5F5F5" },
  redeemBtnReady: { backgroundColor: "#D4A574" },
  redeemText: { fontSize: 12, fontWeight: "700", color: "#8C7B6B" },
  redeemTextReady: { color: "#fff" },

  historyRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingVertical: 12 },
  historyBorder: { borderBottomWidth: 1, borderBottomColor: "#E8E0D8" },
  historyLeft: { flex: 1 },
  historyAction: { fontSize: 14, color: "#2C1810" },
  historyDate: { fontSize: 12, color: "#8C7B6B", marginTop: 2 },
  historyPts: { fontSize: 16, fontWeight: "bold" },
  ptsPlus: { color: "#2E7D32" },
  ptsMinus: { color: "#C62828" },
});
