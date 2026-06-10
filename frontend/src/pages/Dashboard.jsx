import { Link } from "react-router-dom";

export default function Dashboard() {
return ( <div className="space-y-8">

  <div className="
    bg-gradient-to-r
    from-indigo-600
    to-violet-600
    rounded-[32px]
    p-8
    text-white
  ">
    <h1 className="text-4xl font-bold">
      Bienvenido 
    </h1>

    <p className="mt-2 opacity-90">
      Administra salas, recursos y reservas desde un solo lugar.
    </p>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-xl
      shadow-slate-200/50
    ">
      <p className="text-slate-500">Salas</p>
      <h2 className="text-4xl font-bold mt-2">5</h2>
    </div>

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-xl
      shadow-slate-200/50
    ">
      <p className="text-slate-500">Recursos</p>
      <h2 className="text-4xl font-bold mt-2">12</h2>
    </div>

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-xl
      shadow-slate-200/50
    ">
      <p className="text-slate-500">Reservas Hoy</p>
      <h2 className="text-4xl font-bold mt-2">8</h2>
    </div>

  </div>

  <div className="grid lg:grid-cols-2 gap-6">

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-xl
      shadow-slate-200/50
    ">
      <h2 className="text-xl font-bold mb-4">
        Próximas Reservas
      </h2>

      <div className="space-y-4">

        <div className="border-l-4 border-indigo-500 pl-4">
          <h3 className="font-semibold">
            Sala A
          </h3>

          <p className="text-slate-500">
            10:00 - 11:00
          </p>
        </div>

        <div className="border-l-4 border-emerald-500 pl-4">
          <h3 className="font-semibold">
            Sala B
          </h3>

          <p className="text-slate-500">
            14:00 - 15:00
          </p>
        </div>

      </div>
    </div>

    <div className="
      bg-white
      rounded-3xl
      p-6
      shadow-xl
      shadow-slate-200/50
    ">
      <h2 className="text-xl font-bold mb-4">
        Acciones Rápidas
      </h2>

      <div className="space-y-3">

        <Link
          to="/reservas"
          className="
          block
          bg-indigo-600
          text-white
          text-center
          py-3
          rounded-xl
          hover:bg-indigo-700
          "
        >
          Ver Calendario
        </Link>

        <button
          className="
          w-full
          bg-slate-100
          py-3
          rounded-xl
          "
        >
          Nueva Reserva
        </button>

      </div>
    </div>

  </div>

</div>


);
}
