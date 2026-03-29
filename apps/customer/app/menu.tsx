import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useState } from "react";

const categories = ["Popular", "Kafe", "Specijalna", "Napici", "Čaj", "Hrana", "Dezerti"];

const menuItems = [
  // KAFE
  { id: "1", name: "Espreso S", desc: "250ml", price: "RSD 150", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "2", name: "Amerikano M", desc: "350ml", price: "RSD 350", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "3", name: "Kapučino S", desc: "250ml", price: "RSD 350", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "4", name: "Kapučino M", desc: "350ml", price: "RSD 450", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "5", name: "Late S", desc: "250ml", price: "RSD 350", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "6", name: "Late M", desc: "350ml", price: "RSD 450", emoji: "☕", category: "Kafe", pts: 10 },
  { id: "7", name: "Flat White S", desc: "250ml", price: "RSD 425", emoji: "☕", category: "Kafe", pts: 15 },
  { id: "8", name: "V60 / Hario M", desc: "350ml — Pour over", price: "RSD 575", emoji: "☕", category: "Kafe", pts: 15 },
  { id: "9", name: "Domaća kafa M", desc: "350ml — Turkish coffee", price: "RSD 300", emoji: "☕", category: "Kafe", pts: 10 },
  // SPECIJALNA KAFA
  { id: "10", name: "Late bundeva S", desc: "250ml — Pumpkin latte", price: "RSD 488", emoji: "🎃", category: "Specijalna", pts: 15 },
  { id: "11", name: "Late slana karamela M", desc: "350ml — Salted caramel", price: "RSD 575", emoji: "🍯", category: "Specijalna", pts: 15 },
  { id: "12", name: "Kapućino vanila M", desc: "350ml — Vanilla cappuccino", price: "RSD 563", emoji: "🍦", category: "Specijalna", pts: 15 },
  { id: "13", name: "Masala late M", desc: "350ml — Masala latte", price: "RSD 575", emoji: "🫖", category: "Specijalna", pts: 15 },
  // OSTALI NAPICI
  { id: "14", name: "Topla čokolada M", desc: "350ml — Hot chocolate", price: "RSD 563", emoji: "🍫", category: "Napici", pts: 10 },
  { id: "15", name: "Plazma šejk M", desc: "350ml — Plazma milkshake", price: "RSD 500", emoji: "🥤", category: "Napici", pts: 10 },
  { id: "16", name: "Matcha late M", desc: "350ml — Matcha latte", price: "RSD 563", emoji: "🍵", category: "Napici", pts: 15 },
  { id: "17", name: "Ceđena pomorandža M", desc: "350ml — Fresh orange juice", price: "RSD 625", emoji: "🍊", category: "Napici", pts: 10 },
  // ČAJ
  { id: "18", name: "Crni čaj", desc: "400ml — Black tea", price: "RSD 375", emoji: "🫖", category: "Čaj", pts: 10 },
  { id: "19", name: "Zeleni čaj", desc: "400ml — Green tea", price: "RSD 375", emoji: "🍃", category: "Čaj", pts: 10 },
  { id: "20", name: "Čaj od nane", desc: "400ml — Mint tea", price: "RSD 375", emoji: "🌿", category: "Čaj", pts: 10 },
  // HRANA
  { id: "21", name: "Sirniki (3 kom)", desc: "Cottage cheese pancakes", price: "RSD 738", emoji: "🥞", category: "Hrana", pts: 8 },
  { id: "22", name: "Avokado tost", desc: "Hleb, avokado, jaje, pesto", price: "RSD 775", emoji: "🥑", category: "Hrana", pts: 8 },
  // DEZERTI
  { id: "23", name: "Brauni", desc: "Čokoladni dezert", price: "RSD 360", emoji: "🍫", category: "Dezerti", pts: 8 },
  { id: "24", name: "Mafin sa borovnicom", desc: "Mekani mafin", price: "RSD 350", emoji: "🧁", category: "Dezerti", pts: 8 },
  { id: "25", name: "Pannacotta sa mangom", desc: "Kremasti dezert sa voćnim sosom", price: "RSD 330", emoji: "🍮", category: "Dezerti", pts: 8 },
  { id: "26", name: "Makaron (3 kom)", desc: "Mini-kolačići od badema", price: "RSD 260", emoji: "🍪", category: "Dezerti", pts: 8 },
  { id: "27", name: "Vafl tuba", desc: "Sa kondenzovanim mlekom", price: "RSD 400", emoji: "🧇", category: "Dezerti", pts: 8 },
];

export default function MenuScreen() {
  const [selected, setSelected] = useState("Popular");

  const filtered = selected === "Popular"
    ? menuItems.slice(0, 6)
    : menuItems.filter((i) => i.category === selected);

  return (
    <ScrollView style={styles.container}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categories}>
        {categories.map((cat) => (
          <Pressable
            key={cat}
            onPress={() => setSelected(cat)}
            style={[styles.chip, selected === cat && styles.chipActive]}
          >
            <Text style={[styles.chipText, selected === cat && styles.chipTextActive]}>{cat}</Text>
          </Pressable>
        ))}
      </ScrollView>

      <View style={styles.list}>
        {filtered.map((item) => (
          <Pressable key={item.id} style={styles.card}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <View style={styles.info}>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={styles.itemDesc}>{item.desc}</Text>
              <View style={styles.priceRow}>
                <Text style={styles.price}>{item.price}</Text>
                <Text style={styles.ptsLabel}>+{item.pts} pts</Text>
              </View>
            </View>
            <Pressable style={styles.addBtn}>
              <Text style={styles.addBtnText}>+</Text>
            </Pressable>
          </Pressable>
        ))}
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FAF7F4" },
  categories: { paddingHorizontal: 16, paddingVertical: 16 },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#E8E0D8",
    marginRight: 8,
  },
  chipActive: { backgroundColor: "#2C1810", borderColor: "#2C1810" },
  chipText: { fontSize: 14, color: "#8C7B6B", fontWeight: "600" },
  chipTextActive: { color: "#fff" },
  list: { paddingHorizontal: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E8E0D8",
  },
  emoji: { fontSize: 36, marginRight: 14 },
  info: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "700", color: "#2C1810" },
  itemDesc: { fontSize: 12, color: "#8C7B6B", marginTop: 2 },
  priceRow: { flexDirection: "row", alignItems: "center", gap: 8, marginTop: 6 },
  price: { fontSize: 16, fontWeight: "bold", color: "#2C1810" },
  ptsLabel: { fontSize: 11, color: "#D4A574", fontWeight: "700", backgroundColor: "#FFF3E0", paddingHorizontal: 6, paddingVertical: 2, borderRadius: 6 },
  addBtn: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: "#D4A574",
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: { color: "#fff", fontSize: 22, fontWeight: "bold" },
});
