import service from "./config.services";

const getAllCustomersService = () => {
    return service.get("/customers")
}

const addNewCustomerService = (newCustomer) => {
    return service.post("/customers", newCustomer)
}

const getCustomerDetailsService = (id) => {
    return service.get(`/customers/${id}`)
}

const deleteCustomerService = (id) => {
    return service.delete(`/customers/${id}`)
}

const editCustomerService = (id, customer) => {
    return service.patch(`/customers/${id}`, customer)
}

export {
    getAllCustomersService,
    addNewCustomerService,
    getCustomerDetailsService,
    deleteCustomerService,
    editCustomerService
}