import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        const saveUser = JSON.parse(localStorage.getItem("user"));
        if (!saveUser) {
            alert("No user found! Please signup.");
            return;
        }
        if (email === saveUser.email && password === saveUser.password) {
            alert("LogiLogin successful!n ");
            navigate("/");
        } else {
            alert("User Not Found")
        }
    }
    return (
        <>
            <div className="container w-4/5 m-auto">
                <div className="row">
                    <div id='signUp'>
                        <form onSubmit={handleLogin}>
                            <div className="form-control my-4 w-full">
                                <label className="block my-2 font-bold">Email Id</label>
                                <input onChange={(e) => setEmail(e.target.value)} className="focus:outline-none InputField" type='Email' id='Loginmail' placeholder="Email Id" />
                            </div>
                            <div className="form-control my-4 w-full"> 
                                <label className="block my-2 font-bold">Password</label>
                                <input onChange={(e) => setPassword(e.target.value)} type='Password' id='LoginPassword' className="focus:outline-none InputField"  placeholder="Password" />
                            </div>
                            <div className="form-control my-4">
                                <input type='submit' id='Login' value="Login" />

                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Login;