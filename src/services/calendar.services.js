import service from "./config.services"

const getallCalendarDataService = () => {
    return service.get("/calendar")
}

const addNewCalendarDateService = (newCalendarDate) => {
    return service.post("/calendar", newCalendarDate)
}

const getCalendarDetailsService = (id) => {
    return service.get(`/calendar/${id}`)
}

const deleteCalendarDataService = (id) => {
    return service.delete(`/calendar/${id}`)
}

const editCalendarService = (id, calendar) => {
    return service.patch(`/calendar/${id}`, calendar)
}

export {
    getallCalendarDataService,
    addNewCalendarDateService,
    getCalendarDetailsService,
    deleteCalendarDataService,
    editCalendarService
}