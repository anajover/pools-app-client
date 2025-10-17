import { useEffect, useState } from "react";
import { addNewCustomerService } from "../services/customer.services";
import { useNavigate } from "react-router-dom";

function AddCustomer(props) {
  const [nif, setNif] = useState("");
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState();
  const [address, setAddress] = useState("");
  const [postalCode, setPostalCode] = useState();
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [country, setCountry] = useState("");
  const [contactLanguage, setContactLanguage] = useState("");
  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  const handleNifChange = (e) => setNif(e.target.value);
  const handleNameChange = (e) => setName(e.target.value);
  const handleSurnameChange = (e) => setSurname(e.target.value);
  const handlePhoneChange = (e) => setPhone(e.target.value);
  const handleAddressChange = (e) => setAddress(e.target.value);
  const handlePostalCodeChange = (e) => setPostalCode(e.target.value);
  const handleCityChange = (e) => setCity(e.target.value);
  const handleProvinceChange = (e) => setProvince(e.target.value);
  const handleCountryChange = (e) => setCountry(e.target.value);
  const handleContactLanguageChange = (e) => setContactLanguage(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);

  const handleSubmit = async (e) => {
    e.preventDefault()
    // ... add the Customers here

    try {

        const newCustomer = {
          nif,
          name,
          surname,
          phone,
          address,
          postalCode,
          city,
          province,
          country,
          contactLanguage,
          email
        }

        await addNewCustomerService(newCustomer)

        // 🔹 Limpia el formulario
        setNif("");
        setName("");
        setSurname("");
        setPhone("");
        setAddress("");
        setPostalCode("");
        setCity("");
        setProvince("");
        setCountry("");
        setContactLanguage("");
        setEmail("");

        // 👇 avisa al padre para cerrar y refrescar
        //props.onCreated?.();

        //props.getAllCustomers() //esto hay que activarlo cuando este hecha la página de CustomerList
        // 🔹 Opcional: refresca la lista del padre sin cerrar el form
        props.getAllCustomers?.();

    }catch(error) {
      navigate("/error")
    }
  }

  return (
    <div>
      <h3>Agregar Cliente</h3>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nif">NIF</label>
        <input
          type="text"
          name="nif"
          onChange={handleNifChange}
          value={nif}
        />
        <br />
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
        <label htmlFor="phone">Teléfono</label>
        <input
          type="text"
          name="phone"
          onChange={handlePhoneChange}
          value={phone}
        />
        <br />
        <label htmlFor="address">Dirección</label>
        <input
          type="text"
          name="address"
          onChange={handleAddressChange}
          value={address}
        />
        <br />
        <label htmlFor="postalCode">Código postal</label>
        <input
          type="text"
          name="postalCode"
          onChange={handlePostalCodeChange}
          value={postalCode}
        />
        <br />
        <label htmlFor="city">Ciudad</label>
        <input
          type="text"
          name="city"
          onChange={handleCityChange}
          value={city}
        />
        <br />
        <label htmlFor="province">Provincia</label>
        <input
          type="text"
          name="province"
          onChange={handleProvinceChange}
          value={province}
        />
        <br />
        <label htmlFor="country">País</label>
        <input
          type="text"
          name="country"
          onChange={handleCountryChange}
          value={country}
        />
        <br />
        <label htmlFor="contactLanguage">Idioma de contacto</label>
        <input
          type="text"
          name="contactLanguage"
          onChange={handleContactLanguageChange}
          value={contactLanguage}
        />
        <label htmlFor="email">E-mail</label>
        <input
          type="text"
          name="email"
          onChange={handleEmailChange}
          value={email}
        />
        <br />
        <br />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}

export default AddCustomer;
