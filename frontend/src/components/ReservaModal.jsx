export default function ReservaModal({
  open,
  onClose,
  reserva,
}) {
  if (!open || !reserva) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden relative border border-slate-100">

        {/* Barra superior corporativa */}
        <div className="h-1.5 bg-gradient-to-r from-[#0511F2] via-[#0460D9] to-[#033E8C]" />

        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="
            absolute top-4 right-4
            text-slate-400
            hover:text-[#F20505]
            p-1.5
            rounded-lg
            hover:bg-[#F20505]/10
            transition-colors
          "
          aria-label="Cerrar"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="p-7">

          {/* Encabezado */}
          <div className="mb-6">
            <span
              className="
                text-[10px]
                font-bold
                uppercase
                tracking-widest
                text-[#0511F2]
                bg-[#0511F2]/10
                px-2.5
                py-1
                rounded-full
              "
            >
              Información de la reserva
            </span>

            <h2 className="text-2xl font-bold text-[#0D0D0D] mt-3 leading-tight">
              {reserva.title}
            </h2>
          </div>

          {/* Horario */}
          <div
            className="
              flex items-center gap-4
              bg-[#0460D9]/5
              rounded-xl
              p-4
              mb-6
              border border-[#0460D9]/15
            "
          >
            <div className="flex-1">
              <p className="text-[11px] font-medium text-[#033E8C] uppercase tracking-wider">
                Desde
              </p>

              <p className="text-sm font-semibold text-[#0D0D0D] mt-1">
                {reserva.start?.toLocaleString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  day: "numeric",
                  month: "short",
                })}
              </p>
            </div>

            <div className="text-[#0460D9] text-xl font-light">
              →
            </div>

            <div className="flex-1 text-right">
              <p className="text-[11px] font-medium text-[#033E8C] uppercase tracking-wider">
                Hasta
              </p>

              <p className="text-sm font-semibold text-[#0D0D0D] mt-1">
                {reserva.end?.toLocaleString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                  day: "numeric",
                  month: "short",
                })}
              </p>
            </div>
          </div>

          {/* Información */}
          <div className="space-y-4 border-t border-slate-100 pt-5">

            <div className="flex justify-between items-baseline gap-4">
              <span className="text-sm text-[#033E8C] font-medium shrink-0">
                Solicitante
              </span>

              <span className="text-sm text-[#0D0D0D] font-semibold text-right">
                {reserva.extendedProps?.solicitante}
              </span>
            </div>

            <div className="flex justify-between items-baseline gap-4">
              <span className="text-sm text-[#033E8C] font-medium shrink-0">
                Sala
              </span>

              <span className="text-sm text-[#0D0D0D] font-semibold text-right">
                {reserva.extendedProps?.sala}
              </span>
            </div>

            <div className="pt-2">
              <span
                className="
                  text-[11px]
                  font-bold
                  text-[#033E8C]
                  uppercase
                  tracking-wider
                  block
                  mb-2
                "
              >
                Nota
              </span>

              <p
                className="
                  text-sm
                  text-slate-700
                  bg-[#0460D9]/5
                  rounded-lg
                  p-3
                  border border-[#0460D9]/15
                  leading-relaxed
                "
              >
                {reserva.extendedProps?.descripcion ||
                  "Sin descripción proporcionada."}
              </p>
            </div>
          </div>

          {/* Botón */}
          <div className="mt-7">
            <button
              onClick={onClose}
              className="
                w-full
                bg-[#0511F2]
                hover:bg-[#033E8C]
                text-white
                py-3
                rounded-xl
                font-medium
                text-sm
                transition-all
                shadow-sm
                hover:shadow-lg
              "
            >
              Entendido
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}