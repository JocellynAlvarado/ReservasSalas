import Calendar from "../components/Calendar";

export default function Reservas() {
return ( <div className="space-y-6">

  <div className="
    bg-white
    rounded-3xl
    p-6
    shadow-xl
    shadow-slate-200/50
  ">

    <div className="flex justify-between items-center">

      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          Reservas
        </h1>

        <p className="text-slate-500 mt-1">
          Gestiona salas, horarios y recursos tecnológicos.
        </p>
      </div>

      <button
        className="
        bg-indigo-600
        hover:bg-indigo-700
        text-white
        px-6
        py-3
        rounded-xl
        font-medium
        transition
        "
      >
        Nueva Reserva
      </button>

    </div>

  </div>

 <div
  className="
  bg-[#f7f7f7]
  rounded-[32px]
  p-6
  shadow-xl
  shadow-slate-200/50
  overflow-hidden
  "
>

  {/* <div className="bg-[#f7f7f7] rounded-[32px] p-6 overflow-hidden h-[85vh]"> */}
  <Calendar />
</div>

</div>

);
}
