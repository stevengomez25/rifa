import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { Trash2, RefreshCw } from 'lucide-react';

const AdminPage = () => {
  const [puestos, setPuestos] = useState([]);

  useEffect(() => {
    fetchPuestos();
  }, []);

  const fetchPuestos = async () => {
    const { data } = await supabase.from('puestos').select('*').order('id', { ascending: true });
    setPuestos(data);
  };

  const liberarPuesto = async (id) => {
    if (!confirm("¿Seguro que quieres liberar este puesto?")) return;
    
    await supabase
      .from('puestos')
      .update({ nombre_cliente: null, estado: 'libre' })
      .eq('id', id);
    
    fetchPuestos();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
        Panel de Administración 🐾
      </h1>
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full leading-normal">
          <thead>
            <tr className="bg-gray-800 text-white text-left text-sm uppercase font-semibold">
              <th className="px-5 py-3 border-b">Puesto</th>
              <th className="px-5 py-3 border-b">Estado</th>
              <th className="px-5 py-3 border-b">Nombre</th>
              <th className="px-5 py-3 border-b text-right">Acción</th>
            </tr>
          </thead>
          <tbody>
            {puestos.filter(p => p.estado === 'ocupado').map((p) => (
              <tr key={p.id} className="border-b border-gray-200 text-sm">
                <td className="px-5 py-4 font-bold">#{p.id}</td>
                <td className="px-5 py-4">
                  <span className="px-2 py-1 bg-red-100 text-red-600 rounded-full text-xs">Ocupado</span>
                </td>
                <td className="px-5 py-4 text-gray-700">{p.nombre_cliente}</td>
                <td className="px-5 py-4 text-right">
                  <button 
                    onClick={() => liberarPuesto(p.id)}
                    className="text-red-500 hover:text-red-700 transition-colors"
                  >
                    <RefreshCw size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {puestos.filter(p => p.estado === 'ocupado').length === 0 && (
          <p className="p-10 text-center text-gray-500 italic">No hay puestos ocupados todavía.</p>
        )}
      </div>
    </div>
  );
};

export default AdminPage;