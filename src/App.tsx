import React, { useState, useMemo } from 'react';
import { Plus, Phone } from 'lucide-react';
import { Call } from './types/Call';
import { useCalls } from './hooks/useCalls';
import CallForm from './components/CallForm';
import CallCard from './components/CallCard';
import DashboardSummary from './components/DashboardSummary';
import CallFilters from './components/CallFilters';

function App() {
  const { calls, addCall, updateCall, deleteCall, getTodaysSummary } = useCalls();
  const [showForm, setShowForm] = useState(false);
  const [editingCall, setEditingCall] = useState<Call | undefined>();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [provinceFilter, setProvinceFilter] = useState('');

  const summary = getTodaysSummary();

  const provinces = useMemo(() => {
    const uniqueProvinces = Array.from(new Set(calls.map(call => call.province)));
    return uniqueProvinces.sort();
  }, [calls]);

  const filteredCalls = useMemo(() => {
    return calls.filter(call => {
      const matchesSearch = !searchTerm || 
        call.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        call.problem.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = !statusFilter || call.status === statusFilter;
      const matchesProvince = !provinceFilter || call.province === provinceFilter;

      return matchesSearch && matchesStatus && matchesProvince;
    });
  }, [calls, searchTerm, statusFilter, provinceFilter]);

  const handleSaveCall = (callData: Omit<Call, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingCall) {
      updateCall(editingCall.id, callData);
      setEditingCall(undefined);
    } else {
      addCall(callData);
    }
    setShowForm(false);
  };

  const handleEditCall = (call: Call) => {
    setEditingCall(call);
    setShowForm(true);
  };

  const handleDeleteCall = (id: string) => {
    if (window.confirm('¿Está seguro de que desea eliminar esta llamada?')) {
      deleteCall(id);
    }
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingCall(undefined);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Phone className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Gestor de Llamadas</h1>
                <p className="text-sm text-gray-600">Sistema de registro y seguimiento</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              Nueva Llamada
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <DashboardSummary summary={summary} />
        
        <CallFilters
          searchTerm={searchTerm}
          statusFilter={statusFilter}
          provinceFilter={provinceFilter}
          onSearchChange={setSearchTerm}
          onStatusFilterChange={setStatusFilter}
          onProvinceFilterChange={setProvinceFilter}
          provinces={provinces}
        />

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Llamadas Registradas ({filteredCalls.length})
            </h2>
          </div>
          
          <div className="p-6">
            {filteredCalls.length === 0 ? (
              <div className="text-center py-12">
                <Phone className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  {calls.length === 0 ? 'No hay llamadas registradas' : 'No se encontraron llamadas'}
                </h3>
                <p className="text-gray-600 mb-6">
                  {calls.length === 0 
                    ? 'Comience registrando su primera llamada'
                    : 'Intente ajustar los filtros de búsqueda'
                  }
                </p>
                {calls.length === 0 && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2 mx-auto"
                  >
                    <Plus className="w-4 h-4" />
                    Registrar Primera Llamada
                  </button>
                )}
              </div>
            ) : (
              <div className="grid gap-4">
                {filteredCalls.map(call => (
                  <CallCard
                    key={call.id}
                    call={call}
                    onEdit={handleEditCall}
                    onDelete={handleDeleteCall}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>

      {showForm && (
        <CallForm
          call={editingCall}
          onSave={handleSaveCall}
          onCancel={handleCloseForm}
        />
      )}
    </div>
  );
}

export default App;