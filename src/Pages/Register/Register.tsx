import { useState } from "react";
import Button from "../../Components/Button/Button";
import useAuth from "../../Hooks/useAuth";
import { RegisterState } from "../../Models/RegisterState";
import { PATHS } from "../../utils/consts";
import "./Register.css";
const Regex = RegExp(
  /^\s?[A-Z0–9]+[A-Z0–9._+-]{0,}@[A-Z0–9._+-]+\.[A-Z0–9]{2,4}\s?$/i
);

export const Register = () => {
  const form = "registerForm";
  const initialState: RegisterState = {
    pesel: "",
    name: "",
    surname: "",
    email: "",
    password: "",
    confPassword: "",
    IDCardNr: "",
    errors: {
      pesel: "",
      name: "",
      surname: "",
      email: "",
      password: "",
      confPassword: "",
      IDCardNr: "",
    },
  };
  const { Register } = useAuth();
  const [state, setState] = useState(initialState);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleChange = (event: any) => {
    event.preventDefault();
    const { name, value } = event.target;
    const errors = { ...state.errors };

    switch (name) {
      case "pesel":
        errors.pesel = "";
        break;
      case "name":
        errors.name = value.length < 3 ? "Imie musi mieć minimum 3 znaki!" : "";
        break;
      case "surname":
        errors.surname =
          value.length < 3 ? "Nazwisko musi mieć minimum 3 znaki!" : "";
        break;
      case "email":
        errors.email = Regex.test(value) ? "" : "Email jest nieprawidłowy!";
        break;
      case "password":
        errors.password =
          value.length < 8 ? "Hasło musi mieć długość minimum 8 znaków!" : "";
        break;
      case "confPassword":
        errors.confPassword =
          value.length < 8 ? "Hasło musi mieć długość minimum 8 znaków!" : "";
        break;
      case "IDCardNr":
        errors.IDCardNr = "";
        break;
      default:
        break;
    }
    setState({ ...state, errors, [name]: value });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSubmit = async (event: any) => {
    event.preventDefault();
    let validity = true;

    Object.values(state.errors).forEach((val) =>
      val.length > 0 ? (validity = false) : null
    );
    if (validity) {
      const { pesel, name, surname, email, password, confPassword, IDCardNr } =
        state;
      const response = await Register({
        pesel,
        name,
        surname,
        email,
        password,
        confPassword,
        IDCardNr,
      });
      if (response.errorMessage) {
        errors.confPassword = response.errorMessage;
        setState({ ...state, errors });
      }
    }
  };

  const { errors } = state;
  return (
    <div className="register-container">
      <h1>Zarejestruj się</h1>
      <form onSubmit={handleSubmit} id={form}>
        <div className="pesel">
          <label htmlFor="pesel">Pesel:</label>
          <input type="text" name="pesel" onChange={handleChange} />
          {errors.pesel.length > 0 && (
            <span style={{ color: "red" }}>{errors.pesel}</span>
          )}
        </div>
        <div className="name">
          <label htmlFor="name">Imię:</label>
          <input type="text" name="name" onChange={handleChange} />
          {errors.name.length > 0 && (
            <span style={{ color: "red" }}>{errors.name}</span>
          )}
        </div>
        <div className="surname">
          <label htmlFor="surname">Nazwisko:</label>
          <input type="text" name="surname" onChange={handleChange} />
          {errors.surname.length > 0 && (
            <span style={{ color: "red" }}>{errors.surname}</span>
          )}
        </div>
        <div className="email">
          <label htmlFor="email">Adres Email:</label>
          <input type="email" name="email" onChange={handleChange} />
          {errors.email.length > 0 && (
            <span style={{ color: "red" }}>{errors.email}</span>
          )}
        </div>
        <div className="password">
          <label htmlFor="password">Hasło:</label>
          <input type="password" name="password" onChange={handleChange} />
          {errors.password.length > 0 && (
            <span style={{ color: "red" }}>{errors.password}</span>
          )}
        </div>
        <div className="confpassword">
          <label htmlFor="confpassword">Powtórz hasło:</label>
          <input type="password" name="confPassword" onChange={handleChange} />
          {errors.confPassword.length > 0 && (
            <span style={{ color: "red" }}>{errors.confPassword}</span>
          )}
        </div>
        <div className="IDCardNr">
          <label htmlFor="IDCardNr">Numer dowodu osobistego:</label>
          <input type="text" name="IDCardNr" onChange={handleChange} />
          {errors.IDCardNr.length > 0 && (
            <span style={{ color: "red" }}>{errors.IDCardNr}</span>
          )}
        </div>
        <Button text="Zarejestruj się" form={form} className="Button" />
      </form>

      <a className="login-text">Masz już konto?</a>
      <Button link={PATHS.Login} text="Zaloguj się" className="Button" />
    </div>
  );
};
export default Register;
