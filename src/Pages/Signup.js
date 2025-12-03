import { useRef } from "react";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Signup = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [fname, setFname] = useState("");
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        if (!email || !password) {
            alert("All fields are required");
            return;
        }
        const userData = {fname, email, password };
        localStorage.setItem("user", JSON.stringify(userData));
        alert("Signup successful!");
        navigate("/");
    }
    return (
        <>
            <div className="container w-4/5 m-auto">
                <div className="row">
                    <div id='signUp'>
                        <form onSubmit={handleSignup}>
                            <div className="flex my-4 gap-5">
                                <div className="form-control w-full">
                                    <label className="block my-2 font-bold">First Name</label>
                                    <input type='text' className="focus:outline-none InputField" id='fname' placeholder="First Name" value={fname}
    onChange={(e) => setFname(e.target.value)} />
                                </div>
                                <div className="form-control w-full">
                                    <label className="block my-2 font-bold">Last Name</label>
                                    <input type='text' id='Lname' className="focus:outline-none InputField"  placeholder="Last Name" />
                                </div>
                            </div>
                            <div className="form-control my-4 w-full">
                                <label className="block my-2 font-bold">Email Id</label>
                                <input onChange={(e) => setEmail(e.target.value)} type='Email' id='mail' className="focus:outline-none InputField"  placeholder="Email Id" />
                            </div>
                            <div className="form-control my-4 w-full">
                                <label className="block my-2 font-bold">Password</label>
                                <input onChange={(e) => setPassword(e.target.value)} type='Password' id='Password' className="focus:outline-none InputField"  placeholder="Password" />
                            </div>
                            <div className="form-control my-4">
                                <input type='submit' id='Submit' value="Submit" />
                                <p className="my-3">Already have an account? <Link to="/Login">Login</Link>
      </p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Signup;