import { Link } from "react-router-dom";

export default function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div
        className="rounded-[32px] p-8 text-white shadow-xl"
        style={{
          background: "linear-gradient(135deg, #0511F2 0%, #0460D9 100%)",
        }}
      >
        <h1 className="text-4xl font-bold">
          Bienvenido
        </h1>

        <p className="mt-2 text-white/90">
          Administra salas, recursos y reservas desde un solo lugar.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <p className="text-slate-500">Salas</p>
          <h2
            className="text-4xl font-bold mt-2"
            style={{ color: "#033E8C" }}
          >
            5
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <p className="text-slate-500">Recursos</p>
          <h2
            className="text-4xl font-bold mt-2"
            style={{ color: "#033E8C" }}
          >
            12
          </h2>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <p className="text-slate-500">Reservas Hoy</p>
          <h2
            className="text-4xl font-bold mt-2"
            style={{ color: "#F20505" }}
          >
            8
          </h2>
        </div>

      </div>

      {/* Content */}
      <div className="grid lg:grid-cols-2 gap-6">

        {/* Próximas Reservas */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: "#0D0D0D" }}
          >
            Próximas Reservas
          </h2>

          <div className="space-y-5">

            <div
              className="border-l-4 pl-4"
              style={{ borderColor: "#0511F2" }}
            >
              <h3 className="font-semibold text-[#0D0D0D]">
                Sala A
              </h3>

              <p className="text-slate-500">
                10:00 - 11:00
              </p>
            </div>

            <div
              className="border-l-4 pl-4"
              style={{ borderColor: "#F20505" }}
            >
              <h3 className="font-semibold text-[#0D0D0D]">
                Sala B
              </h3>

              <p className="text-slate-500">
                14:00 - 15:00
              </p>
            </div>

          </div>
        </div>

        {/* Acciones */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <h2
            className="text-xl font-bold mb-4"
            style={{ color: "#0D0D0D" }}
          >
            Acciones Rápidas
          </h2>

          <div className="space-y-3">

            <Link
              to="/reservas"
              className="
                block
                text-white
                text-center
                py-3
                rounded-xl
                transition-all
                hover:scale-[1.02]
              "
              style={{
                backgroundColor: "#0511F2",
              }}
            >
              Ver Calendario
            </Link>

            <button
              className="
                w-full
                text-white
                py-3
                rounded-xl
                transition-all
                hover:scale-[1.02]
              "
              style={{
                backgroundColor: "#033E8C",
              }}
            >
              Nueva Reserva
            </button>

          </div>
        </div>

      </div>

    </div>
  );
}