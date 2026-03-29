"use client";
import { useState } from "react";
import { Plus, Pencil, ToggleLeft, ToggleRight, X, Trash2 } from "lucide-react";

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  available: boolean;
};

const initialItems: MenuItem[] = [
  // KAFE
  { id: "1", name: "Espreso S", description: "250ml", price: 150, category: "Kafe", available: true },
  { id: "2", name: "Espreso M", description: "350ml", price: 300, category: "Kafe", available: true },
  { id: "3", name: "Amerikano S", description: "250ml", price: 300, category: "Kafe", available: true },
  { id: "4", name: "Amerikano M", description: "350ml", price: 350, category: "Kafe", available: true },
  { id: "5", name: "Kapučino S", description: "250ml", price: 350, category: "Kafe", available: true },
  { id: "6", name: "Kapučino M", description: "350ml", price: 450, category: "Kafe", available: true },
  { id: "7", name: "Kapučino L", description: "450ml", price: 513, category: "Kafe", available: true },
  { id: "8", name: "Late S", description: "250ml", price: 350, category: "Kafe", available: true },
  { id: "9", name: "Late M", description: "350ml", price: 450, category: "Kafe", available: true },
  { id: "10", name: "Late L", description: "450ml", price: 513, category: "Kafe", available: true },
  { id: "11", name: "Flat White S", description: "250ml", price: 425, category: "Kafe", available: true },
  { id: "12", name: "V60 / Hario M", description: "350ml", price: 575, category: "Kafe", available: true },
  { id: "13", name: "Domaća kafa M", description: "350ml", price: 300, category: "Kafe", available: true },
  // SPECIJALNA KAFA
  { id: "14", name: "Late bundeva S", description: "250ml — Pumpkin latte", price: 488, category: "Specijalna kafa", available: true },
  { id: "15", name: "Late bundeva M", description: "350ml — Pumpkin latte", price: 550, category: "Specijalna kafa", available: true },
  { id: "16", name: "Late bundeva L", description: "450ml — Pumpkin latte", price: 613, category: "Specijalna kafa", available: true },
  { id: "17", name: "Late slana karamela S", description: "250ml — Salted caramel latte", price: 500, category: "Specijalna kafa", available: true },
  { id: "18", name: "Late slana karamela M", description: "350ml — Salted caramel latte", price: 575, category: "Specijalna kafa", available: true },
  { id: "19", name: "Late slana karamela L", description: "450ml — Salted caramel latte", price: 675, category: "Specijalna kafa", available: true },
  { id: "20", name: "Kapućino vanila S", description: "250ml — Vanilla cappuccino", price: 463, category: "Specijalna kafa", available: true },
  { id: "21", name: "Kapućino vanila M", description: "350ml — Vanilla cappuccino", price: 563, category: "Specijalna kafa", available: true },
  { id: "22", name: "Kapućino vanila L", description: "450ml — Vanilla cappuccino", price: 650, category: "Specijalna kafa", available: true },
  { id: "23", name: "Masala late S", description: "250ml — Masala latte", price: 500, category: "Specijalna kafa", available: true },
  { id: "24", name: "Masala late M", description: "350ml — Masala latte", price: 575, category: "Specijalna kafa", available: true },
  { id: "25", name: "Masala late L", description: "450ml — Masala latte", price: 675, category: "Specijalna kafa", available: true },
  // OSTALI NAPICI
  { id: "26", name: "Kakao S", description: "250ml", price: 288, category: "Ostali napici", available: true },
  { id: "27", name: "Kakao M", description: "350ml", price: 375, category: "Ostali napici", available: true },
  { id: "28", name: "Kakao L", description: "450ml", price: 463, category: "Ostali napici", available: true },
  { id: "29", name: "Topla čokolada S", description: "250ml — Hot chocolate", price: 450, category: "Ostali napici", available: true },
  { id: "30", name: "Topla čokolada M", description: "350ml — Hot chocolate", price: 563, category: "Ostali napici", available: true },
  { id: "31", name: "Plazma šejk M", description: "350ml — Plazma milkshake", price: 500, category: "Ostali napici", available: true },
  { id: "32", name: "Milkšejk M", description: "350ml — Milkshake", price: 500, category: "Ostali napici", available: true },
  { id: "33", name: "Matcha late M", description: "350ml — Matcha latte", price: 563, category: "Ostali napici", available: true },
  { id: "34", name: "Ceđena pomorandža S", description: "250ml — Fresh squeezed orange juice", price: 413, category: "Ostali napici", available: true },
  { id: "35", name: "Ceđena pomorandža M", description: "350ml — Fresh squeezed orange juice", price: 625, category: "Ostali napici", available: true },
  // ČAJ
  { id: "36", name: "Crni čaj", description: "400ml — Black tea", price: 375, category: "Čaj", available: true },
  { id: "37", name: "Zeleni čaj", description: "400ml — Green tea", price: 375, category: "Čaj", available: true },
  { id: "38", name: "Čaj od nane", description: "400ml — Mint tea", price: 375, category: "Čaj", available: true },
  { id: "39", name: "Čaj od kamilice", description: "400ml — Chamomile tea", price: 375, category: "Čaj", available: true },
  { id: "40", name: "Planinski čaj", description: "400ml — Mountain tea", price: 375, category: "Čaj", available: true },
  // SNEKOVI
  { id: "41", name: "Sirniki (3 kom)", description: "Russian-style cottage cheese pancakes", price: 738, category: "Snekovi", available: true },
  { id: "42", name: "Avokado tost", description: "Hleb, avokado, salata, jaje, paradajz, pesto sos", price: 775, category: "Snekovi", available: true },
  // DEZERTI
  { id: "43", name: "Brauni / Brownie", description: "Bogat i gust čokoladni dezert · Gluten, mleko, jaja", price: 360, category: "Dezerti", available: true },
  { id: "44", name: "Oraščići (3 kom)", description: "Klasični kolačići punjeni kondenzovanim mlekom · Gluten, mleko", price: 380, category: "Dezerti", available: true },
  { id: "45", name: "Vafl tuba", description: "Vafl tuba punjena kondenzovanim mlekom · Gluten, mleko", price: 400, category: "Dezerti", available: true },
  { id: "46", name: "Kolač Krompir (Kartoška)", description: "Dezert od mrvica biskvita, kakaa i kondenzovanog mleka · Gluten, mleko", price: 360, category: "Dezerti", available: true },
  { id: "47", name: "Mafin sa borovnicom", description: "Mekani mafin sa borovnicom · Gluten, mleko, jaja", price: 350, category: "Dezerti", available: true },
  { id: "48", name: "Pannacotta sa mangom", description: "Klasični italijanski kremasti dezert sa voćnim sosom · Mleko", price: 330, category: "Dezerti", available: true },
  { id: "49", name: "Makaron (3 kom)", description: "Mini-kolačići od badema sa krem punjenjem · Jezgrovito voće, mleko", price: 260, category: "Dezerti", available: true },
];

const allCategories = ["Kafe", "Specijalna kafa", "Ostali napici", "Čaj", "Snekovi", "Dezerti"];

const emptyItem: MenuItem = { id: "", name: "", description: "", price: 0, category: "Kafe", available: true };

export default function MenuPage() {
  const [items, setItems] = useState<MenuItem[]>(initialItems);
  const [filter, setFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState<MenuItem>(emptyItem);

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const filtered = filter === "All" ? items : items.filter((i) => i.category === filter);

  const toggleAvailability = (id: string) => {
    setItems(items.map((i) => (i.id === id ? { ...i, available: !i.available } : i)));
  };

  const openAdd = () => {
    setEditingItem(null);
    setForm({ ...emptyItem, id: String(Date.now()) });
    setModalOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditingItem(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim() || form.price <= 0) return;
    if (editingItem) {
      setItems(items.map((i) => (i.id === form.id ? form : i)));
    } else {
      setItems([...items, form]);
    }
    setModalOpen(false);
  };

  const handleDelete = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">Menu Management</h1>
          <p className="text-[var(--color-text-muted)] text-sm mt-1">{items.length} items across {allCategories.length} categories</p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg text-sm font-medium transition shadow-sm"
        >
          <Plus size={16} />
          Add Item
        </button>
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1.5 rounded-full text-sm transition ${
              filter === cat
                ? "bg-[var(--color-primary)] text-white shadow-sm"
                : "bg-[var(--color-surface)] border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]"
            }`}
          >
            {cat}
            {cat !== "All" && (
              <span className="ml-1.5 text-xs opacity-70">
                {items.filter((i) => i.category === cat).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[var(--color-surface)] rounded-xl border border-[var(--color-border)] overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-left text-sm text-[var(--color-text-muted)]">
              <th className="p-4">Item</th>
              <th className="p-4">Category</th>
              <th className="p-4">Price</th>
              <th className="p-4">Status</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((item) => (
              <tr key={item.id} className={`border-b border-[var(--color-border)] last:border-0 transition ${!item.available ? "opacity-50" : "hover:bg-gray-50"}`}>
                <td className="p-4">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-[var(--color-text-muted)]">{item.description}</div>
                </td>
                <td className="p-4 text-sm">{item.category}</td>
                <td className="p-4 text-sm font-medium">RSD {item.price.toLocaleString()}</td>
                <td className="p-4">
                  <button
                    onClick={() => toggleAvailability(item.id)}
                    className="flex items-center gap-1.5 group"
                  >
                    {item.available ? (
                      <ToggleRight size={22} className="text-green-600 group-hover:text-green-700" />
                    ) : (
                      <ToggleLeft size={22} className="text-gray-400 group-hover:text-gray-500" />
                    )}
                    <span className={`text-xs font-medium ${item.available ? "text-green-700" : "text-gray-500"}`}>
                      {item.available ? "Available" : "Disabled"}
                    </span>
                  </button>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-1 justify-end">
                    <button
                      onClick={() => openEdit(item)}
                      className="p-2 rounded-lg hover:bg-gray-100 text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition"
                      title="Edit"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className={`p-2 rounded-lg hover:bg-gray-100 transition ${item.available ? "text-[var(--color-text-muted)] hover:text-orange-600" : "text-green-600 hover:text-green-700"}`}
                      title={item.available ? "Disable" : "Enable"}
                    >
                      {item.available ? <ToggleLeft size={15} /> : <ToggleRight size={15} />}
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-[var(--color-text-muted)] hover:text-red-600 transition"
                      title="Delete"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add/Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setModalOpen(false)} />
          <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg mx-4 overflow-hidden">
            <div className="flex items-center justify-between p-5 border-b border-[var(--color-border)]">
              <h3 className="text-lg font-semibold">{editingItem ? "Edit Item" : "Add New Item"}</h3>
              <button onClick={() => setModalOpen(false)} className="p-1 hover:bg-gray-100 rounded-lg transition">
                <X size={20} />
              </button>
            </div>
            <div className="p-5 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Kapučino M"
                  className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition"
                />
              </div>
              {/* Description */}
              <div>
                <label className="block text-sm font-medium mb-1.5">Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="e.g. 350ml — Vanilla cappuccino"
                  className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition"
                />
              </div>
              {/* Price + Category */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1.5">Price (RSD)</label>
                  <input
                    type="number"
                    value={form.price || ""}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    placeholder="350"
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-lg border border-[var(--color-border)] text-sm focus:outline-none focus:border-[var(--color-primary)] transition bg-white h-[42px]"
                  >
                    {allCategories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>
              {/* Availability */}
              <div className="flex items-center justify-between py-2">
                <span className="text-sm font-medium">Available</span>
                <button
                  onClick={() => setForm({ ...form, available: !form.available })}
                  className="flex items-center gap-2"
                >
                  {form.available ? (
                    <ToggleRight size={28} className="text-green-600" />
                  ) : (
                    <ToggleLeft size={28} className="text-gray-400" />
                  )}
                </button>
              </div>
            </div>
            <div className="p-5 border-t border-[var(--color-border)] flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="px-4 py-2.5 text-sm font-medium text-[var(--color-text-muted)] hover:text-[var(--color-text)] rounded-lg border border-[var(--color-border)] hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={!form.name.trim() || form.price <= 0}
                className="px-5 py-2.5 text-sm font-medium bg-[var(--color-primary)] hover:bg-[var(--color-primary-dark)] text-white rounded-lg transition shadow-sm disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {editingItem ? "Save Changes" : "Add Item"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
