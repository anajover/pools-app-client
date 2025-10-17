import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getAllCustomersService } from "../../services/customer.services";
import AddCustomer from "../../components/AddCustomer";



function CustomerList() {

    const [allCustomers, setAllCustomers ] = useState(null);
    const [ showAddCustomer, setShowAddCustomer ] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        getAllCustomers()
    }, [])

    const getAllCustomers = async () => {

        try {

            const response = await getAllCustomersService()
            setAllCustomers(response.data)

        } catch (error) {
            navigate("/error")
        }
    }

    return (
        <div >
            {/*<AddCustomer getAllCustomers={getAllCustomers}/>*/}
            <hr/>
            {/*<Link to={`/customers/`}><button>Añadir Cliente</button></Link>*/}
            <button onClick={() => setShowAddCustomer(!showAddCustomer)}>
                {showAddCustomer ? "Esconder formulario" : "Añadir Cliente"}
            </button>
            <br />
            <div>
                {showAddCustomer && (
                    <AddCustomer
                    getAllCustomers={getAllCustomers}
                    onCreated={() => {
                        setShowAddCustomer(false);
                        getAllCustomers();
                    }
                    }
                    />
                )}
            </div>
            <hr/>
            <h3>Lista de Clientes</h3>

            {allCustomers === null && <h3>... Loading</h3>}

            {allCustomers !== null && allCustomers.map((eachCustomer) => {
                return(
                    <div key={eachCustomer._id}>
                        <Link to={`/customers/${eachCustomer._id}/details`}>{eachCustomer.name} {eachCustomer.surname}</Link>
                    </div>
                )
            })}
        </div>
    )

}

export default CustomerList