import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
    const location = useLocation();

    const menuItems = [
        { name: "Dashboard", path: "/" },
        { name: "Reservas", path: "/reservas" },
        { name: "Recursos", path: "/recursos" },
        { name: "Salas", path: "/salas" }
    ];

    return (
        <aside className="w-72 bg-slate-900 text-white flex flex-col p-6">

            <div className="mb-10">
                <h1 className="text-2xl font-bold">
                    ReservaSalas
                </h1>

                <p className="text-slate-400 text-sm mt-1">
                    Gestión de espacios
                </p>
            </div>

            <nav className="space-y-2">

                {menuItems.map(item => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`block px-4 py-3 rounded-xl transition-all
                        ${
                            location.pathname === item.path
                                ? "bg-indigo-600 text-white"
                                : "text-slate-300 hover:bg-slate-800 hover:text-white"
                        }`}
                    >
                        {item.name}
                    </Link>
                ))}

            </nav>

            <div className="mt-auto">

                <div className="bg-slate-800 rounded-2xl p-4">
                    <p className="font-semibold">
                        Sistema de Reservas
                    </p>

                    <p className="text-slate-400 text-sm">
                        Salas y recursos tecnológicos
                    </p>
                </div>

            </div>

        </aside>
    );
}