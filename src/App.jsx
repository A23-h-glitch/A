import React, { useState } from 'react';
import { mockProperties } from './data/mockData';
import CompareModal from './components/CompareModal';
import VisitModal from './components/VisitModal';

export default function App() {
  // 1. State untuk Filter & Pencarian
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('Semua');

  // 2. State untuk Modal Perbandingan & Modal Kunjungan
  const [selectedForCompare, setSelectedForCompare] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [selectedPropertyForVisit, setSelectedPropertyForVisit] = useState(null);

  // 3. Logika Filtering Properti
  const filteredProperties = mockProperties.filter((property) => {
    const matchesSearch =
      property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      property.location.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'Semua' || property.type === selectedType;
    return matchesSearch && matchesType;
  });

  // Handler Centang Perbandingan
  const toggleCompare = (property) => {
    if (selectedForCompare.some((p) => p.id === property.id)) {
      setSelectedForCompare(selectedForCompare.filter((p) => p.id !== property.id));
    } else {
      if (selectedForCompare.length < 3) {
        setSelectedForCompare([...selectedForCompare, property]);
      } else {
        alert('Maksimal 3 properti untuk dibandingkan!');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Pencarian Hunian</h1>
            <p className="text-gray-600">Memusatkan pencarian dan perbandingan properti secara transparan.</p>
          </div>
          {/* Tombol Buka Modal Perbandingan */}
          {selectedForCompare.length > 0 && (
            <button
              onClick={() => setIsCompareOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg shadow transition"
            >
              Bandingkan ({selectedForCompare.length})
            </button>
          )}
        </header>

        {/* Baris Filter & Search */}
        <div className="bg-white p-4 rounded-xl shadow-sm mb-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <input
            type="text"
            placeholder="Cari lokasi atau nama hunian..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="w-full md:w-auto flex items-center gap-2">
            <span className="text-sm font-medium text-gray-600">Kategori:</span>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
            >
              <option value="Semua">Semua Jenis</option>
              <option value="Rumah">Rumah</option>
              <option value="Apartemen">Apartemen</option>
            </select>
          </div>
        </div>

        {/* Grid Kartu Properti */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredProperties.length > 0 ? (
            filteredProperties.map((property) => {
              const isCompared = selectedForCompare.some((p) => p.id === property.id);
              return (
                <div key={property.id} className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 flex flex-col hover:shadow-lg transition">
                  <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
                  
                  <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded font-semibold">
                        {property.type}
                      </span>
                      <label className="text-xs flex items-center gap-1 cursor-pointer text-gray-600">
                        <input
                          type="checkbox"
                          checked={isCompared}
                          onChange={() => toggleCompare(property)}
                          className="rounded text-blue-600"
                        />
                        Bandingkan
                      </label>
                    </div>

                    <h3 className="font-bold text-lg text-gray-800">{property.title}</h3>
                    <p className="text-gray-500 text-sm mb-2">{property.location}</p>
                    <p className="text-blue-600 font-bold mb-4">
                      Rp {property.price.toLocaleString('id-ID')}
                    </p>

                    <div className="mt-auto border-t pt-3 flex justify-between text-xs text-gray-500 mb-4">
                      <span>🛏️ {property.bedrooms} Kamar</span>
                      <span>🛁 {property.bathrooms} K. Mandi</span>
                      <span>📐 {property.area} m²</span>
                    </div>

                    {/* Tombol Membuka Modal Visit/Kontak */}
                    <button
                      onClick={() => setSelectedPropertyForVisit(property)}
                      className="w-full bg-gray-900 hover:bg-gray-800 text-white text-sm py-2 rounded-lg font-medium transition"
                    >
                      Hubungi Agen / Jadwal Kunjungan
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="text-gray-500 col-span-3 text-center py-8">Properti tidak ditemukan.</p>
          )}
        </div>

      </div>

      {/* Modal Popup Perbandingan */}
      {isCompareOpen && (
        <CompareModal
          properties={selectedForCompare}
          onClose={() => setIsCompareOpen(false)}
        />
      )}

      {/* Modal Popup Kunjungan/Kontak */}
      {selectedPropertyForVisit && (
        <VisitModal
          property={selectedPropertyForVisit}
          onClose={() => setSelectedPropertyForVisit(null)}
        />
      )}
    </div>
  );
}