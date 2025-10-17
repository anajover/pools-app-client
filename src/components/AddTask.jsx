
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { getAllWorkersService } from '../services/worker.services';
import { addNewTaskService } from '../services/task.services';
import { getAllCustomersService } from '../services/customer.services';
import { getAllPoolsService } from '../services/pool.services';

function AddTask({isOpen, onClose, date, addNewCalendarService, getCalendarData}) {

    const [ isUrgent, setIsUrgent ] = useState(false);
    const [ status, setStatus ] = useState("");
    const [ customerData, setCustomerData ] = useState("");
    const [ assignedTo, setAssignedTo ] = useState("");
    //const [ poolData, setPoolData ] = useState("");
    const [ taskNumber, setTaskNumber] = useState("");


    const navigate = useNavigate();

    const handleIsUrgentChange = (e) => setIsUrgent(e.target.checked);
    const handleStatusChange = (e) => setStatus(e.target.value);
    const handleCustomerDataChange = (e) => setCustomerData(e.target.value);
    const handleAssignedToChange = (e) => setAssignedTo(e.target.value);
    //const handlePoolDataChange = (e) => setPoolData(e.target.value);

    const [ allWorkers, setAllWorkers ] = useState(null);
    const [ allCustomers, setAllCustomers ] = useState(null);
    const [ allPools, setAllPools ] = useState(null);

    useEffect(() => {
        const fetchData = async () => {

            try {

                // Se utiliza Promise.all para esperar a que todas las promesas se resuelvan
                const [getAllWorkers, getAllCustomers, getAllPools] = await Promise.all([
                    getAllWorkersService(),
                    getAllCustomersService(),
                    getAllPoolsService()
                ]);

                // Una vez que todas se resuelvan, actualiza el estado de forma segura
                setAllWorkers(getAllWorkers.data);
                setAllCustomers(getAllCustomers.data);
                setAllPools(getAllPools.data);

            } catch (error) {
                navigate("/error")
            }

        };

        if (isOpen) {
            fetchData();
        }
        
    }, [isOpen, navigate]);


    if (!isOpen) {
        return null;
    };

    if (!allWorkers || !allCustomers || !allPools) {
        return (
            <div className="addtask-modal__overlay">
                <div className="addtask-modal__content">
                    <h3>Cargando datos del formulario...</h3>
                </div>
            </div>
        )
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            const newTask = {
                isUrgent,
                status,
                customerData,
                assignedTo,
                date
            }

            await addNewTaskService(newTask)
            // ⭐ Llama a la función del padre para actualizar los datos ⭐
            getCalendarData();

            onClose(); // Cierra el modal

        } catch(error) {
            navigate("/error")
            console.log(error)
        }
    }

    console.log("AllWorkers", allWorkers)
    //console.log("Name Surname", allWorkers.name + allWorkers.surname)
    //console.log("Name", allWorkers[0].name)
    //console.log("ID", allWorkers[0]._id)
    //console.log("WorkerType", allWorkers.workerType)

  return (
    <div className="addtask-modal__overlay">
        <div className='addtask-modal__content'>
        <button onClick={onClose} className='addtask-modal__close'>&times;</button>
        <h3>Crear Nueva Tarea para:</h3>
        <h4>{date}</h4>
            <form onSubmit={handleSubmit}>
                <label htmlFor="isUrgent">Es Urgente?</label>
                <input
                type="checkbox"
                name="isUrgent"
                onChange={handleIsUrgentChange}
                value={isUrgent}
                />
                <br />
                <label htmlFor="status">Estado</label>
                <select
                name="status"
                onChange={handleStatusChange}
                value={status}
                >
                    <option value="" disabled selected hidden>Elige una opción</option>
                    <option key={"nueva"} value={"nueva"}>Nueva</option>
                    <option key={"aplazada"} value={"aplazada"}>Aplazada</option>
                    <option key={"finalizada"} value={"finalizada"}>Finalizada</option>
                </select>
                <br />
                <label htmlFor="customerData">Nombre del Cliente</label>
                    <select name="customerData"
                    onChange={handleCustomerDataChange}
                    value={customerData}
                    >
                        <option value="" disabled selected hidden>Escoge una opción</option>
                        {allCustomers.map(eachCustomer => (
                            <option key={eachCustomer._id} value={eachCustomer._id}>{eachCustomer.name} {eachCustomer.surname}</option>
                        ))}
                    </select>
                <br />
                <label htmlFor="assignedTo">Asignado a:</label>
                    <select name="assignedTo"
                    onChange={handleAssignedToChange}
                    value={assignedTo}
                    >
                        <option value="" disabled selected hidden>Escoge una opción</option>
                        {allWorkers.map(eachWorker => (
                            eachWorker.workerType === "operario" && (
                            <option key={eachWorker._id} value={eachWorker._id}>{eachWorker.name}</option>
                            )
                        ))}
                    </select>
                {/*<br />
                <label htmlFor="poolData">Tipo de agua:</label>
                {!allPools ? (
                    <h3>... Loading</h3>
                ) : (
                    <select name="poolData"
                    onChange={handlePoolDataChange}
                    >
                        <option value="" disabled selected hidden>Escoge una opción</option>
                        {allPools.map(eachPool => (
                            <option key={eachPool._id} value={eachPool._id}>{eachPool.waterType}</option>
                        ))}

                    </select>
                )}*/}
                <br />
                <button type="submit">Guardar</button>

            </form>
        </div>
    </div>
  )
}

export default AddTask