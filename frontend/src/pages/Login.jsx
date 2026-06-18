import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";
import logo from "../assets/Logo.png";
import fondo from "../assets/fondo.jpg";

export default function Login() {
  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await login(usuario, password);

      console.log(data);

      localStorage.setItem("usuario", usuario);

      navigate("/dashboard");
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat relative"
      style={{
        backgroundImage: `url(${fondo})`,
      }}
    >
      {/* TRANSPARENCIA*/}
      <div className="absolute inset-0 bg-white/65"></div>

      {/* CARD DE LOGIN */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-[32px] shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="w-80 h-20 mx-auto rounded-3xl flex items-center justify-center text-white text-3xl font-bold">
            <img
              src={logo}
              alt="Logo"
              className="h-20 mx-auto mb-2"
            />
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[#0D0D0D]">
            Sistema de Reservas
          </h1>

          <p className="text-slate-500 mt-2">
            Inicia sesión para continuar
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Usuario
            </label>

            <input
              type="text"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              placeholder="Ingrese su usuario"
              className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>

          <div>
            <label className="block mb-2 font-medium text-slate-700">
              Contraseña
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Ingrese su contraseña"
              className="
                w-full
                border
                border-slate-300
                rounded-xl
                px-4
                py-3
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
              "
            />
          </div>

          <button
            type="submit"
            className="
              w-full
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
              hover:opacity-90
            "
            style={{
              backgroundColor: "#0511F2",
            }}
          >
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}