import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import esLocale from "@fullcalendar/core/locales/es";
import ReservaModal from "./ReservaModal";
import { obtenerReservas } from "../services/reservaService";
import { mapearReservasAEventos } from "../services/calendarService";
import { useEffect, useRef, useState } from "react";

import "./calendar-custom.css";

export default function Calendar({ collapsed }) {
  const calendarRef = useRef(null);

  const [selectedEvent, setSelectedEvent] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [eventos, setEventos] = useState([]);

  useEffect(() => {
    cargarReservas();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const calendarApi = calendarRef.current?.getApi();
      calendarApi?.updateSize();
    }, 350);

    return () => clearTimeout(timer);
  }, [collapsed]);

  const cargarReservas = async () => {
    try {
      const reservas = await obtenerReservas();
      setEventos(mapearReservasAEventos(reservas));
    } catch (error) {
      console.error(error);
    }
  };

  const renderEventContent = (eventInfo) => {
    const { avatars } = eventInfo.event.extendedProps;

    return (
      <div className="custom-event-card">
        <div className="custom-event-title">
          {eventInfo.event.title}
        </div>

        <div className="custom-event-time">
          {eventInfo.timeText}
        </div>

        {avatars && avatars.length > 0 && (
          <div className="custom-event-avatars">
            {avatars.slice(0, 3).map((src, i) => (
              <img
                key={i}
                src={src}
                alt="avatar"
                className="avatar-img"
                style={{ zIndex: 3 - i }}
              />
            ))}
          </div>
        )}
      </div>
    );
  };

  const handleEventClick = (info) => {
    setSelectedEvent(info.event);
    setModalOpen(true);
  };

  return (
    <>
      <div className="calendar-container">
        <FullCalendar
          ref={calendarRef}
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin,
          ]}
          locale={esLocale}
          initialView="timeGridWeek"
          events={eventos}
          allDaySlot={false}
          slotDuration="00:30:00"
          slotMinTime="08:00:00"
          slotMaxTime="18:00:00"
          scrollTime="08:00:00"
          nowIndicator={true}
          height="75vh"
          expandRows={false}
          headerToolbar={{
            left: "prev,next",
            center: "title",
            right: "today,timeGridWeek,timeGridDay",
          }}
          eventContent={renderEventContent}
          dayHeaderClassNames="custom-th-reset"
          dayHeaderContent={(arg) => {
            const diaSemana = arg.date.toLocaleDateString(
              "es-ES",
              {
                weekday: "long",
              }
            );

            const numeroDia = arg.date.getDate();

            return (
              <div className="custom-header-cell">
                <span className="custom-header-weekday">
                  {diaSemana}
                </span>

                <span className="custom-header-daynumber">
                  {numeroDia}
                </span>
              </div>
            );
          }}
          eventClick={handleEventClick}
        />
      </div>

      <ReservaModal
        open={modalOpen}
        reserva={selectedEvent}
        onClose={() => {
          setModalOpen(false);
          setSelectedEvent(null);
        }}
      />
    </>
  );
}