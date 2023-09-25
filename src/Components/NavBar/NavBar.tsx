import "./NavBar.css";
import Logo from "../../Assets/Votereum.png";
import { LOCALSTORAGE, PATHS } from "../../utils/consts";
import { Link } from "react-router-dom";
import Button from "../Button/Button";
import useAuth from "../../Hooks/useAuth";

const NavBar = () => {
  const { Logout } = useAuth();

  return (
    <nav className="NavBar">
      <Link to={PATHS.Home}>
        <img className="Logo" src={Logo} alt="Logo" />
      </Link>

      <div className="Links">
        <Link className="OneLink" to={PATHS.CreateVoting}>
          Formularzyk
        </Link>
        <Link className="OneLink" to={"/xd"}>
          O nas
        </Link>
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
