import React, { useEffect, useState } from "react";
import "./App.css";
import Snackbar from "@mui/material/Snackbar";
import Stack from "@mui/material/Stack";
import MuiAlert, { AlertProps } from "@mui/material/Alert";
import AuthService from "./Services/AuthService";

const Alert = React.forwardRef<HTMLDivElement, AlertProps>(function Alert(
  props,
  ref
) {
  return <MuiAlert elevation={6} ref={ref} variant="filled" {...props} />;
});
function App() {
    const [open, setOpen] = useState(false);
    const handleClose = (
        event?: React.SyntheticEvent | Event,
        reason?: string
      ) => {
        if (reason === "clickaway") {
          return;
        }
    
        setOpen(false);
      };
      useEffect(() => {
        // Wywołaj startTokenValidityCheck z klasy TokenService
        AuthService.checkTokenValidity();
        const stopTokenCheck = AuthService.startTokenValidityCheck();
    
        // Wyłącz interwał po zakończeniu komponentu
        return () => {
          stopTokenCheck();
        };
      }, []);
    
  return (
    <div className="App">
      <Stack spacing={2} sx={{ width: "100%" }}>
        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
          open={open}
          autoHideDuration={6000}
          onClose={handleClose}
        >
          <Alert
            onClose={handleClose}
            severity="success"
            sx={{ width: "100%" }}
          >
            Zarejestrowano pomyślnie
          </Alert>
        </Snackbar>
      </Stack>
    </div>
  );
}

export default App;
