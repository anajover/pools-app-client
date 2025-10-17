import { NavLink } from "react-router-dom";

import { useContext } from "react";
import { AuthContext } from "../context/auth.context";

function Navbar() {

  const { isLoggedIn, user, authenticateUser } = useContext(AuthContext)

  const toggleStyles = (navInfo) => {
    return navInfo.isActive === true ? activeStyles : inActiveStyles;
  };

  const activeStyles = {
    textDecoration: "underline",
  };

  const inActiveStyles = {
    textDecoration: "none",
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken")
    authenticateUser()
  }

  return (
    <div>

      { user !== null && <p>Bienvenido: {user.email}</p>}

      {isLoggedIn === true ? (
        <nav>
          <NavLink to="/" style={toggleStyles}> Home </NavLink>
          <NavLink to="/pools" end={true} style={toggleStyles}> Ver Piscinas </NavLink>
          <NavLink to="/customers" end={true} style={toggleStyles}>Ver Clientes</NavLink>
          <NavLink to="/workers" end={true} style={toggleStyles}>Ver Trabajadores</NavLink>
          <NavLink to="/tasks" end={true} style={toggleStyles}>Ver tareas</NavLink>
          <NavLink to="/calendar" end={true} style={toggleStyles}>Calendario</NavLink>
          <button onClick={handleLogout}>Cerrar sesión</button>
        </nav>
      ) : (
        <nav>
          <NavLink to="/" style={toggleStyles}> Home </NavLink>
          <NavLink to="/signup" end={true} style={toggleStyles}>Registro</NavLink>
          <NavLink to="/login" end={true} style={toggleStyles}>Acceder</NavLink>
        </nav>
      )}   
    </div>
  );
}

export default Navbar;
