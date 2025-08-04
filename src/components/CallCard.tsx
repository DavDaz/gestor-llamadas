import React from 'react';
import { Call } from '../types/Call';
import { Edit, Trash2, Clock, CheckCircle, Search } from 'lucide-react';

interface CallCardProps {
  call: Call;
  onEdit: (call: Call) => void;
  onDelete: (id: string) => void;
}

const statusConfig = {
  pending: { icon: Clock, color: 'text-orange-600', bg: 'bg-orange-50', label: 'Pendiente' },
  investigating: { icon: Search, color: 'text-blue-600', bg: 'bg-blue-50', label: 'En Investigación' },
  resolved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50', label: 'Resuelto' }
};

export default function CallCard({ call, onEdit, onDelete }: CallCardProps) {
  const status = statusConfig[call.status];
  const StatusIcon = status.icon;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900 text-lg">{call.name}</h3>
          <p className="text-sm text-gray-600">{call.province}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(call)}
            className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(call.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="mb-3">
        <p className="text-gray-700 text-sm leading-relaxed">{call.problem}</p>
      </div>

      {call.notes && (
        <div className="mb-3">
          <p className="text-xs text-gray-500 mb-1">Notas:</p>
          <p className="text-gray-600 text-sm italic">{call.notes}</p>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full ${status.bg}`}>
          <StatusIcon className={`w-4 h-4 ${status.color}`} />
          <span className={`text-sm font-medium ${status.color}`}>
            {status.label}
          </span>
        </div>
        <span className="text-xs text-gray-500">
          {formatDate(call.createdAt)}
        </span>
      </div>
    </div>
  );
}