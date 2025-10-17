import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllPoolsService } from "../services/pool.services";
import { getAllCustomersService } from "../services/customer.services";


function ClientPoolsList() {

    const [allPools, setAllPools] = useState(null);
    const [allCustomers, setAllCustomers] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        const getInfo = async () => {

            try {

                const [getAllPools, getAllCustomers] = await Promise.all([
                    getAllPoolsService(),
                    getAllCustomersService()
                ]);

                setAllPools(getAllPools.data);
                setAllCustomers(getAllCustomers.data);

            } catch (error) {
                navigate("/error")
            }
        };

        if (hasPool) {
            getInfo();
        }


    },[hasPool, navigate])



}

export default ClientPoolsList;