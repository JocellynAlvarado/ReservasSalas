import { Link, useLocation, useNavigate } from "react-router-dom";
import logo from "../assets/Logo.png";

import {
  FiGrid,
  FiCalendar,
  FiMonitor,
  FiHome,
  FiChevronRight,
  FiLogOut,
  FiMenu,
} from "react-icons/fi";

export default function Sidebar({
  collapsed,
  setCollapsed,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FiGrid size={17} />,
    },
    {
      name: "Reservas",
      path: "/reservas",
      icon: <FiCalendar size={17} />,
    },
    {
      name: "Recursos",
      path: "/recursos",
      icon: <FiMonitor size={17} />,
    },
    {
      name: "Salas",
      path: "/salas",
      icon: <FiHome size={17} />,
    },
  ];

  const usuario = localStorage.getItem("usuario") || "Usuario";
  const iniciales = usuario.substring(0, 2).toUpperCase();

  const logout = () => {
    localStorage.removeItem("usuario");
    navigate("/");
  };

  return (
    <aside
      className={`
        h-screen
        bg-white
        border-r border-slate-200
        flex flex-col
        px-4 py-5
        transition-all duration-300
        ${collapsed ? "w-20" : "w-72"}
      `}
    >
      {/* BOTÓN MINIMIZAR */}
      <div className="flex justify-end mb-4">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="
            p-2 rounded-lg
            hover:bg-slate-100
            transition
          "
        >
          <FiMenu size={18} />
        </button>
      </div>

      {/* LOGO */}
      <div className="mb-6 text-center">
        <img
          src={logo}
          alt="Logo"
          className={`
            mx-auto mb-2 transition-all duration-300
            ${collapsed ? "h-8" : "h-12"}
          `}
        />

        {!collapsed && (
          <>
            <h1 className="text-base font-bold text-slate-900">
              Sistema de Reservas
            </h1>

            <p className="text-xs text-slate-500">
              Salas y recursos tecnológicos
            </p>
          </>
        )}
      </div>

      {/* NAV */}
      <div className="flex-1">
        {!collapsed && (
          <p className="text-[11px] uppercase tracking-widest text-slate-400 font-semibold mb-3 px-2">
            Navegación
          </p>
        )}

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const active = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                title={collapsed ? item.name : ""}
                className={`
                  flex items-center
                  ${collapsed ? "justify-center" : "justify-between"}
                  px-3 py-2.5
                  rounded-xl
                  text-sm
                  transition-all
                  ${
                    active
                      ? "bg-indigo-50 text-indigo-600"
                      : "text-slate-600 hover:bg-slate-100"
                  }
                `}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={
                      active
                        ? "text-indigo-600"
                        : "text-slate-500"
                    }
                  >
                    {item.icon}
                  </span>

                  {!collapsed && (
                    <span className="font-medium">
                      {item.name}
                    </span>
                  )}
                </div>

                {!collapsed && active && (
                  <FiChevronRight size={14} />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* USER */}
      <div className="mt-5 pt-4 border-t border-slate-200">
        <div
          className={`flex items-center ${
            collapsed ? "justify-center" : "gap-3"
          } mb-3`}
        >
          <div
            className="
              w-10 h-10
              rounded-full
              bg-gradient-to-br
              from-indigo-500
              to-blue-600
              flex items-center
              justify-center
              text-white
              font-semibold
              text-sm
            "
          >
            {iniciales}
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900 truncate">
                {usuario}
              </p>
            </div>
          )}
        </div>

        <button
          onClick={logout}
          title="Cerrar sesión"
          className={`
            w-full
            flex items-center
            ${collapsed ? "justify-center" : "justify-center gap-2"}
            py-2
            rounded-lg
            border border-slate-200
            text-sm font-medium text-slate-600
            bg-white
            hover:bg-red-50
            hover:text-red-600
            hover:border-red-200
            transition-all
          `}
        >
          <FiLogOut size={16} />
          {!collapsed && "Cerrar sesión"}
        </button>
      </div>
    </aside>
  );
}