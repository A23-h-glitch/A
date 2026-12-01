import React, { useEffect, useState } from "react";

const SAMPLE_LISTINGS = [
  {
    id: 1,
    title: "Rumah Minimalis Melati",
    type: "Rumah",
    location: "Laweyan, Surakarta",
    price: "Rp 650.000.000",
  },
  {
    id: 2,
    title: "Apartemen Harmoni Studio",
    type: "Apartemen",
    location: "Banjarsari, Surakarta",
    price: "Rp 320.000.000",
  },
  {
    id: 3,
    title: "Rumah Taman Asri",
    type: "Rumah",
    location: "Jebres, Surakarta",
    price: "Rp 780.000.000",
  },
  {
    id: 4,
    title: "Apartemen Sky View 2BR",
    type: "Apartemen",
    location: "Manahan, Surakarta",
    price: "Rp 540.000.000",
  },
];

export default function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [hasExistingFilterBar, setHasExistingFilterBar] = useState(false);

  useEffect(() => {
    const existingInputs = document.querySelectorAll(
      'input[type="text"], input[type="search"], select'
    );
    setHasExistingFilterBar(existingInputs.length > 0);
  }, []);

  const handleResetFilter = () => {
    setSearch("");
    setCategory("Semua");

    const inputs = document.querySelectorAll('input[type="text"], input[type="search"]');
    inputs.forEach((input) => {
      if (input.dataset.homehiveResetInput === "true") return;
      const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
        window.HTMLInputElement.prototype,
        "value"
      )?.set;
      nativeInputValueSetter?.call(input, "");
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
    });

    const selects = document.querySelectorAll("select");
    selects.forEach((select) => {
      if (select.dataset.homehiveResetSelect === "true") return;
      select.selectedIndex = 0;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    });
  };

  const filteredListings = SAMPLE_LISTINGS.filter((item) => {
    const matchesCategory = category === "Semua" || item.type === category;
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-6">
      <div className="max-w-5xl mx-auto space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">HomeHive</h1>
            <p className="text-sm text-slate-500">
              Katalog Rumah & Apartemen — Fitur Reset Filter
            </p>
          </div>
          <button
            type="button"
            onClick={handleResetFilter}
            className="px-4 py-2 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-800 transition cursor-pointer"
          >
            Reset Filter
          </button>
        </header>

        <section className="flex flex-wrap gap-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <input
            type="text"
            data-homehive-reset-input="true"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama hunian atau lokasi..."
            className="flex-1 min-w-[200px] px-3 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-slate-400"
          />
          <select
            data-homehive-reset-select="true"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="px-3 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-slate-400"
          >
            <option value="Semua">Semua Kategori</option>
            <option value="Rumah">Rumah</option>
            <option value="Apartemen">Apartemen</option>
          </select>
          <button
            type="button"
            onClick={handleResetFilter}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            Reset Filter
          </button>
        </section>

        {!hasExistingFilterBar && (
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredListings.map((item) => (
              <div
                key={item.id}
                className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-2"
              >
                <span className="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                  {item.type}
                </span>
                <h2 className="text-lg font-semibold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-500">{item.location}</p>
                <p className="text-base font-bold text-slate-900">{item.price}</p>
              </div>
            ))}
          </section>
        )}
      </div>
    </div>
  );
}