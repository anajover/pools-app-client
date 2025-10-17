/*import { Calendar } from "@fullcalendar/core/index.js";
import LocaleEs from "@fullcalendar/core/locales/es";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction"

const container = document.querySelector(".calendar-container");

const calendar = new Calendar(container, {
    plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin], // plugins
    initialView: "dayGridMonth", //vista inicial por defecto
    locale: LocaleEs, //idioma
    //apariencia y funcionalidad de la cabecera:
    headerToolbar: {
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,timeGridWeek,listWeek",
    },
    //si quieres añadir algun evento, sino, esto se puede hacer con un Modelo, y crearlos a traves de un formulario:
    events: [
        {
            id: "1",
            title: "Recordatorio A",
            start: "2025-01-09",
            end: "2025-01-12,"
        },
        {
            id: "2",
            title: "Recordatorio B",
            start: "2025-1-15",
            end: "2025-01-16",
        }
    ],
    selectable: true, // para que el usuario pueda seleccionar dias y eventos
    //para detectar cuando el usuario selecciona un evento o un dia en el calendario:
    eventClick: (data) => {
        console.log(data.event.title)
    },
    select: (info) => {
        console.log(info)
    },
});

// para construir el calendario en el dom:
    calendar.render();

function CalendarForm() {


    return(
        <div class="calendar-container">
            <h1>CALENDARIO</h1>

        </div>
    )
}

export default CalendarForm;
*/

import '../App.css';
import React, { useEffect, useState } from 'react'
import Fullcalendar from "@fullcalendar/react"
import LocaleEs from "@fullcalendar/core/locales/es";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction"
import { useNavigate } from 'react-router-dom';
import { addNewCalendarDateService, getallCalendarDataService } from '../services/calendar.services';
import ModalForm from './ModalForm';
import AddTask from './AddTask';


function CalendarForm() {
    
    const [hour, setHour] = useState();
    const [worker, seWorker] = useState();
    const [date, setdate] = useState();

    const [calendarEvents, setCalendarEvents] = useState(null);
    const [isFetching, setIsFetching] = useState(true);

    // Estado para controlar la visibilidad del modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    // Estado para guardar la fecha del día clickeado
    const [selectedDate, setSelectedDate] = useState(null);

    const navigate = useNavigate();

    console.log("selectedDate", selectedDate)
    console.log("date", date);

    useEffect(() => {
        getCalendarData()
    }, [])

    const getCalendarData = async () => {

        try {

            const response = await getallCalendarDataService()
            // Mapea los datos para que FullCalendar los entienda
            const formattedEvents = response.data.map(event => ({
                id: event._id,
                title: event.title, // Asegúrate de que tu backend devuelva un "title"
                start: event.date,
                end: event.endDate, // si tienes una fecha de finalización
                allDay: event.allDay // si es un evento de todo el día
            }));
            setCalendarEvents(formattedEvents);
            setIsFetching(false);

        } catch (error) {
            console.error("Error fetching calendar data: ", error)
            navigate("/error")
        }
    };

      // Función para manejar el click en una fecha
    const handleDateClick = (info) => {
        // Aquí pùedes abrir un modal o un formulario para añadir un nuevo evento
        console.log("Fecha seleccionada: ", info.dateStr);
        // Guarda la fecha seleccionada para usarla en el formulario
        setSelectedDate(info.dateStr);
        setdate(info.date)
        // Abre el modal
        setIsModalOpen(true); // Abre el model
    };

    // Función para cerrar el modal
    const handleCloseModal = () => {
        setIsModalOpen(false);
        setSelectedDate(null);
    };

    {/*const handleDate = async (e) => {
        e.preventDefault()

        try {

            const newCalendarDate = {
                date,
                hour,
                worker
            }

            await addNewCalendarDateService(newCalendarDate)
            //props.getAllPools() => hay que crearlo

        } catch(error) {
            navigate("/error")
        }
    }*/}


    if (isFetching) {
        return <h3>Cargando calendario... </h3>;
    }

    return (
        <div className="my-calendar">
            <h3>Calendario</h3>
            <Fullcalendar
            plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
            locale={LocaleEs}
            initialView={"dayGridMonth"}
            // dayGridMonth => muestra por mes y dias. 
            // timeGridDay => muestra por día todas las horas. 
            // timeGridWeek => muestra por dias de la semana y horas
            headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            weekends={true}
            firstDay={1}
            height={"90vh"}
            dateClick={handleDateClick}
            events={calendarEvents}
            />

            {/* ⭐ Renderiza el ModalForm y le pasas las props ⭐ */}
            {/*<ModalForm
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                date={selectedDate}
            />*/}

            <AddTask 
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                date={selectedDate}
                addNewCalendarDateService={addNewCalendarDateService}
                getCalendarData={getCalendarData}
            />

        </div>
    )
}

export default CalendarForm