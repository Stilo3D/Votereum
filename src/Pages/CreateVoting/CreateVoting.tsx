/* eslint-disable @typescript-eslint/no-unused-vars */
import Button from "../../Components/Button/Button";
import { LoginState } from "../../Models/LoginState";
import { useState } from "react";
import useAuth from "../../Hooks/useAuth";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { PATHS } from "../../utils/consts";
import "./CreateVoting.css";

const validationSchema = Yup.object().shape({
  Pesel: Yup.string()
    .matches(/^[0-9]{11}$/, "PESEL musi zawierać 11 cyfr")
    .required("Pole wymagane"),
  Password: Yup.string()
    .min(8, "Hasło musi mieć przynajmniej 8 znaków")
    .required("Pole wymagane"),
});

const CreateVoting = () => {
  const { Login } = useAuth();

  const handleSubmit = async (values: LoginState) => {
    const response = await Login(values);

    if (response.errorMessage) {
      setErrorMessage(response.errorMessage);
    }
  };

  const [errorMessage, setErrorMessage] = useState("");
  return (
    <Formik
      initialValues={{ Pesel: "", Password: "" }}
      validationSchema={validationSchema}
      onSubmit={(values: LoginState) => handleSubmit(values)}
    >
      <div className="form-container">
        <Form>
          <h1 className="createVoting-header">Wypełnij formularz</h1>
          <div className="input-div">
            <div className="VotingType">
              <label htmlFor="VotingType">Typ wyborów:</label>
              <Field type="text" name="VotingType" className="input-text" />
              <ErrorMessage
                name="VotingType"
                component="div"
                className="error-message"
              />
            </div>

            {errorMessage && (
              <div className="error-message">{errorMessage}</div>
            )}
            <div className="createVoting-buttons-div">
              <Button
                text="Wstecz"
                className="btn1 registerButton"
                link={PATHS.Register}
                fontWeight={100}
              />
              <Button
                text="Stwórz"
                className="btn1 submitButton"
                fontWeight={100}
              />
            </div>
          </div>
        </Form>
      </div>
    </Formik>
  );
};

export default CreateVoting;
