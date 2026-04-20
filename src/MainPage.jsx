import React, { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';
import { PawPrint, Heart, X, Camera } from 'lucide-react';

const MainPage = () => {
    const [puestos, setPuestos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedPuesto, setSelectedPuesto] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [nombre, setNombre] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Rutas de tus imágenes
    const fotosGatito = [
        '/pic1.jpeg', // Sin el "public" y sin el "src"
        '/pic2.jpeg',
        '/pic3.jpeg'
    ];

    useEffect(() => {
        fetchPuestos();
    }, []);

    const fetchPuestos = async () => {
        const { data } = await supabase
            .from('puestos')
            .select('*')
            .order('id', { ascending: true });
        setPuestos(data || []);
        setLoading(false);
    };

    const abrirModal = (puesto) => {
        setSelectedPuesto(puesto);
        setIsModalOpen(true);
    };

    const cerrarModal = () => {
        setIsModalOpen(false);
        setSelectedPuesto(null);
        setNombre('');
    };

    const handleReservar = async (e) => {
        e.preventDefault();
        if (!nombre.trim()) return;
        setIsSubmitting(true);
        const { error } = await supabase
            .from('puestos')
            .update({ nombre_cliente: nombre, estado: 'ocupado' })
            .eq('id', selectedPuesto.id);

        if (error) {
            alert("Error al reservar, intenta de nuevo.");
        } else {
            cerrarModal();
            fetchPuestos();
        }
        setIsSubmitting(false);
    };

    return (
        <div className="min-h-screen bg-[#FDF6EC] p-4 md:p-8 font-sans relative">

            {/* Header */}
            <header className="text-center mb-8">
                <div className="flex justify-center mb-4 text-[#D97706]">
                    <PawPrint className="w-12 h-12" />
                </div>
                <h1 className="text-4xl font-bold text-[#78350F] mb-2">Gran Rifa Solidaria</h1>
                <p className="text-[#92400E] text-lg flex items-center justify-center gap-2">
                    Ayúdanos con los gastos médicos de nuestro gatito <Heart className="fill-red-400 text-red-400 w-5 h-5" />
                </p>
            </header>

            {/* GALERÍA DE IMÁGENES */}
            <section className="max-w-5xl mx-auto mb-12">
                <div className="flex items-center gap-2 mb-4 text-[#78350F] font-semibold">
                    <Camera size={20} />
                    <span>Conoce a nuestro valiente</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {fotosGatito.map((src, index) => (
                        <div
                            key={index}
                            className="group overflow-hidden rounded-3xl border-4 border-white shadow-lg bg-white aspect-4/3"
                        >
                            <img
                                src={src}
                                alt={`Gatito foto ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Grid de Puestos */}
            <section className="max-w-5xl mx-auto">
                <h2 className="text-[#78350F] font-bold mb-4 flex items-center gap-2">
                    Elije tu número de la suerte:
                </h2>

                {loading ? (
                    <div className="flex flex-col items-center py-10">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#D97706]"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-10 gap-3">
                        {puestos.map((p) => (
                            <button
                                key={p.id}
                                disabled={p.estado === 'ocupado'}
                                onClick={() => abrirModal(p)}
                                className={`
                  h-12 w-full rounded-xl font-bold transition-all transform active:scale-95
                  flex items-center justify-center border-2
                  ${p.estado === 'libre'
                                        ? 'bg-white border-[#FCD34D] text-[#B45309] hover:bg-[#FEF3C7] shadow-sm'
                                        : 'bg-[#E5E7EB] border-gray-300 text-gray-400 cursor-not-allowed opacity-60'}
                `}
                            >
                                {p.id}
                            </button>
                        ))}
                    </div>
                )}
            </section>

            {/* Footer Info */}
            <footer className="mt-12 text-center text-[#78350F] bg-white p-6 rounded-3xl shadow-sm max-w-2xl mx-auto border border-[#FEF3C7]">
                <h2 className="font-bold mb-2 uppercase text-xs tracking-widest text-[#B45309]">¿Cómo participar?</h2>
                <p className="text-sm">
                    1. Elige tu número. <br />
                    2. Escribe tu nombre en el formulario. <br />
                    3. Envía el comprobante al WhatsApp: <b>315 375 9560</b>. <br />
                    Paga por Nequi/Bre-B al mismo número.
                </p>
            </footer>

            {/* MODAL (Igual que el anterior) */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl border-4 border-[#FEF3C7]">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-2xl font-bold text-[#78350F]">Puesto #{selectedPuesto?.id} 🐾</h3>
                            <button onClick={cerrarModal} className="text-gray-400 hover:text-gray-600"><X size={24} /></button>
                        </div>
                        <form onSubmit={handleReservar}>
                            <p className="text-[#92400E] mb-4 text-sm">Ingresa tu nombre para apartar el número:</p>
                            <input
                                autoFocus required type="text" placeholder="Tu nombre"
                                value={nombre} onChange={(e) => setNombre(e.target.value)}
                                className="w-full p-3 rounded-xl border-2 border-[#FCD34D] focus:ring-2 focus:ring-[#D97706] mb-6 outline-none"
                            />
                            <div className="flex gap-3">
                                <button type="button" onClick={cerrarModal} className="flex-1 py-3 text-gray-500 font-bold">Cancelar</button>
                                <button type="submit" disabled={isSubmitting} className="flex-1 py-3 bg-[#D97706] text-white rounded-xl font-bold disabled:opacity-50">
                                    {isSubmitting ? '...' : 'Confirmar'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default MainPage;