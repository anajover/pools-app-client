import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllWorkersService } from "../../services/worker.services";
import AddWorker from "../../components/AddWorker";


function WorkerList() {

    const [ allWorkers, setAllWorkers ] = useState(null)

    const navigate = useNavigate();

    useEffect(() => {
        getAllWorkers()
    }, [])

    const getAllWorkers = async () => {

        try {

            const response = await getAllWorkersService()
            setAllWorkers(response.data)

        } catch(error) {
            navigate("/error")
        }
    }

    return (
        <div>
            <AddWorker getAllWorkers={getAllWorkers}/>
            <hr />
            <h3>Lista de trabajadores</h3>

            {allWorkers === null && <h3>... Loading</h3>}

            {allWorkers !== null && allWorkers.map((eachWorker) => {
                return(
                    <div key={eachWorker._id}>
                        <Link to={`/workers/${eachWorker._id}/details`}>{eachWorker.name} {eachWorker.surname}</Link>
                    </div>
                )
            })}
        </div>
    )
    
}

export default WorkerList;