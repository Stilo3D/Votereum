import "./NavBar.css";
import Logo from "../../Assets/Votereum.png";
import { LOCALSTORAGE, PATHS } from "../../utils/consts";
//import Links from '../Links/Links'; ????
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import useAuth from "../../Hooks/useAuth";
import { useContext } from "react";
import { UserContext } from "../../providers/usercontext";

const NavBar = () => {
  const { Logout } = useAuth();
  const { role } = useContext(UserContext);

  return (
    <nav className="NavBar">
      <Link to={PATHS.Home}>
        <img className="Logo" src={Logo} alt="Logo" />
      </Link>

      <div className="Links">
        {role === "Admin" && (
          <Link className="OneLink" to={PATHS.CreateVoting}>
            Zarządzaj
          </Link>
        )}
        {role !== "Visitor" && (
          <Link className="OneLink" to={"/xd"}>
            Konto
          </Link>
        )}
        {role === "Visitor" && (
          <Link className="OneLink" to={"/xd"}>
            O nas
          </Link>
        )}

        {localStorage.getItem(LOCALSTORAGE.accessToken) == null ? null : (
          <Link className="OneLink" to={PATHS.ChangeRoles}>
            Zarządzaj rolami
          </Link>
        )}
        {localStorage.getItem(LOCALSTORAGE.accessToken) == null ? (
          <div className="Button">
            <Button text="Zaloguj się" link={PATHS.Login} />
          </div>
        ) : (
          <span className="OneLink" onClick={Logout}>
            Wyloguj
          </span>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
