//lugar donde estará configurado el servicio
import axios from "axios";

const service = axios.create({
    baseURL: "http://localhost:5005/api"
})

// codigo donde el token será enviado al backend
service.interceptors.request.use((config) => {
    //buscar el token en localStorage
    const authToken = localStorage.getItem("authToken")

    if (authToken) {
        config.headers = { authorization: `Bearer ${authToken}` }
    }

    return config
    
})

export default service