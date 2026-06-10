import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Reservas from "./pages/Reservas";
import Recursos from "./pages/Recursos";
import Salas from "./pages/Salas";

function App() {
    return (
        <BrowserRouter>

            <div className="flex h-screen bg-slate-100">

                <Sidebar />

                <main className="flex-1 overflow-auto p-8">

                    <Routes>

                        <Route
                            path="/"
                            element={<Dashboard />}
                        />

                        <Route
                            path="/reservas"
                            element={<Reservas />}
                        />

                        <Route
                            path="/recursos"
                            element={<Recursos />}
                        />

                        <Route
                            path="/salas"
                            element={<Salas />}
                        />

                    </Routes>

                </main>

            </div>

        </BrowserRouter>
    );
}

export default App;