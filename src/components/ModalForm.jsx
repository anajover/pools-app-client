import { useEffect, useState } from 'react'
import "../App.css"
import { getAllWorkersService } from '../services/worker.services';
import { useNavigate } from 'react-router-dom';
import { getAllCustomersService } from '../services/customer.services';
import { getAllPoolsService } from '../services/pool.services';
import { addNewCalendarDateService } from '../services/calendar.services';

function ModalForm({ isOpen, onClose, date, addNewCalendarDateService, getCalendarData }) {

    // Aquí puedes tener estados para cada campo del formulario (trabajador, piscina, etc)
    const [worker, setWorker] = useState("");
    const [task, setTask] = useState("");
    const [customer, setCustomer] = useState("");
    const [pool, setPool] = useState("");

    const handleWorkerNameChange = (e) => setWorker(e.target.value);
    const handleTaskNumberChange = (e) => setTask(e.target.value);
    const handleCustomerDataChange = (e) => setCustomer(e.target.value);
    const handlePoolDetailsChange = (e) => setPool(e.target.value);

    const navigate = useNavigate();

    const [allWorkers, setAllWorkers] = useState(null);
    const [allTasks, setAllTasks] = useState(null);
    const [allCustomers, setAllCustomers] = useState(null);
    const [allPools, setAllPools] = useState(null);

    useEffect(() => {
        getAllWorkers()
    }, [])

    const getAllWorkers = async () => {

        try {
            const response = await getAllWorkersService()
            setAllWorkers(response.data)
        } catch (error) {
            navigate("/error")
        }
    }


    if (!isOpen) {
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        //Lógica para enviar los datos a tu servicio
        console.log(`Fecha: ${date}, Tarea: ${task}, Trabajador: ${worker}, Datos del Cliente: ${customer}, Detalles de la piscina: ${pool}`)

        try {

            const newCalendarDate = {
                date,
                task,
                worker,
                title: task,
                customer,
                pool
            };

            await addNewCalendarDateService(newCalendarDate);
            console.log("Evento creado exitosamente.");

            // ⭐ Llama a la función del padre para actualizar los datos ⭐
            getCalendarData();

            onClose(); // Cierra el modal

        } catch (error) {
            console.error("Error al crear el evento: ", error)
            navigate("/error")
        }

    }

  return (
    <div className="modal-overlay">
        <div className='modal-content'>
            <button onClick={onClose} className='modal-close-button'>&times;</button>
            <h3>Crear Nueva Tarea para:</h3>
            <h4>{date}</h4>
            <form onSubmit={handleSubmit}>
                <label>
                    Tarea:
                    <input
                    type="text"
                    value={task}
                    onChange={handleTaskNumberChange} required
                    ></input>
                </label>
                <br />
                {/*<label>
                    Trabajador:
                    <input
                    type="text"
                    value={worker}
                    onChange={handleWorkerNameChange} required
                    ></input>
                </label>*/}

                    <label htmlFor="worker">Trabajador:</label>
                    <select name='worker'
                    onChange={handleWorkerNameChange}
                    >
                        <option value="" disabled selected hidden>Escoge una opción</option>
                        {allWorkers.map(eachWorker => (
                            <option key={eachWorker._id} value={eachWorker._id}>{eachWorker.name} {eachWorker.surname}</option>
                        ))}
                    </select>

                <br />
                <label>
                    Datos del Cliente:
                    <input
                    type="text"
                    value={customer}
                    onChange={handleCustomerDataChange} required
                    ></input>
                </label>
                <br />
                <label>
                    Detalles de la piscina:
                    <input
                    type="text"
                    value={pool}
                    onChange={handlePoolDetailsChange} required
                    ></input>
                </label>
                <button type='submit'>Guardar</button>
            </form>
        </div>
    </div>
  )
}

export default ModalForm