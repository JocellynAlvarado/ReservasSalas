import { useState } from "react";
import api from "../services/api";

export default function CreateReservaModal({
  open,
  onClose,
  salas,
  onCreated,
}) {
  const [titulo, setTitulo] = useState("");
  const [salaId, setSalaId] = useState("");
  const [fechaInicio, setFechaInicio] = useState("");
  const [fechaFin, setFechaFin] = useState("");
  const [solicitante, setSolicitante] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [mensaje, setMensaje] = useState("");

  if (!open) return null;

  // const handleGuardar = async () => {
  //   try {
  //     const reserva = {
  //       titulo,
  //       salaId: Number(salaId),
  //       fechaInicio,
  //       fechaFin,
  //       solicitante,
  //       descripcion,
  //     };

  //     const response = await fetch("http://localhost:5124/api/Reservas", {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify(reserva),
  //     });

  //     if (!response.ok) {
  //       throw new Error("No fue posible crear la reserva");
  //     }

  //     if (onCreated) onCreated();

  //     onClose();
  //   } catch (error) {
  //     alert(error.message);
  //   }
  // };

const handleGuardar = async () => {
  try {
    const reserva = {
      titulo,
      salaId: Number(salaId),
      fechaInicio,
      fechaFin,
      solicitante,
      descripcion,
    };

    await api.post("/Reservas", reserva);

    setTitulo("");
    setSalaId("");
    setFechaFin("");
    setFechaInicio("");
    setSolicitante("");
    setDescripcion("");

    if (onCreated) onCreated();

    onClose();
  } catch (error) {
    console.error(error);

    alert(
      error.response?.data?.message ||
      "No fue posible crear la reserva"
    );
  }
};


  const inputClass =
    "w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-700 placeholder-slate-400 outline-none focus:border-[#0511F2] focus:ring-2 focus:ring-[#0511F2]/20 transition-all bg-slate-50/50 focus:bg-white";

  const labelClass = "block text-xs font-semibold text-[#0D0D0D]/70 mb-1.5";

  return (
    <div className="fixed inset-0 bg-[#0D0D0D]/60 backdrop-blur-sm flex items-center justify-center z-50 px-4 animate-fadeIn">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* HEADER */}
        <div className="px-6 py-5 flex items-center justify-between bg-gradient-to-r from-[#033E8C] to-[#0460D9] border-b border-[#0511F2]/10">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Nueva Reserva
            </h2>
            <p className="text-white/80 text-xs mt-0.5">
              Completa los datos para agendar el espacio
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6 overflow-y-auto">
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#0460D9] uppercase tracking-wider">
              Información general
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={labelClass}>Título de la reserva</label>
                <input
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Sala de juntas</label>
                <select
                  value={salaId}
                  onChange={(e) => setSalaId(e.target.value)}
                  className={inputClass}
                >
                  <option value="">Selecciona una sala</option>
                  {salas?.map((sala) => (
                    <option key={sala.id} value={sala.id}>
                      {sala.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>Solicitante</label>
                <input
                  type="text"
                  value={solicitante}
                  onChange={(e) => setSolicitante(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>

          <hr className="border-[#0D0D0D]/10" />

          {/* HORARIO */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold text-[#0460D9] uppercase tracking-wider">
              Horario de reserva
            </h3>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="date"
                value={fechaInicio.split("T")[0] || ""}
                onChange={(e) =>
                  setFechaInicio(
                    `${e.target.value}T${fechaInicio.split("T")[1] || "00:00"}`,
                  )
                }
                className={inputClass}
              />

              <input
                type="time"
                value={fechaInicio.split("T")[1] || ""}
                onChange={(e) =>
                  setFechaInicio(
                    `${fechaInicio.split("T")[0] || ""}T${e.target.value}`,
                  )
                }
                className={inputClass}
              />

              <input
                type="date"
                value={fechaFin.split("T")[0] || ""}
                onChange={(e) =>
                  setFechaFin(
                    `${e.target.value}T${fechaFin.split("T")[1] || "00:00"}`,
                  )
                }
                className={inputClass}
              />

              <input
                type="time"
                value={fechaFin.split("T")[1] || ""}
                onChange={(e) =>
                  setFechaFin(
                    `${fechaFin.split("T")[0] || ""}T${e.target.value}`,
                  )
                }
                className={inputClass}
              />
            </div>
          </div>

          <hr className="border-[#0D0D0D]/10" />
          <h3 className="text-xs font-bold text-[#0460D9] uppercase tracking-wider">
            OBSERVACIONES
          </h3>

          {/* DESCRIPCIÓN */}
          <textarea
            rows={3}
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            className={`${inputClass} resize-none`}
          />
        </div>

        {/* FOOTER */}
        <div className="px-6 py-4 bg-[#0D0D0D]/5 border-t border-[#0D0D0D]/10 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl border border-[#0D0D0D]/20 text-sm text-[#0D0D0D] bg-white hover:bg-[#0D0D0D]/5"
          >
            Cancelar
          </button>

          <button
            onClick={handleGuardar}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-md transition-all"
            style={{ backgroundColor: "#0511F2" }}
          >
            Confirmar Reserva
          </button>
        </div>
      </div>
    </div>
  );
}
