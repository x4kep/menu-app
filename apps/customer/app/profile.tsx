import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";

const visitHistory = [
  { date: "Today", time: "8:15 AM", items: "Flat White, Croissant", pts: "+14" },
  { date: "Yesterday", time: "8:30 AM", items: "Oat Latte x2", pts: "+20" },
  { date: "Mar 27", time: "7:45 AM", items: "Cold Brew, Banana Bread", pts: "+18" },
  { date: "Mar 26", time: "9:00 AM", items: "Flat White", pts: "+10" },
  { date: "Mar 25", time: "8:20 AM", items: "Cappuccino, Croissant", pts: "+18" },
];

export default function ProfileScreen() {
  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>S</Text>
        </View>
        <Text style={styles.name}>Sarah Johnson</Text>
        <Text style={styles.email}>sarah.j@email.com</Text>
        <View style={styles.tierRow}>
          <View style={styles.tierBadge}>
            <Text style={styles.tierText}>Silver Member</Text>
          </View>
          <Text style={styles.memberSince}>Member since Jan 2025</Text>
        </View>
      </View>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>340</Text>
          <Text style={styles.statLabel}>Points</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>47</Text>
          <Text style={styles.statLabel}>Visits</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>3</Text>
          <Text style={styles.statLabel}>Streak</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>2</Text>
          <Text style={styles.statLabel}>Referrals</Text>
        </View>
      </View>

      {/* Subscription */}
      <View style={styles.subCard}>
        <View style={styles.subHeader}>
          <Text style={styles.subTitle}>Subscription</Text>
          <View style={styles.subBadge}>
            <Text style={styles.subBadgeText}>No Plan</Text>
          </View>
        </View>
        <Text style={styles.subDesc}>Subscribe for daily coffee, bonus points, and priority queue.</Text>
        <View style={styles.plans}>
          {[
            { name: "Starter", price: "€19/mo", detail: "15 coffees" },
            { name: "Daily", price: "€29/mo", detail: "1 per day" },
            { name: "VIP", price: "€49/mo", detail: "Unlimited" },
          ].map((plan) => (
            <Pressable key={plan.name} style={styles.planCard}>
              <Text style={styles.planName}>{plan.name}</Text>
              <Text style={styles.planPrice}>{plan.price}</Text>
              <Text style={styles.planDetail}>{plan.detail}</Text>
            </Pressable>
          ))}
        </View>
      </View>

      {/* Referral */}
      <View style={styles.referCard}>
        <Text style={styles.referTitle}>Refer a Friend</Text>
        <Text style={styles.referDesc}>Share your link — both of you get rewarded!</Text>
        <View style={styles.referLink}>
          <Text style={styles.referLinkText}>cvet.cafe/r/sarah-j</Text>
        </View>
        <Pressable style={styles.shareButton}>
          <Text style={styles.shareButtonText}>Share Link</Text>
        </Pressable>
        <Text style={styles.referReward}>You get: +100 pts + 3 spins | Friend gets: Free coffee</Text>
      </View>

      {/* Visit History */}
      <Text style={styles.sectionTitle}>Visit History</Text>
      {visitHistory.map((v, i) => (
        <View key={i} style={styles.visitRow}>
          <View style={styles.visitLeft}>
            <Text style={styles.visitDate}>{v.date} · {v.time}</Text>
            <Text style={styles.visitItems}>{v.items}</Text>
          </View>
          <Text style={styles.visitPts}>{v.pts}</Text>
        </View>
      ))}

      {/* Settings Menu */}
      <Text style={[styles.sectionTitle, { marginTop: 24 }]}>Settings</Text>
      <View style={styles.menuCard}>
        {[
          { label: "Payment Methods", icon: "💳" },
          { label: "Notifications", icon: "🔔" },
          { label: "Language", icon: "🌐" },
          { label: "Help & Support", icon: "❓" },
          { label: "Privacy Policy", icon: "🔒" },
        ].map((item, i) => (
          <Pressable key={item.label} style={[styles.menuRow, i < 4 && styles.menuRowBorder]}>
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={styles.menuLabel}>{item.label}</Text>
            <Text style={styles.menuArrow}>›</Text>
          </Pressable>
        ))}
      </View>

      {/* Logout */}
      <Pressable style={styles.logoutButton}>
        <Text style={styles.logoutText}>Log Out</Text>
      </Pressable>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F4", padding: 20 },

  profileHeader: { alignItems: "center", marginBottom: 20 },
  avatar: {
    width: 80, height: 80, borderRadius: 40,
    backgroundColor: "#2C1810", alignItems: "center", justifyContent: "center",
  },
  avatarText: { color: "#D4A574", fontSize: 32, fontWeight: "bold" },
  name: { fontSize: 22, fontWeight: "bold", color: "#2C1810", marginTop: 12 },
  email: { fontSize: 14, color: "#8C7B6B", marginTop: 4 },
  tierRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 10 },
  tierBadge: { backgroundColor: "#D4A574", paddingHorizontal: 12, paddingVertical: 4, borderRadius: 10 },
  tierText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  memberSince: { fontSize: 12, color: "#8C7B6B" },

  statsRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  statBox: {
    flex: 1, backgroundColor: "#fff", borderRadius: 12, padding: 14,
    alignItems: "center", borderWidth: 1, borderColor: "#E8E0D8",
  },
  statValue: { fontSize: 22, fontWeight: "bold", color: "#2C1810" },
  statLabel: { fontSize: 11, color: "#8C7B6B", marginTop: 2 },

  subCard: { backgroundColor: "#fff", borderRadius: 14, padding: 20, borderWidth: 1, borderColor: "#E8E0D8", marginBottom: 16 },
  subHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  subTitle: { fontSize: 18, fontWeight: "bold", color: "#2C1810" },
  subBadge: { backgroundColor: "#F0EBE6", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8 },
  subBadgeText: { fontSize: 12, color: "#8C7B6B", fontWeight: "600" },
  subDesc: { fontSize: 13, color: "#8C7B6B", marginTop: 6, marginBottom: 14 },
  plans: { flexDirection: "row", gap: 8 },
  planCard: {
    flex: 1, backgroundColor: "#FAF7F4", borderRadius: 12, padding: 14, alignItems: "center",
    borderWidth: 1, borderColor: "#E8E0D8",
  },
  planName: { fontSize: 13, fontWeight: "700", color: "#2C1810" },
  planPrice: { fontSize: 16, fontWeight: "bold", color: "#D4A574", marginTop: 4 },
  planDetail: { fontSize: 11, color: "#8C7B6B", marginTop: 2 },

  referCard: { backgroundColor: "#2C1810", borderRadius: 14, padding: 20, marginBottom: 20 },
  referTitle: { fontSize: 18, fontWeight: "bold", color: "#fff" },
  referDesc: { fontSize: 13, color: "#A89080", marginTop: 4, marginBottom: 12 },
  referLink: { backgroundColor: "#3D2B1F", borderRadius: 10, padding: 14, marginBottom: 12 },
  referLinkText: { color: "#D4A574", fontSize: 14, fontWeight: "600", textAlign: "center" },
  shareButton: { backgroundColor: "#D4A574", borderRadius: 10, padding: 14, alignItems: "center" },
  shareButtonText: { color: "#fff", fontWeight: "bold", fontSize: 15 },
  referReward: { fontSize: 11, color: "#A89080", textAlign: "center", marginTop: 10 },

  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#2C1810", marginBottom: 12 },

  visitRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    backgroundColor: "#fff", borderRadius: 12, padding: 14, marginBottom: 8,
    borderWidth: 1, borderColor: "#E8E0D8",
  },
  visitLeft: { flex: 1 },
  visitDate: { fontSize: 12, color: "#8C7B6B" },
  visitItems: { fontSize: 14, color: "#2C1810", fontWeight: "500", marginTop: 2 },
  visitPts: { fontSize: 15, fontWeight: "bold", color: "#2E7D32" },

  menuCard: { backgroundColor: "#fff", borderRadius: 14, borderWidth: 1, borderColor: "#E8E0D8", marginBottom: 16 },
  menuRow: { flexDirection: "row", alignItems: "center", padding: 16 },
  menuRowBorder: { borderBottomWidth: 1, borderBottomColor: "#E8E0D8" },
  menuIcon: { fontSize: 20, marginRight: 12 },
  menuLabel: { flex: 1, fontSize: 15, color: "#2C1810" },
  menuArrow: { fontSize: 20, color: "#8C7B6B" },

  logoutButton: {
    padding: 16, borderRadius: 12, backgroundColor: "#fff",
    borderWidth: 1, borderColor: "#FFCDD2", alignItems: "center",
  },
  logoutText: { color: "#C62828", fontSize: 15, fontWeight: "600" },
});
