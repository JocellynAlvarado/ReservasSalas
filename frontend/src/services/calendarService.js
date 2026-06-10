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
    borderColor: "transparent", // Quitamos el borde por defecto para usar sombras
    extendedProps: {
      // Suponiendo que tu reserva tiene un array de URLs de fotos de perfil.
      // Si no lo tiene, puedes dejarlo como array vacío por ahora.
    //   avatars: reserva.avatars || [
    //     "https://i.pravatar.cc/100?img=1",
    //     "https://i.pravatar.cc/100?img=2",
    //     "https://i.pravatar.cc/100?img=3"
    //   ],
      horarioTexto: `${reserva.horaInicio || ''} - ${reserva.horaFin || ''}` 
    }
  }));
};