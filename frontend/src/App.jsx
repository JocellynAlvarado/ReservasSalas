import { BrowserRouter, Routes, Route } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";

import Login from "./pages/Login";

import Dashboard from "./pages/Dashboard";
import Reservas from "./pages/Reservas";
import Recursos from "./pages/Recursos";
import Salas from "./pages/Salas";

import Sidebar from "./components/Sidebar";

function Layout() {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <div className="p-8 max-w-[1600px] mx-auto">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/reservas" element={<Reservas />} />
            <Route path="/recursos" element={<Recursos />} />
            <Route path="/salas" element={<Salas />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route path="/" element={<Login />} />

        {/* Sistema */}
        {/* <Route path="/*" element={<Layout />} /> */}

        <Route 
        path="/*"
        element = {
          <PrivateRoute>
            <Layout />
          </PrivateRoute>
        }
        />

      </Routes>
    </BrowserRouter>
  );
}