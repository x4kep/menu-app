import { View, Text, ScrollView, Pressable, StyleSheet } from "react-native";
import { useState } from "react";

const categories = ["Popular", "Coffee", "Tea", "Food", "Pastries"];

const menuItems = [
  { id: "1", name: "Flat White", desc: "Double ristretto, steamed milk", price: "€3.80", emoji: "☕", category: "Coffee", pts: 10 },
  { id: "2", name: "Cappuccino", desc: "Espresso, steamed milk foam", price: "€3.50", emoji: "☕", category: "Coffee", pts: 10 },
  { id: "3", name: "Oat Latte", desc: "Espresso with oat milk", price: "€4.20", emoji: "🥛", category: "Coffee", pts: 15 },
  { id: "4", name: "Matcha Latte", desc: "Ceremonial grade matcha, milk", price: "€4.50", emoji: "🍵", category: "Tea", pts: 15 },
  { id: "5", name: "Chai Latte", desc: "Spiced chai, steamed milk", price: "€4.00", emoji: "🍵", category: "Tea", pts: 10 },
  { id: "6", name: "Croissant", desc: "Freshly baked, butter croissant", price: "€2.50", emoji: "🥐", category: "Pastries", pts: 8 },
  { id: "7", name: "Avocado Toast", desc: "Sourdough, avo, chilli flakes", price: "€6.50", emoji: "🥑", category: "Food", pts: 8 },
  { id: "8", name: "Banana Bread", desc: "Warm, with walnuts", price: "€3.00", emoji: "🍞", category: "Pastries", pts: 8 },
  { id: "9", name: "Açaí Bowl", desc: "Açaí, granola, berries", price: "€7.50", emoji: "🫐", category: "Food", pts: 8 },
  { id: "10", name: "Cold Brew", desc: "12hr cold-steeped, smooth", price: "€4.00", emoji: "🧊", category: "Coffee", pts: 10 },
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
