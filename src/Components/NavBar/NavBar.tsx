import "./NavBar.css";
import Logo from "../../Assets/Votereum.png";
import { LOCALSTORAGE, PATHS } from "../../utils/consts";
//import Links from '../Links/Links'; ????
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import Cookies from "js-cookie";
import Logout from "../../Pages/Logout/Logout";

const NavBar = () => {
  return (
    <nav className="NavBar">
      <Link to={PATHS.Home}>
        <img className="Logo" src={Logo} alt="Logo" />
      </Link>

      <div className="Links">
        <Link className="OneLink" to={PATHS.CreateVoting}>
          Formularzyk
        </Link>
        {localStorage.getItem(LOCALSTORAGE.accessToken) == null ? null : (
          <Link className="OneLink" to={PATHS.ChangeRoles}>
            Zarządzaj rolami
          </Link>
        )}
        <Link className="OneLink" to={"/xd"}>
          O nas
        </Link>
        {localStorage.getItem(LOCALSTORAGE.accessToken) == null ? (
          <div className="Button">
            <Button text="Zaloguj się" link={PATHS.Login} />
          </div>
        ) : (
          <Link className="OneLink" to={PATHS.Logout}>
            Wyloguj
          </Link>
        )}
      </div>
    </nav>
  );
};

export default NavBar;
