import { useState } from "react";
import {signupService} from "../../services/auth.services.js"
import { useNavigate } from "react-router-dom";



function Signup() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState(null)

    const navigate = useNavigate();

    const handleEmailChange = (e) => setEmail(e.target.value);
    const handlePasswordChange = (e) => setPassword(e.target.value);

    const handleSignup = async (e) => {
        e.preventDefault();

        const user = {
            email,
            password
        }

        try {

            await signupService(user)
            console.log("todo bien")
            navigate("/login")

        } catch (error) {
            console.log(error.response.data.errorMessage)
            console.log(error.response.status)
            if (error.response.status === 400) {
                setErrorMessage(error.response.data.errorMessage)
            } else {
                navigate("/error")
            }
        }
    }

    return (
        <div>

            <h1>Sign Up</h1>

            <form onSubmit={handleSignup}>
                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    value={email}
                    onChange={handleEmailChange}
                />
                <br />
                <label>Password:</label>
                <input
                    type="password"
                    name="password"
                    value={password}
                    onChange={handlePasswordChange}
                />

                <br />
                
                {errorMessage !== null && <p>{errorMessage}</p>}
                
                <button type="submit">Signup</button>
            </form>
        </div>
    )
}

export default Signup;