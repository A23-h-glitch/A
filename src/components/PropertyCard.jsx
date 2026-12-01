import React from 'react';

export function PropertyCard({
  property,
  isFavorite,
  isCompared,
  onToggleFavorite,
  onToggleCompare,
  onOpenVisit,
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition duration-200 overflow-hidden flex flex-col">
      <div className="relative h-48 w-full bg-gray-100">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover"
        />
        <button
          onClick={() => onToggleFavorite(property.id)}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition ${
            isFavorite ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-600 hover:bg-white'
          }`}
        >
          ♥
        </button>
        <span className="absolute bottom-3 left-3 bg-blue-900/80 text-white text-xs px-2.5 py-1 rounded-md backdrop-blur-md">
          {property.type}
        </span>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-1">
            <h3 className="font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
            <span className="text-sm font-bold text-amber-500">★ {property.rating}</span>
          </div>
          <p className="text-xs text-gray-500 mb-3">{property.location}</p>

          <div className="flex items-center gap-3 text-xs text-gray-600 mb-4 bg-gray-50 p-2 rounded-lg">
            <span>🛏 {property.beds} Bed</span>
            <span>🚿 {property.baths} Bath</span>
            <span>📐 {property.area} m²</span>
          </div>
        </div>

        <div>
          <div className="mb-3">
            <span className="text-lg font-bold text-blue-900">
              Rp {property.price.toLocaleString('id-ID')}
            </span>
            <span className="text-xs text-gray-500"> / bulan</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onToggleCompare(property)}
              className={`flex-1 py-2 text-xs font-medium rounded-xl border transition ${
                isCompared
                  ? 'bg-blue-50 border-blue-600 text-blue-600'
                  : 'border-gray-200 text-gray-700 hover:bg-gray-50'
              }`}
            >
              {isCompared ? 'Dibandingkan' : '+ Bandingkan'}
            </button>
            <button
              onClick={() => onOpenVisit(property)}
              className="flex-1 py-2 text-xs font-medium rounded-xl bg-blue-900 text-white hover:bg-blue-800 transition"
            >
              Jadwal Kunjungan
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}