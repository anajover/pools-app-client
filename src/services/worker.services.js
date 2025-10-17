import service from "./config.services";

const getAllWorkersService = () => {
    return service.get("/workers")
}

const addNewWorkerService = (newWorker) => {
    return service.post("/workers", newWorker)
}

const getWorkerDetailsService = (id) => {
    return service.get(`/workers/${id}`)
}

const deleteWorkerService = (id) => {
    return service.delete(`/workers/${id}`)
}

const editWorkerService = (id, worker) => {
    return service.patch(`/workers/${id}`, worker)
}

export {
    getAllWorkersService,
    addNewWorkerService,
    getWorkerDetailsService,
    deleteWorkerService,
    editWorkerService
}