"use client";
import { useState } from "react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
};

const initialItems: MenuItem[] = [
  { id: "1", name: "Classic Burger", description: "Angus beef with lettuce, tomato, and special sauce", price: 14.99, category: "Mains", available: true },
  { id: "2", name: "Caesar Salad", description: "Romaine, parmesan, croutons, house caesar dressing", price: 11.99, category: "Starters", available: true },
  { id: "3", name: "Margherita Pizza", description: "San Marzano tomatoes, fresh mozzarella, basil", price: 16.99, category: "Mains", available: true },
  { id: "4", name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: 9.99, category: "Desserts", available: false },
  { id: "5", name: "Fish & Chips", description: "Beer-battered cod with hand-cut fries", price: 15.99, category: "Mains", available: true },
];

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);

  const toggleAvailability = (id: string) => {
    setItems(items.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Menu Management</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">Add, edit, and organize your menu items.</p>
        </div>
        <button className="px-4 py-2 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg text-sm font-medium transition">
          + Add Item
        </button>
      </div>

      <div className="flex gap-2 mb-6">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-sm transition ${
              filter === cat
                ? "bg-[var(--color-primary)] text-white"
                : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-left text-sm text-[var(--color-text-muted)]">
              <th className="p-4">Item</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className="border-b border-[var(--color-border)] last:border-0">
                <td className="p-4">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-[var(--color-text-muted)]">{item.description}</div>
                </td>
                <td className="p-4 text-sm">{item.category}</td>
                <td className="p-4 text-sm font-medium">${item.price.toFixed(2)}</td>
                <td className="p-4">
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    item.available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                  }`}>
                    {item.available ? "Available" : "Unavailable"}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button className="text-sm text-[var(--color-primary)] hover:underline">Edit</button>
                    <button onClick={() => toggleAvailability(item.id)} className="text-sm text-[var(--color-text-muted)] hover:underline">
                      {item.available ? "Disable" : "Enable"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
