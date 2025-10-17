import { useEffect, useState } from "react";
import AddPool from "../../components/AddPool";
import { Link, useNavigate } from "react-router-dom";
import { getAllPoolsService } from "../../services/pool.services";

function PoolList() {

  // 1. Estado para la data
  const [ allPools, setAllPools ] = useState(null)

  const navigate = useNavigate()

  // 2. ComponentDidMount
  useEffect(() => {
    getAllPools()
  }, [])

  // 3. La funcion que busca la data
  const getAllPools = async () => {

    try {

      //const response = await axios.get("http://localhost:5005/api/pools")
      const response = await getAllPoolsService()
      setAllPools(response.data)

    } catch(error) {
      navigate("/error")
    }

  }

  // 4. el Loading
  //if (allPools === null) {
  //  return <h3>... Loading</h3>
  //}

  return (
    <div>
      <AddPool getAllPools={getAllPools}/>
      <hr />
      <h3>Lista de Piscinas</h3>

      {/* 4. el Loading */}
      {allPools === null && <h3>... Loading</h3>}

      {allPools !== null && allPools.map((eachPool) => {
        return(
          <div key={eachPool._id}>
            {/*<p>{eachPool.address.address}</p>*/}
            <Link to={`/pools/${eachPool._id}/details`}>{eachPool.address.address}</Link>
          </div>
        )
      })}
    </div>
  );
}

export default PoolList;
