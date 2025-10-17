
import service from "./config.services";

const getAllPoolsService = () => {
    return service.get("/pools")
}

const addNewPoolService = (newPool) => {
    return service.post("/pools", newPool)
}

const getPoolDetailsService = (id) => {
    return service.get(`/pools/${id}`)
}

const deletePoolService = (id) => {
    return service.delete(`/pools/${id}`)
}

const editPoolService = (id, pool) => {
    return service.patch(`/pools/${id}`, pool)
}

// ruta para cloudinary
const uploadService = (uploadForm) => {
    return service.post("/upload", uploadForm)
}

export {
    getAllPoolsService,
    addNewPoolService,
    getPoolDetailsService,
    deletePoolService,
    editPoolService,
    uploadService
}