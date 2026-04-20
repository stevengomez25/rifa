import React, { useState } from 'react';
import { Lock, PawPrint } from 'lucide-react';

const LoginPage = ({ onLogin }) => {
  const [pass, setPass] = useState('');
  const ADMIN_PASS = "Gatito123"; // 👈 Cambia esto por tu clave

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      onLogin();
    } else {
      alert("Contraseña incorrecta ❌");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF6EC] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl border-4 border-[#FEF3C7] w-full max-w-sm text-center">
        <div className="bg-[#FEF3C7] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
          <Lock className="text-[#D97706]" size={30} />
        </div>
        <h2 className="text-2xl font-bold text-[#78350F] mb-6">Acceso Admin</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="password" 
            placeholder="Contraseña"
            className="w-full p-3 rounded-xl border-2 border-[#FCD34D] outline-none"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          <button className="w-full bg-[#D97706] text-white py-3 rounded-xl font-bold hover:bg-[#B45309]">
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;