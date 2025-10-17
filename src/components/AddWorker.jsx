import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addNewWorkerService } from "../services/worker.services";

function AddWorker(props) {
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [nif, setNif] = useState("");
  const [phone, setPhone] = useState();
  const [email, setEmail] = useState("");
  const [workerType, setWorkerType] = useState("");

  const navigate = useNavigate();

  const handleNameChange = (e) => setName(e.target.value);
  const handleSurnameChange = (e) => setSurname(e.target.value);
  const handleNifChange = (e) => setNif(e.target.value);
  const handlePhoneChange = (e) => setPhone(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handleWorkerTypeChange = (e) => setWorkerType(e.target.value);


  const handleSubmit = async (e) => {
    e.preventDefault()
    // ... add the Workers here

    try {

      const newWorker = {
        name,
        surname,
        nif,
        phone,
        email,
        workerType
      }

      await addNewWorkerService(newWorker)
      props.getAllWorkers()

    } catch (error) {
      navigate("/error")
    }
  }

  return (
    <div>
      <h3>Agregar Trabajador</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Nombre</label>
        <input
          type="text"
          name="name"
          onChange={handleNameChange}
          value={name}
        />
        <br />
        <label htmlFor="surname">Apellidos</label>
        <input
          type="text"
          name="surname"
          onChange={handleSurnameChange}
          value={surname}
        />
        <br />
        <label htmlFor="nif">NIF</label>
        <input
          type="text"
          name="nif"
          onChange={handleNifChange}
          value={nif}
        />
        <br />
        <label htmlFor="phone">Teléfono</label>
        <input
          type="text"
          name="phone"
          onChange={handlePhoneChange}
          value={phone}
        />
        <br />
        <label htmlFor="email">E-mail</label>
        <input
          type="text"
          name="email"
          onChange={handleEmailChange}
          value={email}
        />
        <br />
        <label htmlFor="workerType">Tipo de trabajador</label>
        <select
          name="workerType"
          onChange={handleWorkerTypeChange}
        >
        <option value="" disabled selected hidden>Escoge una opción</option>
        <option value={"oficina"}>Oficina</option>
        <option value={"operario"}>Operario</option>
        </select>
        
        <br />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}

export default AddWorker;
