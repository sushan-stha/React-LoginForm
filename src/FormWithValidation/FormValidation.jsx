import { useState } from "react"
import "./style.css"
const FormVlidation = () =>{
    const [firstname, setFirstName] = useState("")
    const [lastname, setLastName] = useState("")
    const [email, setEmail] = useState("")
    const[password, setPassword]  = useState("")
    const [nameErr, setNameErr] = useState(null)
    const [emailErr, setEmailErr] = useState(null)
    const [passErr, setPassErr] = useState(null)
    const handleFormSubmit = (event) =>{
        event.preventDefault()
        // Validation part
        if(firstname=="" || lastname == ""){
            setNameErr("Write full name please")
            return
        }
        else if(email == ""){
            setEmailErr("Email missing")
            return
        }
        else if(password.length < 6 ){
            setPassErr("Atleast six characters required")
            return
        }
        alert(` Fullname: ${firstname}${lastname}\n Email:${email}\n Password:${password}`)
        setNameErr(null)
        setEmailErr(null)
        setPassErr(null)
    }
    return(
        <div className="container">
            <h2>Login Form</h2>
            <form>
                <div className="row">
                    <div className="field">
                        <label htmlFor="firstname">First Name</label>
                        <input
                            id="firstname"
                            type="text"
                            placeholder="Enter firstname"
                            value={firstname}
                            onChange={(e)=> setFirstName(e.target.value)}
                        />
                    </div>
                    <div className="field">
                        <label htmlFor="lastname">Last Name</label>
                        <input
                            id="lastname"
                            type="text"
                            placeholder="Enter lastname"
                            value={lastname}
                            onChange={(e)=> setLastName(e.target.value)}
                        />
                    </div>
                </div>
                {nameErr && <p className="error">{nameErr}</p>}

                <div className="field">
                    <label htmlFor="email">Email Address</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e)=> setEmail(e.target.value)}
                    />
                </div>
                {emailErr && <p className="error">{emailErr}</p>}

                <div className="field">
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e)=> setPassword(e.target.value)}
                    />
                </div>
                {passErr && <p className="error">{passErr}</p>}

                <button type="submit" onClick={handleFormSubmit}>Sign In</button>

                <div className="extras">
                    <label className="checkbox">
                        <input type="checkbox" />
                        Remember me
                    </label>
                    <a className="link" href="new.jsx">Forgot password?</a>
                </div>

                <div className="footer">
                    <p>Don't have account?<a href="xyz.jsx">Create Account</a></p>
                </div>
            </form>
        </div>
    )
}
export default FormVlidation