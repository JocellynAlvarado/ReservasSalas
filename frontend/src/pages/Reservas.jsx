import Calendar from "../components/Calendar";
import CreateReservaModal from "../components/CreateReservaModal";
import { useState, useEffect } from "react";
import api from "../services/api"; // Ajusta la ruta si api.js está en otra carpeta

export default function Reservas({ collapsed }) {
  const [salas, setSalas] = useState([]);
  const [openCreateModal, setOpenCreateModal] = useState(false);
  const [refresh, setRefresh] = useState(false);

  useEffect(() => {
    const loadSalas = async () => {
      try {
        const response = await api.get("/Salas");
        setSalas(response.data);
      } catch (error) {
        console.error("Error al cargar salas:", error);
      }
    };

    loadSalas();
  }, []);

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div
        className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 p-5 rounded-3xl text-white shadow-lg"
        style={{
          background: "linear-gradient(135deg, #033E8C, #0460D9)",
        }}
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-2xl">
            📅
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Calendario de Reservas
            </h1>

            <p className="text-white/80 text-sm mt-1 max-w-md">
              Administra disponibilidad de salas y recursos.
            </p>
          </div>
        </div>

        <button
          onClick={() => setOpenCreateModal(true)}
          className="bg-white text-[#033E8C] px-5 py-2.5 rounded-xl font-semibold shadow-md hover:scale-[1.03] transition"
        >
          + Nueva reserva
        </button>
      </div>

      {/* CALENDARIO */}
      <div className="bg-white rounded-3xl p-5 shadow-lg border border-slate-200">
        <Calendar key={refresh} collapsed={collapsed} />
      </div>

      {/* MODAL */}
      <CreateReservaModal
        open={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        salas={salas}
        onCreated={() => setRefresh((prev) => !prev)}
      />
    </div>
  );
}