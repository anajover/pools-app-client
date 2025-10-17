import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAllTasksService } from '../../services/task.services';
import AddTask from '../../components/AddTask';

function TaskList() {

    const [ allTasks, setAllTasks ] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        getAllTasks()
    }, []);

    const getAllTasks = async () => {

        try {

            const response = await getAllTasksService()
            setAllTasks(response.data)

        } catch(error) {
            navigate("/error")
        }
    }

    console.log("AllTasks", allTasks)

  return (
    <div>
        <AddTask getAllTasks={getAllTasks} />
        <hr />
        <h3>Lista de Tareas</h3>

        {allTasks === null && <h3>... Loading</h3>}

        {allTasks !== null && allTasks.map((eachTask) => {
            return (
                <div key={eachTask._id}>
                    <Link to={`/tasks/${eachTask._id}/details`}>{eachTask.taskNumber}</Link>
                </div>
            )
        })}
    </div>
  )
}

export default TaskList