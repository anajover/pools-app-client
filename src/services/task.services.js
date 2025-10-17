import service from "./config.services";

const getAllTasksService = () => {
    return service.get("/tasks")
}

const addNewTaskService = (newTask) => {
    return service.post("/tasks", newTask)
}

const getTaskDetailsService = (id) => {
    return service.get(`/tasks/${id}`)
}

const deleteTaskService = (id) => {
    return service.delete(`/tasks/${id}`)
}

const editTaskService = (id, task) => {
    return service.patch(`/tasks/${id}`, task)
}

export {
    getAllTasksService,
    addNewTaskService,
    getTaskDetailsService,
    deleteTaskService,
    editTaskService
}
