import React, { useState } from 'react';

export default function VisitModal({ property, onClose }) {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Jadwalkan Kunjungan</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700 font-bold text-lg">✕</button>
        </div>

        <div className="mb-4 bg-gray-50 p-3 rounded-lg flex items-center gap-3">
          <img src={property.image} alt={property.title} className="w-16 h-16 object-cover rounded-md" />
          <div>
            <h4 className="font-bold text-sm text-gray-800">{property.title}</h4>
            <p className="text-xs text-blue-600 font-semibold">Rp {property.price.toLocaleString('id-ID')}</p>
          </div>
        </div>

        {submitted ? (
          <div className="text-center py-6">
            <p className="text-green-600 font-bold mb-2">Terima Kasih!</p>
            <p className="text-sm text-gray-600 mb-4">Permintaan jadwal kunjungan untuk properti ini telah dikirim ke agen.</p>
            <button onClick={onClose} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">Tutup</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Nama Lengkap</label>
              <input type="text" required className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="Masukkan nama kamu" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Nomor WhatsApp</label>
              <input type="tel" required className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="08xxxxxxxxxx" />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Tanggal Kunjungan</label>
              <input type="date" required className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <button type="submit" className="mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg text-sm transition">
              Kirim Permintaan
            </button>
          </form>
        )}
      </div>
    </div>
  );
}