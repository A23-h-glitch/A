import React from 'react';

export default function CompareModal({ properties, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full p-6 shadow-xl overflow-x-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Perbandingan Properti</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 font-bold text-lg">✕</button>
        </div>

        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3">Fitur</th>
              {properties.map((p) => (
                <th key={p.id} className="p-3 font-bold text-gray-800">{p.title}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Gambar</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3">
                  <img src={p.image} alt={p.title} className="w-24 h-16 object-cover rounded-lg" />
                </td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Harga</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3 font-bold text-blue-600">Rp {p.price.toLocaleString('id-ID')}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Lokasi</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3 text-gray-600">{p.location}</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Tipe</td>
              {properties.map((p) => (
                <td className="p-3"><span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs">{p.type}</span></td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Kamar Tidur</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3">{p.bedrooms} Kamar</td>
              ))}
            </tr>
            <tr className="border-b">
              <td className="p-3 font-medium text-gray-600">Kamar Mandi</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3">{p.bathrooms} Kamar Mandi</td>
              ))}
            </tr>
            <tr>
              <td className="p-3 font-medium text-gray-600">Luas Area</td>
              {properties.map((p) => (
                <td key={p.id} className="p-3">{p.area} m²</td>
              ))}
            </tr>
          </tbody>
        </table>

        <div className="mt-6 flex justify-end">
          <button onClick={onClose} className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg text-sm font-medium">
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}