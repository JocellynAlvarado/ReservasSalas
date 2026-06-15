const colores = [
  "#818CF8", // Indigo
  "#34D399", // Esmeralda
  "#FBBF24", // Ámbar
  "#F472B6", // Rosa
  "#60A5FA", // Azul claro
];

export const mapearReservasAEventos = (reservas) => {
  return reservas.map((reserva, index) => ({
    id: reserva.id,
    title: reserva.titulo,
    start: reserva.fechaInicio,
    end: reserva.fechaFin,
    backgroundColor: colores[index % colores.length],
    borderColor: "transparent",
    extendedProps: {
      solicitante: reserva.solicitante,
      descripcion: reserva.descripcion,
      sala: reserva.nombreSala,

      horarioTexto: `${reserva.horaInicio || ""} - ${reserva.horaFin || ""}`,
    },
  }));
};
