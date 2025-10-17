import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deleteCustomerService, getCustomerDetailsService } from "../../services/customer.services";
import AddPool from "../../components/AddPool";
import PoolList from "../pools/PoolList";

function CustomerDetails() {

    const {id} = useParams()

    const [ customerDetails, setCustomerDetails ] = useState(null)
    const [ showAddPool, setShowAddPool ] = useState(false);

    const navigate = useNavigate()

    useEffect(() => {
        getCustomerDetails()
    }, [])

    const getCustomerDetails = async () => {

        try {

            const response = await getCustomerDetailsService(id)
            setCustomerDetails(response.data)

        } catch (error) {
            navigate("/error")
        }
    }

    const handleDelete = async () => {

        const ok = window.confirm(
            `Al eliminar este cliente también se eliminarán sus piscinas asociadas.
            ¿Estás seguro de querer continuar?`
        );

        try {

            if (!ok) return;

            await deleteCustomerService(id)
            navigate("/customers")
        } catch (error) {
            navigate("/error")
        }
    }

    if (customerDetails === null) {
        return <h3>... Loading</h3>
    }

    return (
        <div className="customer-details">
            <div>
            <h3>Detalles del Cliente</h3>

            <p>NIF: {customerDetails.nif}</p>
            <p>Nombre: {customerDetails.name}</p>
            <p>Apellidos: {customerDetails.surname}</p>
            <p>Teléfono: {customerDetails.phone}</p>
            <p>Dirección: {customerDetails.address}</p>
            <p>Código Postal: {customerDetails.postalCode}</p>
            <p>Ciudad: {customerDetails.city}</p>
            <p>Provincia: {customerDetails.province}</p>
            <p>País: {customerDetails.country}</p>
            <p>Idioma de contacto: {customerDetails.contactLanguage}</p>
            <p>E-mail: {customerDetails.email}</p>
            <br />
            <button onClick={handleDelete}>Borrar</button>
            <Link to={`/customers/${id}/edit`}><button>Editar</button></Link>
            <button onClick={() => setShowAddPool(true)}>Agregar Piscina</button>
            </div>
            <div>
                {showAddPool && (
                    <PoolList
                    onCreated={() => setShowAddPool(false)}
                    />
                )}
            </div>
        </div>
    )
}

export default CustomerDetails;