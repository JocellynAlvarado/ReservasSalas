import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

import { obtenerDashboard } from "../services/dashboardService";
import { getSalas } from "../services/salaService";

import CreateReservaModal from "../components/CreateReservaModal";
import Snackbar from "../components/Snackbar";
import useSnackbar from "../hooks/useSnackbar";


export default function Dashboard() {

  const [dashboard, setDashboard] = useState(null);
  const [salas, setSalas] = useState([]);
  const [openReserva, setOpenReserva] = useState(false);


  const {
    snackbar,
    showSnackbar
  } = useSnackbar();



  useEffect(() => {

    cargarDashboard();
    cargarSalas();

  }, []);



  const cargarDashboard = async () => {

    try {

      const data = await obtenerDashboard();

      setDashboard(data);

    } catch(error) {

      console.error(
        "Error cargando dashboard",
        error
      );

    }

  };



  const cargarSalas = async () => {

    try {

      const data = await getSalas();

      setSalas(data);

    } catch(error) {

      console.error(
        "Error cargando salas",
        error
      );

    }

  };



  return (

    <div className="space-y-8">


      {/* HEADER */}

      <div
        className="rounded-[32px] p-8 text-white shadow-xl"
        style={{
          background:
          "linear-gradient(135deg, #0511F2 0%, #0460D9 100%)",
        }}
      >

        <h1 className="text-4xl font-bold">
          Bienvenido
        </h1>


        <p className="mt-2 text-white/90">
          Administra salas, recursos y reservas desde un solo lugar.
        </p>


      </div>




      {/* CARDS */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">


        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">

          <p className="text-slate-500">
            Salas
          </p>


          <h2
            className="text-4xl font-bold mt-2"
            style={{
              color:"#033E8C"
            }}
          >
            {dashboard?.totalSalas ?? 0}
          </h2>


        </div>



        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">


          <p className="text-slate-500">
            Recursos
          </p>


          <h2
            className="text-4xl font-bold mt-2"
            style={{
              color:"#033E8C"
            }}
          >
            {dashboard?.totalRecursos ?? 0}
          </h2>


        </div>




        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">


          <p className="text-slate-500">
            Reservas Hoy
          </p>


          <h2
            className="text-4xl font-bold mt-2"
            style={{
              color:"#F20505"
            }}
          >
            {dashboard?.reservasHoy ?? 0}
          </h2>


        </div>


      </div>






      {/* CONTENIDO */}

      <div className="grid lg:grid-cols-2 gap-6">



        {/* PROXIMAS RESERVAS */}

        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">


          <h2
            className="text-xl font-bold mb-4"
            style={{
              color:"#0D0D0D"
            }}
          >
            Próximas Reservas
          </h2>



          <div className="space-y-5">


          {
            dashboard?.proximasReservas?.map(
              (reserva,index)=>(


              <div
                key={index}
                className="border-l-4 pl-4"
                style={{
                  borderColor:"#0511F2"
                }}
              >


                <h3 className="font-semibold text-[#0D0D0D]">

                  {reserva.titulo}

                </h3>



                <p className="text-slate-500">


                  {
                    new Date(
                      reserva.fechaInicio
                    )
                    .toLocaleTimeString(
                      [],
                      {
                        hour:"2-digit",
                        minute:"2-digit"
                      }
                    )
                  }
                  {" - "}
                  {
                    new Date(
                      reserva.fechaFin
                    )
                    .toLocaleTimeString(
                      [],
                      {
                        hour:"2-digit",
                        minute:"2-digit"
                      }
                    )
                  }
                </p>
              </div>
            ))
          }
          </div>
        </div>
        {/* ACCIONES */}
        <div className="bg-white rounded-3xl p-6 shadow-lg border border-blue-100">
          <h2
            className="text-xl font-bold mb-4"
            style={{
              color:"#0D0D0D"
            }}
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
                backgroundColor:"#0511F2"
              }}
            >
              Ver Calendario
            </Link>
            <button
              onClick={() =>
                setOpenReserva(true)
              }
              className="
              w-full
              text-white
              py-3
              rounded-xl
              transition-all
              hover:scale-[1.02]
              "
              style={{
                backgroundColor:"#033E8C"
              }}
            >
              Nueva Reserva
            </button>
          </div>
        </div>
      </div>
      {/* MODAL CREAR RESERVA */}
      <CreateReservaModal
        open={openReserva}
        onClose={() =>
          setOpenReserva(false)
        }
        salas={salas}
        onCreated={() => {
          cargarDashboard();
          showSnackbar(
            "Reserva creada correctamente",
            "success"
          );
        }}
      />
      {/* SNACKBAR */}
      <Snackbar
        open={snackbar.open}
        message={snackbar.message}
        type={snackbar.type}
      />
    </div>
  );
}