import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { addNewPoolService, uploadService } from "../services/pool.services";
import { getAllCustomersService } from "../services/customer.services";
import PoolList from "../pages/pools/PoolList";
import { render } from "@testing-library/react";
import { Container } from "reactstrap";
import Dropzone from "react-dropzone";

import folder25 from "../images/folder-25.png"

function AddPool(props, onCreated) {

  const {id} = useParams();

  const [height, setHeight] = useState();
  const [width, setWidth] = useState();
  const [deep, setDeep] = useState();
  const [volume, setVolume] = useState();
  const [waterType, setWaterType] = useState("");
  const [picture, setPicture] = useState([]);
  const [address, setAddress] = useState(id);

  const navigate = useNavigate();

  const handleHeightCreate = (e) => setHeight(e.target.value);
  const handleWidthCreate = (e) => setWidth(e.target.value);
  const handleDeepCreate = (e) => setDeep(e.target.value);
  const handleVolumeCreate = (e) => setVolume(e.target.value);
  const handleWaterTypeCreate = (e) => setWaterType(e.target.value);
  //const handlePictureCreate = (e) => setPicture(e.target.value);
  //const handleAddressCreate = (e) => setAddress(ie.target.value);

  // 1. Estado para la data
  const [ allCustomers, setAllCustomers ] = useState(null)

  // 2. ComponentDidMount
  useEffect(() => {
    getAllCustomers()
  }, [])

  // 3. La funcion que busca la data
  const getAllCustomers = async () => {

    try {

      //const response = await axios.get("http://localhost:5005/api/customers")
      const response = await getAllCustomersService()
      setAllCustomers(response.data)

    } catch(error) {
      navigate("/error")
    }

  }  

  /*const handlePictureCreate = async (e) =>  {

    // tipo de formulario que ya viene preparado para transferencia de archivos
    const uploadForm = new FormData()
    uploadForm.append("picture", e.target.files[0])

    try {

      const response = await uploadService(uploadForm)
      setPicture(response.data)

    } catch(error) {
      navigate("/error")
    }
  }*/

    const handleDrop = async (acceptedFiles) => {

        //const uploaders = files.map((eachFile) => {
        //const uploadForm = new FormData();
        //uploadForm.append("picture", eachFile);

        try {

          //Creamos un array de promesas, una por cada archivo a subir
          const uploadPromises = acceptedFiles.map(file => {
            const uploadForm = new FormData();
            uploadForm.append("picture", file);
            return uploadService(uploadForm);
          });

          // esperamos a que todas las promesas se resuelvan
          const response = await Promise.all(uploadPromises);

          //Extraemos las URLs de las respuestas y las aplanamos en un solo array
          // El backend devuelve un array de URLs, por lo que responses en un array de arrays
          // Ejemplo: [[url1], [url2], [url3]]
          const imageUrls = response.flatMap(res => res.data);

          // Actualizamos el estado de "picture" con el nuevo array de URLs
          // Usamos una función de callback para asegurarnos de que el estado anterior esté disponible
          setPicture(prevPictures => [...prevPictures, ...imageUrls]);

        } catch (error) {
        console.error("Error subiendo las imagenes: ", error);
        navigate("/error");
        }
      
    }
  
  const handleSubmit = async (e) => {
    e.preventDefault()
    // ... add the ToDo here

    try {

        const newPool = {
          height,
          width,
          deep,
          volume,
          waterType,
          picture, // Enviamos el array completo de URLs
          address
        };

        await addNewPoolService(newPool)
        //await axios.post("http://localhost:5005/api/pools", newPool)
        // navigate("/pools") //Estoy en la misma página que me pides, así que no me refresco.
        props.getAllPools();
        //También puedes limpiar el formulario aquí
        setHeight("");
        setWidth("");
        setDeep("");
        setVolume("");
        setWaterType("");
        setPicture([]);
    }catch(error) {
      navigate("/error")
    }
  }

  console.log(allCustomers)

  return (
    <div>
      <h3>Agregar Piscina</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="height">Altura</label>
        <input
          type="text"
          name="height"
          onChange={handleHeightCreate}
          value={height}
        />
        <br />
        <label htmlFor="width">Ancho</label>
        <input
          type="text"
          name="width"
          onChange={handleWidthCreate}
          value={width}
        />
        <br />
        <label htmlFor="deep">Profundidad</label>
        <input
          type="text"
          name="deep"
          onChange={handleDeepCreate}
          value={deep}
        />
        <br />
        <label htmlFor="volume">Volumen</label>
        <input
          type="text"
          name="volume"
          onChange={handleVolumeCreate}
          value={volume}
        />
        <br />
        <label htmlFor="waterType">Tipo de agua</label>
        <select
          name="waterType"
          onChange={handleWaterTypeCreate}
        >
          <option value="" disabled selected hidden>Elige una opción</option>
          <option key={"sal"} value={"sal"}>Sal</option>
          <option key={"cloro"} value={"cloro"}>Cloro</option>
          <option key={"natural"} value={"natural"}>Natural</option>
        </select>
        <br />
        
        {/*<label htmlFor="address">Dirección</label>
        {!allCustomers ? (
          <h3>... Loading</h3>
        ) : (
          <select name="address"
            onChange={handleAddressChange}
          >
           <option value="" disabled selected hidden>Elige una opción</option>
           {allCustomers.map(eachCustomer => (
            <option key={eachCustomer._id} value={eachCustomer._id}>{eachCustomer.address}</option>
           ))} 
          </select>
        )} */}      
        

            {/*<label htmlFor="address">Dirección</label>
            <select name="address"
              onChange={handleAddressChange}
            >
              {allCustomers === null && <h3>... Loading</h3>}
              {allCustomers !== null && allCustomers.map((eachCustomer) => {
                return(
                  <div key={eachCustomer._id}>
                  <option value={eachCustomer._id}>{eachCustomer.address}</option>
                  </div>
                )
              })}
            </select>*/}

             {/*<label htmlFor="picture">Foto:</label>
             <input 
             type="file"
             name="picture"
             onChange={handlePictureCreate}
             />

             <br />

             <img src={picture} alt="pool-picture" width={200} />*/}

             <br />

             {/* Sección de Dropzone */}
             <Container>
              <h4 className="text-center">Fotos de las piscinas</h4>
              <Dropzone
              className="dropzone"
              onDrop={handleDrop}>
                {({getRootProps, getInputProps}) => (
                  <section>
                    <div {...getRootProps({className: "dropzone"})}>
                      <input {...getInputProps()} />
                      <span><img src={folder25} alt="folder icon" /></span>
                      <p>Arrastra aquí las imágenes que quieras, o haz click para seleccionarlas</p>
                    </div>
                  </section>
                )}
                </Dropzone>
             </Container>

                {/* Mostrar las imágenes subidas */}
                {picture.length > 0 && (
                  <div className="container-prev-images">
                    <h4>Imágenes a subir:</h4>
                    <div className="prev-images">
                      {picture.map((url, index) => (
                        <img
                        className="image-prev"
                        key={index}
                        src={url}
                        alt={`pool-picture-${index}`}
                        />
                      ))}
                    </div>
                  </div>
                )}
        
        <br />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}

export default AddPool;
