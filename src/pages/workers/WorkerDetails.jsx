import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteWorkerService, getWorkerDetailsService } from "../../services/worker.services";

function WorkerDetails() {

    const { id } = useParams()

    const [ workerDetails, setWorkerDetails ] = useState(null)

    const navigate = useNavigate()

    useEffect(() => {
        getWorkerDetails()
    }, [])

    const getWorkerDetails = async () => {

        try {

            const response = await getWorkerDetailsService(id)
            setWorkerDetails(response.data)

        } catch (error) {
            navigate("/error")
        }
    }

    const handleDelete = async () => {

        try {

            await deleteWorkerService(id)
            navigate("/workers")

        } catch(error) {
            navigate("/error")
        }
    }

    if (workerDetails === null) {
        return <h3>... Loading</h3>
    }

    return (
        <div>
            <h3>Detalles de trabajador</h3>

            <p>Nombre: {workerDetails.name}</p>
            <p>Apellidos: {workerDetails.surname}</p>
            <p>NIF: {workerDetails.nif}</p>
            <p>Teléfono: {workerDetails.phone}</p>
            <p>E-mail: {workerDetails.email}</p>
            <br />
            <button onClick={handleDelete}>Borrar</button>
        </div>
    )

}

export default WorkerDetails;