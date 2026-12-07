import React, { useMemo, useState } from "react";
import { mockProperties } from "./data/mockData";
import CompareModal from "./components/CompareModal";
import VisitModal from "./components/VisitModal";

const formatRupiah = (value) => {
  if (typeof value !== "number" || Number.isNaN(value)) {
    return value || "Hubungi Agen";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

export default function App() {
  const properties = Array.isArray(mockProperties) ? mockProperties : [];

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [selectedCompareIds, setSelectedCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [visitProperty, setVisitProperty] = useState(null);
  const [visitSuccessMessage, setVisitSuccessMessage] = useState("");

  const categories = useMemo(() => {
    const rawCategories = properties
      .map((item) => item?.category || item?.type)
      .filter(Boolean);
    const unique = Array.from(new Set(rawCategories));
    return ["Semua", ...unique.filter((cat) => cat.toLowerCase() !== "semua")];
  }, [properties]);

  const filteredProperties = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    return properties.filter((item) => {
      const title = String(item?.title || item?.name || "").toLowerCase();
      const location = String(item?.location || item?.address || "").toLowerCase();
      const category = String(item?.category || item?.type || "").toLowerCase();

      const matchesCategory =
        selectedCategory === "Semua" ||
        category === selectedCategory.toLowerCase();

      const matchesKeyword =
        !keyword ||
        title.includes(keyword) ||
        location.includes(keyword) ||
        category.includes(keyword);

      return matchesCategory && matchesKeyword;
    });
  }, [properties, searchTerm, selectedCategory]);

  const selectedCompareProperties = useMemo(() => {
    return properties.filter((item, index) => {
      const id = item?.id ?? index;
      return selectedCompareIds.includes(id);
    });
  }, [properties, selectedCompareIds]);

  const handleResetFilter = () => {
    setSearchTerm("");
    setSelectedCategory("Semua");
  };

  const handleToggleCompare = (id) => {
    setSelectedCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((itemId) => itemId !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const handleVisitSubmitted = (propertyTitle) => {
    setVisitProperty(null);
    setVisitSuccessMessage(
      `Permintaan jadwal kunjungan untuk "${propertyTitle || "hunian terpilih"}" berhasil dikirim.`
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              HomeHive
            </h1>
            <p className="text-sm text-slate-600">
              Katalog Rumah &amp; Apartemen — Pencarian, Perbandingan, &amp; Jadwal Kunjungan
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsCompareOpen(true)}
              disabled={selectedCompareProperties.length < 2}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Bandingkan ({selectedCompareProperties.length}/3)
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        {visitSuccessMessage && (
          <div className="mb-5 flex items-center justify-between rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
            <span>{visitSuccessMessage}</span>
            <button
              type="button"
              onClick={() => setVisitSuccessMessage("")}
              className="ml-4 font-semibold text-emerald-900 hover:underline"
            >
              Tutup
            </button>
          </div>
        )}

        <section className="mb-6 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
            <div className="md:col-span-6">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari nama hunian atau lokasi..."
                className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div className="md:col-span-4">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category === "Semua" ? "Semua Kategori" : category}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="button"
                onClick={handleResetFilter}
                className="w-full rounded-lg border border-slate-300 bg-slate-100 px-3.5 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-200"
              >
                Reset Filter
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span>
              Menampilkan <strong>{filteredProperties.length}</strong> dari{" "}
              <strong>{properties.length}</strong> hunian
            </span>
            {(searchTerm || selectedCategory !== "Semua") && (
              <span>
                Filter aktif:{" "}
                {selectedCategory !== "Semua" ? `Kategori "${selectedCategory}"` : ""}{" "}
                {searchTerm ? `Kata kunci "${searchTerm}"` : ""}
              </span>
            )}
          </div>
        </section>

        {filteredProperties.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-base font-medium text-slate-700">
              Tidak ada hunian yang cocok dengan filter saat ini.
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Coba ubah kata kunci pencarian atau klik tombol Reset Filter.
            </p>
            <button
              type="button"
              onClick={handleResetFilter}
              className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProperties.map((property, index) => {
              const id = property?.id ?? index;
              const title = property?.title || property?.name || `Hunian #${index + 1}`;
              const category = property?.category || property?.type || "Hunian";
              const location = property?.location || property?.address || "Lokasi tersedia";
              const price = property?.price;
              const image = property?.image || property?.thumbnail || "";
              const isChecked = selectedCompareIds.includes(id);
              const isCompareDisabled = !isChecked && selectedCompareIds.length >= 3;

              return (
                <article
                  key={id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div>
                    <div className="relative h-48 w-full bg-slate-200">
                      {image ? (
                        <img
                          src={image}
                          alt={title}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center text-sm text-slate-500">
                          Gambar tidak tersedia
                        </div>
                      )}
                      <span className="absolute left-3 top-3 rounded-md bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-white">
                        {category}
                      </span>
                    </div>

                    <div className="p-4">
                      <p className="text-lg font-bold text-blue-700">
                        {formatRupiah(price)}
                      </p>
                      <h2 className="mt-1 text-base font-semibold text-slate-900">
                        {title}
                      </h2>
                      <p className="mt-1 text-sm text-slate-600">{location}</p>

                      <div className="mt-3 flex flex-wrap gap-2 text-xs text-slate-600">
                        {property?.bedrooms != null && (
                          <span className="rounded bg-slate-100 px-2 py-1">
                            {property.bedrooms} KT
                          </span>
                        )}
                        {property?.bathrooms != null && (
                          <span className="rounded bg-slate-100 px-2 py-1">
                            {property.bathrooms} KM
                          </span>
                        )}
                        {property?.area && (
                          <span className="rounded bg-slate-100 px-2 py-1">
                            {property.area}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3">
                    <label
                      className={`flex items-center gap-2 text-xs font-medium ${
                        isCompareDisabled
                          ? "cursor-not-allowed text-slate-400"
                          : "cursor-pointer text-slate-700"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={isCompareDisabled}
                        onChange={() => handleToggleCompare(id)}
                        className="h-4 w-4 rounded border-slate-300"
                      />
                      Bandingkan
                    </label>

                    <button
                      type="button"
                      onClick={() => setVisitProperty(property)}
                      className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-slate-800"
                    >
                      Jadwalkan Kunjungan
                    </button>
                  </div>
                </article>
              );
            })}
          </section>
        )}
      </main>

      {isCompareOpen && (
        <CompareModal
          properties={selectedCompareProperties}
          onClose={() => setIsCompareOpen(false)}
        />
      )}

      {visitProperty && (
        <VisitModal
          property={visitProperty}
          onClose={() => setVisitProperty(null)}
          onSubmit={handleVisitSubmitted}
        />
      )}
    </div>
  );
}