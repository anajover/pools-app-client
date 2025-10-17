import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { editPoolService, getPoolDetailsService, uploadService } from "../../services/pool.services";
import { getAllCustomersService } from "../../services/customer.services";
import { Container } from "reactstrap";
import Dropzone from "react-dropzone";

import folder25 from "../../images/folder-25.png"

function PoolEdit() {
  const [height, setHeight] = useState();
  const [width, setWidth] = useState();
  const [deep, setDeep] = useState();
  const [volume, setVolume] = useState();
  const [waterType, setWaterType] = useState("");
  const [picture, setPicture] = useState("");
  const [address, setAddress] = useState();
  const [addressAddress, setAddressAddress] = useState("")
  const [addressId, setAddressId] = useState("");

  const [allCustomers, setAllCustomers] = useState(null)

  const navigate = useNavigate();
  const {id} = useParams();

  const handleHeightChange = (e) => setHeight(e.target.value);
  const handleWidthChange = (e) => setWidth(e.target.value);
  const handleDeepChange = (e) => setDeep(e.target.value);
  const handleVolumeChange = (e) => setVolume(e.target.value);
  const handleWaterTypeChange = (e) => setWaterType(e.target.value);
  //const handleAddressChange = (e) => setAddress(e.target.value);
    

  const handleSubmit = async (e) => {
    e.preventDefault();
    // ... edit the ToDo here

    try {

      const pool = {
        height,
        width,
        deep,
        volume,
        waterType,
        picture,
        address
      } 

      await editPoolService(id, pool)
      navigate( `/pools/${id}/details` )

    } catch (error) {
      navigate ("/error")
    }
  };

  useEffect(() => {
    getPoolDetails()
    getAllCustomers()
  }, [])

  const getPoolDetails = async () => {

    try {

      const response = await getPoolDetailsService(id)
      const {height, width, deep, volume, waterType, address, picture} = response.data

      console.log(address.address)
      console.log(address._id)

      setHeight(height);
      setWidth(width);
      setDeep(deep);
      setVolume(volume);
      setWaterType(waterType);
      setAddressAddress(address.address);
      setAddressId(address._id);
      setPicture(picture);

    } catch (error) {
      navigate("/error")
    }

  }

  const getAllCustomers = async () => {

    try {

      const response = await getAllCustomersService();
      setAllCustomers(response.data);

    } catch (error) {
      navigate("/error")
    }
  }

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

    const handleDeleteImage = (imageIndex) => {
      // Crea una copia del array de imágenes para evitar mutar el estado directamente
      const updatedPictures = [...picture];

      // Elimina la imagen en la posición "imageIndex"
      updatedPictures.splice(imageIndex, 1);

      // Actualiza el estado con el nuevo array sin la imagen eliminada
      setPicture(updatedPictures);
    };

  {/*const handlePictureChange = async (e) => {
    
    const uploadForm = new FormData()
    uploadForm.append("picture", e.target.files[0])
    
    try {

      const response = await uploadService(uploadForm)
      setPicture(response.data)

    } catch(error) {
      navigate("/error")
    }

  };*/}

  console.log("Address", address)
  console.log("AddressId", addressId)


  return (
    <div>
      <h3>Editar Piscinas</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="height">Altura</label>
        <input
          type="text"
          name="height"
          onChange={handleHeightChange}
          value={height}
        />
        <br />
        <label htmlFor="width">Ancho</label>
        <input
          type="text"
          name="width"
          onChange={handleWidthChange}
          value={width}
        />
        <br />
        <label htmlFor="deep">Profundidad</label>
        <input
          type="text"
          name="deep"
          onChange={handleDeepChange}
          value={deep}
        />
        <br />
        <label htmlFor="volume">Volumen</label>
        <input
          type="text"
          name="volume"
          onChange={handleVolumeChange}
          value={volume}
        />
        <br />
        {/*<label htmlFor="waterType">Tipo de agua</label>
        <input
          type="text"
          name="waterType"
          onChange={handleWaterTypeChange}
          value={waterType}
        />/*/}
        <label htmlFor="waterType">Tipo de agua</label>
        <select
          name="waterType"
          onChange={handleWaterTypeChange}
          >
            <option key={waterType} value={waterType} selected>{waterType}</option>
            <hr />
            <option key={"sal"} value={"sal"}>Sal</option>
            <option key={"cloro"} value={"cloro"}>Cloro</option>
            <option key={"natural"} value={"natural"}>Natural</option>
        </select>
        <br />
        {/*<label htmlFor="address">Dirección</label>
        <input
          type="text"
          name="address"
          onChange={handleAddressChange}
          value={address}
        />*/}
        {/*<label htmlFor="address">Dirección</label>
        {!allCustomers ? (
          <h3>... Loading</h3>
        ) : (
        <select name="address"
          onChange={handleAddressChange}
        >
          <option key={addressId} value={addressId} selected>{addressAddress}</option>
          <hr />
          {allCustomers.map(eachCustomer => (
                <option key={eachCustomer._id} value={eachCustomer._id}>{eachCustomer.address}</option>
          ))}
        </select>
        )}*/}
        
        {/*<label htmlFor="address">Dirección</label>
        <select name="address"
          onChange={handleAddressChange}
        >
          <option value={addressId} selected>{address}</option>
          <hr />
          {allCustomers === null && <h3>... Loading</h3>}
          {allCustomers !== null && allCustomers.map((eachCustomer) => {
            return(
              <div key={eachCustomer._id}>
                <option value={eachCustomer._id}>{eachCustomer.address}</option>
              </div>
            )
          })}
        </select>*/}

        {/*<label htmlFor="picture">Imagen de piscina</label>
        <input
        type="file"
        name="picture"
        onChange={handlePictureChange}
        />
        <br />*/}

        {/* <img src={picture} alt="pool-picture" width={200}/> */}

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


        {/* Renderizar las imágenes */}
      <div className="renderize-pool-images-container">
        <h4>Fotos subidas:</h4>
          {picture && picture.length > 0 ? (
            <div className="renderize-pool-images">
              {picture.map((url, index) => (
                // ⭐ Contenedor para la imagen y el botón de borrado ⭐
                <div className="image-deletebutton-container" key={index}>
                <img 
                  className="image-prev"
                  key={index}
                  src={url}
                  alt={`Imagen de la piscina ${index + 1}`}
                />
                {/* ⭐ Botón de borrado ⭐ */}
                <button
                className="delete-image"
                title="Borrar Imagen"
                onClick={() => handleDeleteImage(index)}
                >
                  &times;
                </button>
                </div>
              ))}
              </div>
          ) : (
            <p>No hay imágenes disponibles para esta piscina</p>
          )}
      </div>

        <br />
        <button type="submit">Editar</button>
      </form>
    </div>
  );
}

export default PoolEdit;
