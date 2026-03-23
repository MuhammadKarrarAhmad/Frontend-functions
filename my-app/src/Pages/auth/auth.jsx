import "./auth.css";
import { useState } from "react";
import axios from "axios";



export default function Auth() {
    const [registerForm, setRegisterForm] = useState(true);
    const [loginForm, setLoginForm] = useState(false);

    function toggleForms() {
        setRegisterForm(!registerForm);
        setLoginForm(!loginForm);
    }


return (
    <>
        <div>
            {registerForm
                ? <SignIn toggle={toggleForms} setLoginForm={setLoginForm} />
                : <logIn toggle={toggleForms} setRegisterForm={setRegisterForm} />
            }
        </div>
    </>
)
}

function logIn({toggle, setRegisterForm}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    function handleLogin(e) {
        e.preventDefault();
        setErrorMessage("");
        // Perform login logic here (e.g., API call)
        // If login is successful, you can redirect the user or update the UI accordingly
        // If login fails, set an appropriate error message
        let send_data={
            email: email,
            password: password
        }

        function handleResponse(res) {
            setErrorMessage(
                err.response?.data.details
            )
        }

        function handleError(err) {
            setErrorMessage(
                err.response?.data.details
            )
        }

        const url = "http://localhost:8002/api/login";
        axisos.post(url, send_data)
            .then(handleResponse)
            .catch(handleError);
    }

    return (
        <>
            <h2>Login</h2>
             
        </>
    )
    
}
