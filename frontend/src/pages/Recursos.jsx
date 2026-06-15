

import { useEffect, useState } from "react";
import {
  getRecursos,
  createRecurso,
  updateRecurso,
  deleteRecurso,
} from "../services/recursoService";

export default function Recursos() {
  const [recursos, setRecursos] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const [form, setForm] = useState({
    nombre: "",
    estado: "Activo",
  });

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const data = await getRecursos();
    setRecursos(data);
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openCreate = () => {
    setForm({
      nombre: "",
      estado: "Activo",
    });

    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (recurso) => {
    setForm(recurso);
    setEditing(recurso.id);
    setModalOpen(true);
  };

  const handleSubmit = async () => {
    if (!form.nombre.trim()) return;

    if (editing) {
      await updateRecurso(editing, form);
    } else {
      await createRecurso(form);
    }

    setModalOpen(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Deseas eliminar este recurso?")) {
      return;
    }

    await deleteRecurso(id);
    setModalOpen(false);
    load();
  };

  return (
    <div className="space-y-5">
      {/* HEADER */}
      <div
        className="
          flex flex-col md:flex-row
          md:items-center
          md:justify-between
          gap-5
          p-5
          rounded-3xl
          text-white
          shadow-lg
        "
        style={{
          background:
            "linear-gradient(135deg, #033E8C, #0460D9)",
        }}
      >
        <div className="flex items-center gap-4">
          <div
            className="
              w-14 h-14
              rounded-2xl
              bg-white/15
              backdrop-blur-md
              flex items-center justify-center
              text-2xl
            "
          >
            🖥️
          </div>

          <div>
            <h1 className="text-2xl md:text-3xl font-bold">
              Recursos
            </h1>

            <p className="text-white/80 text-sm mt-1 max-w-md">
              Administra los recursos disponibles para reservación.
            </p>
          </div>
        </div>

        <button
          onClick={openCreate}
          className="
            bg-white
            text-[#033E8C]
            px-5 py-2.5
            rounded-xl
            font-semibold
            shadow-md
            hover:scale-[1.03]
            transition
          "
        >
          + Nuevo Recurso
        </button>
      </div>

      {/* TABLA */}
      <div
        className="
          bg-white
          rounded-3xl
          p-5
          shadow-lg
          border border-slate-200
        "
      >
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="border-b border-slate-200">
              <tr>
                <th className="pb-4 text-slate-500 uppercase text-xs tracking-wider font-semibold">
                  Nombre del Recurso
                </th>

                <th className="pb-4 text-slate-500 uppercase text-xs tracking-wider font-semibold">
                  Estado
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recursos.length === 0 ? (
                <tr>
                  <td
                    colSpan="2"
                    className="py-10 text-center text-slate-400 font-medium"
                  >
                    No se encontraron recursos.
                  </td>
                </tr>
              ) : (
                recursos.map((recurso) => (
                  <tr
                    key={recurso.id}
                    onClick={() => openEdit(recurso)}
                    className="
                      cursor-pointer
                      hover:bg-slate-50
                      transition-colors
                      group
                    "
                  >
                    <td className="py-4 font-medium text-slate-800 group-hover:text-[#0460D9] transition-colors">
                      {recurso.nombre}
                    </td>

                    <td className="py-4">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                          recurso.estado === "Activo"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {recurso.estado}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* MODAL */}
      {modalOpen && (
        <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-6 rounded-3xl w-full max-w-md shadow-xl border border-slate-100">
            <div className="flex justify-between items-center mb-5">
              <h3 className="text-xl font-bold text-slate-900">
                {editing ? "Modificar Recurso" : "Nuevo Recurso"}
              </h3>

              <button
                onClick={() => setModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Nombre del Recurso
                </label>

                <input
                  name="nombre"
                  value={form.nombre}
                  onChange={handleChange}
                  placeholder="Ej. Laptop"
                  className="
                    w-full
                    border border-slate-200
                    p-3
                    rounded-xl
                    text-sm
                    focus:outline-none
                    focus:ring-2
                    focus:ring-blue-500/20
                    focus:border-blue-500
                  "
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Estado
                </label>

                <select
                  name="estado"
                  value={form.estado}
                  onChange={handleChange}
                  className="
                    w-full
                    border border-slate-200
                    p-3
                    rounded-xl
                    text-sm
                  "
                >
                  <option>Activo</option>
                  <option>Baja</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setModalOpen(false)}
                className="
                  px-4 py-2
                  border border-slate-200
                  rounded-xl
                  text-slate-600
                  hover:bg-slate-50
                "
              >
                Cancelar
              </button>

              {editing && (
                <button
                  onClick={() => handleDelete(editing)}
                  className="
                    px-4 py-2
                    border border-red-200
                    text-red-600
                    rounded-xl
                    hover:bg-red-50
                  "
                >
                  Eliminar
                </button>
              )}

              <button
                onClick={handleSubmit}
                className="
                  bg-[#0460D9]
                  hover:bg-[#033E8C]
                  text-white
                  px-5 py-2
                  rounded-xl
                  font-medium
                "
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

