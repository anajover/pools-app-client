import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { deletePoolService, getPoolDetailsService } from "../../services/pool.services";

function PoolDetails() {

  const { id } = useParams()

  const [ poolDetails, setPoolDetails ] = useState(null)

  const navigate = useNavigate()

  useEffect(() => {
    getPoolDetails()
  }, [])

  const getPoolDetails = async () => {

    try {

      const response = await getPoolDetailsService(id)
      setPoolDetails(response.data)

    } catch (error) {
      navigate("/error")
    }
  }

  const handleDelete = async () => {

    try {

      await deletePoolService(id)
      navigate("/pools")

    } catch (error) {
      navigate("/error")
    }
  }

  if (poolDetails === null) {
    return <h3>... Loading</h3>
  }

  return (
    <div>
      <h3>Detalles de Piscina</h3>

      <p>Altura: {poolDetails.height} m</p>
      <p>Ancho: {poolDetails.width} m</p>
      <p>Profundidad: {poolDetails.deep} m</p>
      <p>Volumen: {poolDetails.volume} m3</p>
      <p>Tipo de agua: {poolDetails.waterType}</p>
      <p>Dirección: {poolDetails.address.address}</p>
      <br />

      {/* Renderizar las imágenes */}
      <div className="renderize-pool-images-container">
        <h4>Fotos de la piscina:</h4>
          {poolDetails.picture && poolDetails.picture.length > 0 ? (
            <div className="renderize-pool-images">
              {poolDetails.picture.map((url, index) => (
                <a href={url} target="_blank" rel="noopener noreferrer" key={index}>
                <img 
                  className="image-pool-style"
                  key={index}
                  src={url}
                  alt={`Imagen de la piscina ${index + 1}`}
                />
                </a>
              ))}
              </div>
          ) : (
            <p>No hay imágenes disponibles para esta piscina</p>
          )}
      </div>
      
      <br/>
      <button onClick={handleDelete}>Borrar</button>
      <Link to={`/pools/${id}/edit`}><button>Editar</button></Link>

    </div>
  );
}

export default PoolDetails;
