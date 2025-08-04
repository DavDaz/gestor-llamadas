import React from 'react';
import { CallSummary } from '../types/Call';
import { Phone, Clock, CheckCircle, Search, MapPin } from 'lucide-react';

interface DashboardSummaryProps {
  summary: CallSummary;
}

export default function DashboardSummary({ summary }: DashboardSummaryProps) {
  const today = new Date().toLocaleDateString('es-AR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const topProvinces = Object.entries(summary.provinces)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 5);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-100 rounded-lg">
          <Phone className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-gray-900">Resumen del Día</h2>
          <p className="text-sm text-gray-600 capitalize">{today}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Phone className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-2xl font-bold text-gray-900">{summary.total}</p>
              <p className="text-sm text-gray-600">Total</p>
            </div>
          </div>
        </div>

        <div className="bg-orange-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-orange-600" />
            <div>
              <p className="text-2xl font-bold text-orange-600">{summary.pending}</p>
              <p className="text-sm text-gray-600">Pendientes</p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-blue-600" />
            <div>
              <p className="text-2xl font-bold text-blue-600">{summary.investigating}</p>
              <p className="text-sm text-gray-600">Investigando</p>
            </div>
          </div>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <div>
              <p className="text-2xl font-bold text-green-600">{summary.resolved}</p>
              <p className="text-sm text-gray-600">Resueltos</p>
            </div>
          </div>
        </div>
      </div>

      {topProvinces.length > 0 && (
        <div>
          <h3 className="text-sm font-medium text-gray-700 mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Provincias con más llamadas
          </h3>
          <div className="space-y-2">
            {topProvinces.map(([province, count]) => (
              <div key={province} className="flex items-center justify-between text-sm">
                <span className="text-gray-700">{province}</span>
                <span className="font-medium text-gray-900">{count}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}